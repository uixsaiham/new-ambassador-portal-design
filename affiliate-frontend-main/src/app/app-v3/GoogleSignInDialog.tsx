"use client";
import { useEffect, useRef, useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { api } from "@/lib/api";
import { useAuth, type User } from "@/context/AuthContext";
import GooglePhoneDialog, { type GoogleSignupIdentity } from "@/components/GooglePhoneDialog";
import s from "./workspace.module.css";

export default function GoogleSignInDialog({ intent, onClose, onAuthenticated }: { intent: "signin" | "signup"; onClose: () => void; onAuthenticated: (user: User) => void }) {
 const panel = useRef<HTMLDialogElement>(null);
 const pending = useRef(false);
 const [busy, setBusy] = useState(false);
 const [error, setError] = useState("");
 const [identity, setIdentity] = useState<GoogleSignupIdentity | null>(null);
 const { signInWithToken } = useAuth();
 useEffect(() => { const dialog = panel.current; dialog?.showModal(); return () => dialog?.close(); }, []);
 const completeSignIn = (token: string) => signInWithToken(token, { onAuthenticated });
 const close = () => { if (!pending.current) onClose(); };
 return <>
 <dialog ref={panel} className={s.dialog} aria-labelledby="google-signin-title" onCancel={event => { event.preventDefault(); close(); }}>
  <button type="button" className={s.closeDialog} aria-label="Close Google sign-in" disabled={busy} onClick={close}>×</button>
  <h2 id="google-signin-title">Continue with Google</h2>
  <p>Choose your Google account to securely continue to your ambassador portal.</p>
  {process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ? <div inert={busy || !!identity}>
   <GoogleLogin auto_select={false} useOneTap={false} text="continue_with" shape="pill" width="280" onError={() => setError("Google sign-in failed. Please try again.")} onSuccess={async response => {
    if (pending.current) return;
    if (!response.credential) { setError("Google did not return a sign-in credential. Please try again."); return; }
    pending.current = true; setBusy(true); setError("");
    try {
     const result = await api.post<GoogleSignupIdentity & { needs_profile: boolean; access_token?: string }>("/auth/google/prepare", { credential: response.credential, intent });
     if (result.needs_profile && result.email && result.verification_token) setIdentity(result);
     else if (result.access_token) await completeSignIn(result.access_token);
     else throw new Error("Could not complete Google sign-in. Please try again.");
    } catch (error) { setError(error instanceof Error ? error.message : "Could not connect to the sign-in service."); }
    finally { pending.current = false; setBusy(false); }
   }} />
  </div> : <p role="alert">Google sign-in needs a configured Google OAuth client ID. Please contact the portal administrator.</p>}
  {busy && <p role="status">Verifying your Google account…</p>}
  {error && <p role="alert">{error}</p>}
 </dialog>
 {identity && <GooglePhoneDialog identity={identity} testMode={false} onSignIn={completeSignIn} onClose={() => setIdentity(null)} />}
 </>;
}
