import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool
from app import main, models, crud, schemas
from app.core.database import Base, get_db

@pytest.fixture
def capture_env(monkeypatch):
    engine = create_engine("sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool)
    Base.metadata.create_all(engine)
    sessions = sessionmaker(bind=engine)
    with sessions() as db:
        db.add(models.User(email="ambassador@example.com", full_name="Sample Ambassador", password_hash="unused", role=models.UserRole.student, referral_code="BDTEST1"))
        db.commit()
    def database():
        with sessions() as db:
            yield db
    previous = dict(main.app.dependency_overrides)
    main.app.dependency_overrides[get_db] = database
    monkeypatch.setattr(crud, "_email_referral_received", lambda *args: None)
    monkeypatch.setattr(crud, "_email_counsellor_new_lead", lambda *args: None)
    pushed = []
    from app.integrations import crm_client
    monkeypatch.setattr(crm_client, "push_lead_to_crm", lambda referral, ambassador, extra: pushed.append(extra))
    with TestClient(main.app) as client:
        yield client, sessions, pushed
    main.app.dependency_overrides = previous
    engine.dispose()

@pytest.mark.parametrize("phone", ["01712 345678", "+8801712345678", "008801712345678", "1712345678"])
def test_bangladesh_answers_persist_and_forward_without_reward(capture_env, phone):
    client, sessions, pushed = capture_env
    response = client.post("/public/referral/BDTEST1/capture", json={"student_market":"bangladesh", "lead_name":"  Test Student  ", "lead_email":"student@example.com", "lead_phone":phone, "lead_consent":True, "course_interested":"Computer Science", "study_level":"Bachelor's degree", "last_qualification":"HSC / A Level", "academic_result":"4.5 / 5", "passing_year":"2026", "preferred_country":"UK", "preferred_intake":"September 2027", "english_test_status":"IELTS", "english_test_score":"6.5", "passport_status":"Available", "yearly_budget_bdt":"18–22 lakh", "current_city":"Dhaka"})
    assert response.status_code == 201, response.text
    result = response.json()
    assert result['lead_phone'] == '+8801712345678'
    assert result['lead_name'] == 'Test Student'
    assert result['enquiry_details']['academic_result'] == '4.5 / 5'
    assert result['enquiry_details']['yearly_budget_bdt'] == '18–22 lakh'
    assert result['lead_reward_paid'] is False
    with sessions() as db:
        saved = db.query(models.Referral).one()
        assert saved.enquiry_details['preferred_intake'] == 'September 2027'
        assert saved.lead_consent is True
        assert saved.consent_at is not None
    assert pushed[0]['international_student_profile']['english_test_score'] == '6.5'

def test_invalid_bangladesh_number_is_rejected(capture_env):
    client, sessions, _ = capture_env
    response = client.post('/public/referral/BDTEST1/capture', json={'student_market':'bangladesh','lead_name':'Test','lead_email':'student@example.com','lead_phone':'123','lead_consent':True})
    assert response.status_code == 422
    with sessions() as db:
        assert db.query(models.Referral).count() == 0

def test_consent_is_still_required_and_legacy_uk_payload_is_compatible(capture_env):
    client, _, pushed = capture_env
    payload={'lead_name':'Legacy Student','lead_email':'student@example.com','lead_phone':'07700900123','residential_status':'British','student_finance':'No'}
    assert client.post('/public/referral/BDTEST1/capture',json=payload).status_code == 400
    response=client.post('/public/referral/BDTEST1/capture',json={**payload,'lead_consent':True})
    assert response.status_code == 201, response.text
    assert response.json()['enquiry_details'] is None
    assert pushed[0]['residential_status'] == 'British'
