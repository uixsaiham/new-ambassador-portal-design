const slides = [
  {
    "type": "cover",
    "theme": "light",
    "label": "Opening ceremony",
    "title": "Every introduction.<br><em>A new possibility.</em>",
    "description": "The BHE UNI Ambassador Programme",
    "image": "onboarding",
    "alt": "Illustrative BHE UNI mobile onboarding experience in a student lounge",
    "note": "Welcome our guests and future ambassadors to Dhaka. Introduce BHE UNI and the ambassador experience. Highlight BDT 300 for each verified lead and BDT 15,000 for each successful enrolment. Tier achievement bonuses are separate one-time rewards. Product screens contain illustrative sample account data."
  },
  {
    "type": "statement",
    "theme": "navy",
    "label": "The purpose",
    "title": "Help someone take<br>their next step<br><em>in education.</em>",
    "description": "Introduce a prospective student to BHE UNI.<br>Follow their referral journey from your own account.",
    "note": "Explain the ambassador’s role in plain language: introduce someone interested in studying, with their permission. BHE UNI advisers support the next steps. Avoid promising admission, a visa or a guaranteed reward. Suggested time: 45 seconds. Programme rewards: BDT 300 per verified lead and BDT 15,000 per successful enrolment. Tier bonuses are separate one-time achievement rewards."
  },
  {
    "type": "pair",
    "theme": "light",
    "label": "The ambassador experience",
    "title": "At your desk. <em>In your hand.</em>",
    "description": "The same reward programme, at your desk or on your phone.",
    "note": "Introduce the two experiences as the focus of today’s product presentation. The pictures are product mockups, not proof that a public app-store release or production deployment has happened. Suggested time: 40 seconds. Programme rewards: BDT 300 per verified lead and BDT 15,000 per successful enrolment. Tier bonuses are separate one-time achievement rewards."
  },
  {
    "type": "rewards",
    "theme": "navy",
    "label": "The ambassador rewards",
    "title": "Every milestone.<br><em>A clear reward.</em>",
    "description": "Your lead and enrolment rewards",
    "note": "Highlight the two reward events separately. A verified lead earns BDT 300. A successful enrolment earns BDT 15,000. Both are distinct from the one-time tier achievement bonuses. Programme verification and approval govern reward release."
  },
  {
    "type": "tiers",
    "theme": "cream",
    "label": "Tier achievement rewards",
    "title": "Grow through<br><em>four achievement tiers.</em>",
    "description": "Start at Standard. Progress follows your qualified referrals.",
    "note": "Explain all four qualified-referral milestones: Bronze 10 with a BDT 2,500 one-time bonus, Silver 25 with BDT 5,000, Gold 50 with BDT 10,000, and Platinum 100 with BDT 25,000. These are tier achievement bonuses, separate from the BDT 300 verified-lead and BDT 15,000 successful-enrolment rewards. Source: the existing mobile tier-model.ts."
  },
  {
    "type": "image",
    "theme": "light",
    "label": "01 / Desktop dashboard",
    "title": "Your activity.<br><em>At a glance.</em>",
    "description": "Track lead and enrolment rewards alongside your ambassador tier.",
    "points": [
      "Verified lead: BDT 300",
      "Successful enrolment: BDT 15,000",
      "Tier achievement bonuses"
    ],
    "alt": "Desktop ambassador dashboard displayed on a laptop",
    "note": "Show the desktop overview. The reward rates are BDT 300 per verified lead and BDT 15,000 per successful enrolment. This example account has 18 qualified referrals and is Bronze, working toward Silver at 25. All account balances and counts are illustrative.",
    "image": "macbook-m4-dashboard-v1",
    "device": "MacBook Pro M4"
  },
  {
    "type": "image",
    "theme": "light",
    "label": "Desktop / Referrals",
    "title": "Follow each<br><em>introduction.</em>",
    "description": "Check verified leads and successful enrolments in one place.",
    "points": [
      "Verified-lead reward: BDT 300",
      "Enrolment reward: BDT 15,000",
      "Status and reward visibility"
    ],
    "alt": "Desktop referrals overview on a laptop in a silver studio",
    "note": "Distinguish a lead under review from a verified lead and a successful enrolment. Verification earns BDT 300. Successful enrolment earns BDT 15,000. A completed example shows BDT 15,300 as the combined lead and enrolment rewards. Tier bonuses are separate.",
    "image": "macbook-m4-referrals-v1",
    "device": "MacBook Pro M4"
  },
  {
    "type": "image",
    "theme": "navy",
    "label": "02 / Mobile app",
    "title": "Your programme.<br><em>Within reach.</em>",
    "description": "See your referral rewards, wallet balance and personal referral link.",
    "image": "09-home-orange-studio",
    "alt": "BHE UNI mobile home screen in an orange studio",
    "note": "Reveal the mobile home screen. Point out the reward summary and personal referral link. This is the mobile prototype presentation, with simulated identity and finance flows. Describe the experience without claiming that the prototype executes real payouts. Suggested time: 55 seconds. Programme rewards: BDT 300 per verified lead and BDT 15,000 per successful enrolment. Tier bonuses are separate one-time achievement rewards.",
    "points": [
      "Verified lead: BDT 300",
      "Successful enrolment: BDT 15,000"
    ]
  },
  {
    "type": "image",
    "theme": "light",
    "label": "Mobile / Add a referral",
    "title": "Start with<br><em>an introduction.</em>",
    "description": "Add a prospective student’s details and submit a referral with their permission.",
    "points": [
      "A verified lead earns BDT 300",
      "Successful enrolment earns BDT 15,000",
      "Obtain consent before sharing details"
    ],
    "image": "02-refer-orange-studio",
    "alt": "Mobile add referral screen displayed on an iPhone mockup",
    "note": "Describe the referral form as a guided introduction. Remind ambassadors to obtain the student’s permission before sharing personal details. The adviser takes over the education conversation. Suggested time: 55 seconds. Programme rewards: BDT 300 per verified lead and BDT 15,000 per successful enrolment. Tier bonuses are separate one-time achievement rewards."
  },
  {
    "type": "image",
    "theme": "light",
    "label": "Mobile / Track progress",
    "title": "Know where<br><em>things stand.</em>",
    "description": "Follow each lead from verification through successful enrolment.",
    "image": "06-mobile-referrals-cafe",
    "alt": "Mobile referrals screen in a campus café illustration",
    "note": "Connect this screen back to the desktop referral overview. Explain that status visibility lets an ambassador check progress without keeping a separate list. Do not describe a specific status transition as automatic unless confirmed in the deployed system. Suggested time: 45 seconds. Programme rewards: BDT 300 per verified lead and BDT 15,000 per successful enrolment. Tier bonuses are separate one-time achievement rewards.",
    "points": [
      "Verified lead: BDT 300",
      "Successful enrolment: BDT 15,000"
    ]
  },
  {
    "type": "image",
    "theme": "navy",
    "label": "Mobile / Wallet",
    "title": "Rewards you<br><em>can follow.</em>",
    "description": "Review lead and enrolment rewards, then request an available balance.",
    "image": "03-wallet-dark-floating",
    "alt": "Mobile wallet screen on a device against a dark background",
    "note": "Explain available, under review and paid as different wallet states. Highlight BDT 300 per verified lead and BDT 15,000 per successful enrolment. Tier achievement bonuses are separate one-time amounts. Release and payout remain subject to programme verification and approval. Balances shown in the device image are examples.",
    "points": [
      "BDT 300 per verified lead",
      "BDT 15,000 per successful enrolment"
    ]
  },
  {
    "type": "image",
    "theme": "light",
    "label": "Mobile / Profile",
    "title": "Your progress.<br><em>Your next tier.</em>",
    "description": "Start at Standard and progress through Bronze, Silver, Gold and Platinum.",
    "image": "07-profile-sculptural-lilac",
    "alt": "Mobile profile screen presented in a lilac studio",
    "note": "Use the profile to explain tier progress. The qualifying milestones are Bronze at 10, Silver at 25, Gold at 50 and Platinum at 100 qualified referrals. Their one-time achievement bonuses are BDT 2,500, 5,000, 10,000 and 25,000 respectively. These bonuses are separate from lead and enrolment rewards.",
    "points": [
      "One-time tier achievement bonuses",
      "Track your next referral milestone"
    ]
  },
  {
    "type": "journey",
    "theme": "cream",
    "label": "The ambassador journey",
    "title": "From the first introduction<br><em>to a visible outcome.</em>",
    "steps": [
      [
        "Refer",
        "Introduce a prospective student with their permission."
      ],
      [
        "Verify",
        "Earn BDT 300 when the lead is verified."
      ],
      [
        "Enrol",
        "Earn BDT 15,000 for a successful enrolment."
      ],
      [
        "Progress",
        "Reach tier milestones for one-time achievement bonuses."
      ]
    ],
    "note": "Follow the complete reward journey: refer a student with consent, earn BDT 300 when the lead is verified, and earn BDT 15,000 on successful enrolment. Qualified referrals also count toward the tier milestones. Tier achievement bonuses are separate one-time payments. Reward release remains subject to programme verification and approval."
  },
  {
    "type": "ceremony",
    "theme": "navy",
    "label": "The opening ceremony",
    "title": "Let’s open<br><em>the next chapter.</em>",
    "description": "BHE UNI Ambassador Programme",
    "note": "Invite the host and guests to gather for the ceremonial opening. Wait until everyone is ready, then click Begin ceremony reveal or press Enter. The countdown is a presentation effect only: it does not deploy the system, create accounts or trigger payments. Allow around 90 seconds for the ceremony and photographs. Programme rewards: BDT 300 per verified lead and BDT 15,000 per successful enrolment. Tier bonuses are separate one-time achievement rewards."
  },
  {
    "type": "close",
    "theme": "light",
    "label": "Thank you",
    "title": "Your next introduction<br><em>could start here.</em>",
    "description": "Become part of the BHE UNI Ambassador Programme.",
    "image": "01",
    "note": "Thank our guests and invite anyone interested to speak with the BHE UNI team about joining. Use the actual approved joining process at the event. No registration URL or QR code has been invented for this deck. Suggested time: 45 seconds. Programme rewards: BDT 300 per verified lead and BDT 15,000 per successful enrolment. Tier bonuses are separate one-time achievement rewards."
  }
];
