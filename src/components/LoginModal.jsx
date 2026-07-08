import React, { useState } from 'react'
import transparentlogo from '../assets/transparent logo.png'
import loginmodalimg from '../assets/loginmodal image.webp'

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0">
      <rect x="2.5" y="4.5" width="19" height="15" rx="1.5" stroke="#C9A84C" strokeWidth="1.6" />
      <path d="M3 5.5l9 7 9-7" stroke="#C9A84C" strokeWidth="1.6" />
    </svg>
  );
}
 
function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0">
      <rect x="5" y="10.5" width="14" height="9.5" rx="1.5" stroke="#C9A84C" strokeWidth="1.6" />
      <path d="M8 10.5V7a4 4 0 0 1 8 0v3.5" stroke="#C9A84C" strokeWidth="1.6" />
    </svg>
  );
}
 
function EyeIcon({ visible }) {
  return visible ? (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0">
      <path
        d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"
        stroke="#C9A84C"
        strokeWidth="1.6"
      />
      <circle cx="12" cy="12" r="3" stroke="#C9A84C" strokeWidth="1.6" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0">
      <path
        d="M3 3l18 18M9.9 9.9a3 3 0 0 0 4.2 4.2M6.2 6.4C4 8 2.5 12 2.5 12s3.5 6.5 9.5 6.5c1.8 0 3.3-.5 4.5-1.3M14.5 6.2c-.8-.3-1.6-.5-2.5-.5-2.6 0-4.6 1.2-6 2.5"
        stroke="#C9A84C"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
 
function TrophyIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-9 w-9 shrink-0">
      <path
        d="M7 4h10v4a5 5 0 0 1-10 0V4z"
        stroke="#C9A84C"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M7 5H4.5A2.5 2.5 0 0 0 7 9.5" stroke="#C9A84C" strokeWidth="1.7" />
      <path d="M17 5h2.5A2.5 2.5 0 0 1 17 9.5" stroke="#C9A84C" strokeWidth="1.7" />
      <path d="M12 13v4M9 20h6M9.5 20c0-2 1-2.5 2.5-3 1.5.5 2.5 1 2.5 3" stroke="#C9A84C" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
 
function InfoIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 shrink-0">
      <circle cx="12" cy="12" r="9.5" stroke="#1C1C1C" strokeWidth="1.4" />
      <path d="M12 11v5.5" stroke="#1C1C1C" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="12" cy="8" r="0.9" fill="#1C1C1C" />
    </svg>
  );
}
 
export default function AoneCourtLogin({ onLogin, onClose, t }) {
  const content = t?.loginPage || {
    heading: 'Welcome back to the Arena',
    subtitle: 'Manage your club operations, connect with members, and grow your community in one place.',
    signIn: 'Sign In',
    signInHint: 'Enter your credentials to access the club dashboard.',
    emailLabel: 'Email Address',
    passwordLabel: 'Password',
    keepSignedIn: 'Keep me signed in for 30 days',
    forgotPassword: 'Forgot password?',
    submit: 'ENTER THE COURT →',
    supportText: 'By signing in, you agree to our Terms of Service and Privacy Policy.',
    newToAone: 'New to Aone Court?',
    joinCommunity: 'Join the community',
    learnMore: 'Learn more about Aone Court',
    sideTitle: 'MORE THAN JUST A GAME',
    sideBody: 'Aone Court empowers clubs to deliver elite sporting experiences with professional grade booking, member tracking, and engagement tools.',
  };
  const [showPassword, setShowPassword] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto bg-white">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <div className="flex w-full flex-col justify-center bg-[#F7F7F7] px-6 py-12 sm:px-12 lg:w-1/2 lg:px-20">
          <div className="mx-auto w-full max-w-md">
            <div className="flex items-center justify-center gap-2">
              <div className="leading-tight">
                <img src={transparentlogo} alt="AONE COURT" className="h-16 w-16" />
              </div>
            </div>

            <h1 className="mt-8 text-[26px] font-extrabold text-[#C9A84C]">
              {content.heading}
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-[#1C1C1C]/70">
              {content.subtitle}
            </p>

            <p className="mt-6 text-xs font-bold uppercase tracking-wide text-[#1C1C1C]">
              {content.signIn}
            </p>
            <p className="mt-1 text-[10px] text-[#1C1C1C]/60">
              {content.signInHint}
            </p>

            <label className="mt-5 block text-[10px] font-semibold text-[#1C1C1C]">
              {content.emailLabel}
            </label>
            <div className="mt-1.5 flex items-center gap-2 rounded-lg border border-[#1C1C1C]/15 bg-white px-4 py-3 focus-within:border-[#C9A84C]">
              <MailIcon />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={content.placeholderEmail}
                className="w-full text-[15px] text-[#1C1C1C] placeholder-[#1C1C1C]/40 outline-none"
              />
            </div>

            <label className="mt-4 block text-[10px] font-semibold text-[#1C1C1C]">
              {content.passwordLabel}
            </label>
            <div className="mt-1.5 flex items-center gap-2 rounded-lg border border-[#1C1C1C]/15 bg-white px-4 py-3 focus-within:border-[#C9A84C]">
              <LockIcon />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={content.placeholderPassword}
                className="w-full text-[15px] text-[#1C1C1C] placeholder-[#1C1C1C]/40 outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={content.togglePasswordAria}
              >
                <EyeIcon visible={showPassword} />
              </button>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <label className="flex items-center gap-2 text-[13px] text-[#1C1C1C]/70">
                <input
                  type="checkbox"
                  checked={keepSignedIn}
                  onChange={(e) => setKeepSignedIn(e.target.checked)}
                  className="h-4 w-4 rounded border-[#1C1C1C]/30 accent-[#C9A84C]"
                />
                {content.keepSignedIn}
              </label>
              <a href="#" className="text-[13px] font-semibold text-[#C9A84C] hover:underline">
                {content.forgotPassword}
              </a>
            </div>

            <button
              type="button"
              onClick={() => {
                onLogin?.({ name: email.split('@')[0] || 'Club User', email });
                onClose?.();
              }}
              className="mt-6 w-full rounded-lg bg-[#0A0A0A] py-3 text-sm font-bold tracking-wide text-white shadow-md transition-opacity hover:opacity-90"
            >
              {content.submit}
            </button>

            <p className="mt-4 text-center text-[13px] text-[#1C1C1C]/60">
              {content.supportText}
            </p>

            <hr className="mt-5 border-[#1C1C1C]/10" />

            <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 text-[13px] text-[#1C1C1C]/70">
              <InfoIcon />
              <span>{content.newToAone}</span>
              <a href="#" className="font-semibold text-[#C9A84C] hover:underline">
                {content.joinCommunity}
              </a>
              <span>{content.learnMore}</span>
            </div>
          </div>
        </div>

        <div className="relative hidden w-1/2 overflow-hidden bg-{loginmodalimg} lg:flex lg:items-center lg:justify-center">
          <div className="absolute inset-0 bg-gradient-to-br from-[#1C1C1C] via-[#0A0A0A] to-[#1C1C1C]" />
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#C9A84C]/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-[#C9A84C]/10 blur-3xl" />

          <div className="relative z-10 mx-10 max-w-sm rounded-2xl border border-white/10 bg-white/10 p-8 text-center backdrop-blur-sm">
            <div className="flex justify-center">
              <TrophyIcon />
            </div>
            <h2 className="mt-4 text-2xl font-extrabold leading-tight text-white">
              {content.sideTitle}
            </h2>
            <p className="mt-4 text-[14px] leading-relaxed text-[#E8D5A3]">
              {content.sideBody}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

