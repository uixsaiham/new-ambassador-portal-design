export const DEMO_EMAIL_CODE = "123456";
export const emailKey = (value: string) => value.trim().toLowerCase();
export const validEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
export const phoneKey = (value: string) => value.replace(/\D/g, "").replace(/^(?:00880|880)/, "").replace(/^0/, "");
export const validContactPhone = (value: string) => /^1[3-9]\d{8}$/.test(phoneKey(value));
export type EmailChallenge = { email: string; purpose: "register" | "reset"; expiresAt: number; resendAt: number; attempts: number; consumed: boolean };
export function emailChallenge(email: string, purpose: EmailChallenge["purpose"], now: number): EmailChallenge {
  return { email: emailKey(email), purpose, expiresAt: now + 10 * 60_000, resendAt: now + 60_000, attempts: 0, consumed: false };
}
export function verifyEmailCode(challenge: EmailChallenge | null, email: string, purpose: EmailChallenge["purpose"], code: string, now: number): string {
  if (!challenge || challenge.email !== emailKey(email) || challenge.purpose !== purpose || challenge.consumed) return "Request a new email verification code.";
  if (now >= challenge.expiresAt) return "This email code has expired. Request a new code.";
  if (challenge.attempts >= 5) return "Too many incorrect attempts. Request a new code.";
  if (!/^\d{6}$/.test(code)) return "Enter the complete 6-digit email code.";
  if (code !== DEMO_EMAIL_CODE) { challenge.attempts++; return challenge.attempts >= 5 ? "Too many incorrect attempts. Request a new code." : `Incorrect email code. ${5 - challenge.attempts} attempts remaining.`; }
  challenge.consumed = true;
  return "";
}
