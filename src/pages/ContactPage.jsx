import React, { useState } from "react";

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0">
      <circle cx="12" cy="8" r="3.5" stroke="#C9A84C" strokeWidth="1.6" />
      <path d="M4.5 20c0-4 3.4-6.5 7.5-6.5S19.5 16 19.5 20" stroke="#C9A84C" strokeWidth="1.6" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0">
      <rect x="2.5" y="4.5" width="19" height="15" rx="1.5" stroke="#C9A84C" strokeWidth="1.6" />
      <path d="M3 5.5l9 7 9-7" stroke="#C9A84C" strokeWidth="1.6" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0">
      <path
        d="M5 4.5h3l1.5 4-2 1.5a12 12 0 0 0 6.5 6.5l1.5-2 4 1.5v3c0 1-1 1.5-2 1.5C10.5 20.5 3.5 13.5 3.5 6.5c0-1 .5-2 1.5-2z"
        stroke="#C9A84C"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0">
      <path d="M6 9l6 6 6-6" stroke="#C9A84C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MessageIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0">
      <path
        d="M4 5.5h16v10H9l-4 3.5v-3.5H4v-10z"
        stroke="#C9A84C"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const ROLE_OPTIONS = ["Player", "Coach", "Club Owner", "Other"];
const SUBJECT_OPTIONS = [
  "Select a subject",
  "General Inquiry",
  "Technical Support",
  "Partnership",
  "Feedback",
  "Other",
];

const COUNTRIES = [
  { code: 'US', name: 'United States', dial_code: '+1', flag: '🇺🇸' },
  { code: 'GB', name: 'United Kingdom', dial_code: '+44', flag: '🇬🇧' },
  { code: 'CA', name: 'Canada', dial_code: '+1', flag: '🇨🇦' },
  { code: 'AU', name: 'Australia', dial_code: '+61', flag: '🇦🇺' },
  { code: 'IN', name: 'India', dial_code: '+91', flag: '🇮🇳' },
  { code: 'DE', name: 'Germany', dial_code: '+49', flag: '🇩🇪' },
  { code: 'FR', name: 'France', dial_code: '+33', flag: '🇫🇷' },
  { code: 'ES', name: 'Spain', dial_code: '+34', flag: '🇪🇸' },
  { code: 'IT', name: 'Italy', dial_code: '+39', flag: '🇮🇹' },
  { code: 'BR', name: 'Brazil', dial_code: '+55', flag: '🇧🇷' },
  { code: 'MX', name: 'Mexico', dial_code: '+52', flag: '🇲🇽' },
  { code: 'NL', name: 'Netherlands', dial_code: '+31', flag: '🇳🇱' },
  { code: 'SE', name: 'Sweden', dial_code: '+46', flag: '🇸🇪' },
  { code: 'NZ', name: 'New Zealand', dial_code: '+64', flag: '🇳🇿' },
  { code: 'ZA', name: 'South Africa', dial_code: '+27', flag: '🇿🇦' },
  { code: 'AE', name: 'United Arab Emirates', dial_code: '+971', flag: '🇦🇪' },
  { code: 'SA', name: 'Saudi Arabia', dial_code: '+966', flag: '🇸🇦' },
  { code: 'JP', name: 'Japan', dial_code: '+81', flag: '🇯🇵' },
  { code: 'CN', name: 'China', dial_code: '+86', flag: '🇨🇳' },
  { code: 'KR', name: 'South Korea', dial_code: '+82', flag: '🇰🇷' },
  { code: 'NG', name: 'Nigeria', dial_code: '+234', flag: '🇳🇬' },
  { code: 'AR', name: 'Argentina', dial_code: '+54', flag: '🇦🇷' },
  { code: 'TR', name: 'Turkey', dial_code: '+90', flag: '🇹🇷' },
  { code: 'PL', name: 'Poland', dial_code: '+48', flag: '🇵🇱' },
  { code: 'BE', name: 'Belgium', dial_code: '+32', flag: '🇧🇪' },
  { code: 'CH', name: 'Switzerland', dial_code: '+41', flag: '🇨🇭' },
  { code: 'DK', name: 'Denmark', dial_code: '+45', flag: '🇩🇰' },
  { code: 'NO', name: 'Norway', dial_code: '+47', flag: '🇳🇴' },
  { code: 'FI', name: 'Finland', dial_code: '+358', flag: '🇫🇮' },
  { code: 'IE', name: 'Ireland', dial_code: '+353', flag: '🇮🇪' },
  // Add more countries as needed
];

export default function ContactPage({ t }) {
  const content = t?.pages?.contact || {
    title: 'Talk to the ACE Team',
    heading: 'Need help, feedback, or just want to chat sports?',
    body: 'We\'re all ears. Whether you\'re a player, coach, or club manager, the ACE Team is ready to answer your questions and help you serve your best game.',
    placeholderName: 'Enter your name',
    placeholderEmail: 'Enter your email',
    placeholderPhone: 'Enter phone number',
    placeholderMessage: 'Write your message here',
    button: 'Let\'s AONE It',
    roleLabel: 'Are you...',
    roleOptions: ['Player', 'Coach', 'Club Owner', 'Other'],
    subjectOptions: ['Select a subject', 'General Inquiry', 'Technical Support', 'Partnership', 'Feedback', 'Other'],
  };
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [openCountry, setOpenCountry] = useState(false);
  const [subject, setSubject] = useState(content.subjectOptions?.[0] || SUBJECT_OPTIONS[0]);
  const [openSubject, setOpenSubject] = useState(false);
  const [role, setRole] = useState("");
  const [message, setMessage] = useState("");

  const maxMessageLength = 300;
  const roleOptions = content.roleOptions || ROLE_OPTIONS;
  const subjectOptions = content.subjectOptions || SUBJECT_OPTIONS;

  return (

    <div className="min-h-screen w-full bg-white py-20 sm:py-14">
      <div className="mx-auto max-w-3xl px-4 lg:px-0">
        <div className="rounded-xl bg-[#C9A84C] py-8 text-center shadow-lg shadow-[#C9A84C]/30">
          <h1 className="text-2xl md:text-4xl font-bold text-white">{content.title}</h1>
        </div>
 
        <div className="relative mt-8 overflow-hidden rounded-3xl border border-[#1C1C1C]/5 bg-white shadow-xl shadow-[#1C1C1C]/10">
   
          <div className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-[#E8D5A3]" />
          <div className="pointer-events-none absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-[#E8D5A3]" />

          <div className="relative px-4 py-20 lg:p-16">
            <h2 className="text-center text-xl md:text-[22px] font-bold text-[#C9A84C]">
              {content.heading}
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-center text-[#1C1C1C]/70">
              {content.body}
            </p>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-center rounded-lg border border-[#1C1C1C]/15 px-4 py-3 focus-within:border-[#C9A84C]">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={content.placeholderName}
                  className="w-full text-[15px] font-[Montserrat] text-[#1C1C1C] placeholder-[#1C1C1C]/40 outline-none"
                />
                <UserIcon />
              </div>

              <div className="flex items-center rounded-lg border border-[#1C1C1C]/15 px-4 py-3 focus-within:border-[#C9A84C]">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={content.placeholderEmail}
                  className="w-full text-[15px] font-[Montserrat] text-[#1C1C1C] placeholder-[#1C1C1C]/40 outline-none"
                />
                <MailIcon />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="relative flex items-center rounded-lg border border-[#1C1C1C]/15 focus-within:border-[#C9A84C]">
                <button
                  type="button"
                  onClick={() => setOpenCountry((s) => !s)}
                  className="flex shrink-0 items-center gap-1.5 px-3 py-3 bg-white hover:bg-[#F7F2E8]/50 transition-colors"
                >
                  <span className="text-lg">{country.flag}</span>
                  <span className="text-[15px] font-medium text-[#1C1C1C]">{country.dial_code}</span>
                </button>

                <div className="h-6 w-px bg-[#1C1C1C]/10"></div>

                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={content.placeholderPhone}
                  className="w-full px-3 py-3 text-[15px] font-[Montserrat] text-[#1C1C1C] placeholder-[#1C1C1C]/40 outline-none bg-white"
                />
                <span className="pr-3">
                  <PhoneIcon />
                </span>

                {openCountry && (
                  <div className="absolute left-0 top-full z-50 mt-1 max-h-60 w-full min-w-64 overflow-auto rounded-lg border bg-white shadow-lg">
                    {COUNTRIES.map((c) => (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => {
                          setCountry(c);
                          setOpenCountry(false);
                        }}
                        className="flex w-full items-center gap-2 px-3 py-2.5 text-left hover:bg-[#F7F2E8]"
                      >
                        <span className="text-lg">{c.flag}</span>
                        <span className="text-sm text-[#1C1C1C]">{c.name}</span>
                        <span className="ml-auto text-sm text-[#1C1C1C]/70">{c.dial_code}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="relative flex items-center rounded-lg border border-[#1C1C1C]/15 px-3 py-3 focus-within:border-[#C9A84C]">
                <button
                  type="button"
                  onClick={() => setOpenSubject((s) => !s)}
                  className="flex flex-1 items-center text-left text-[15px] font-[Montserrat] text-[#C9A84C] transition-colors"
                >
                  {subject}
                </button>
                <ChevronDownIcon />

                {openSubject && (
                  <div className="absolute left-0 top-full z-50 mt-1 w-full overflow-auto rounded-lg border bg-white shadow-lg">
                    {subjectOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setSubject(opt);
                          setOpenSubject(false);
                        }}
                        className="flex w-full items-center px-4 py-3 text-left text-[15px] font-[Montserrat] text-[#1C1C1C] hover:bg-[#F7F2E8]"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <p className="mt-6 text-[15px] font-bold text-[#C9A84C]">{content.roleLabel}</p>
            <div className="mt-3 flex flex-wrap gap-3">
              {roleOptions.map((option) => {
                const isSelected = role === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setRole(option)}
                    className={`rounded-full border px-5 py-2 text-sm font-semibold transition-colors ${
                      isSelected
                        ? "border-[#C9A84C] bg-[#C9A84C] text-white"
                        : "border-[#1C1C1C]/15 bg-white text-[#C9A84C] hover:border-[#C9A84C]"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {/* Message */}
            <div className="mt-6 rounded-lg border border-[#1C1C1C]/15 p-4 focus-within:border-[#C9A84C]">
              <div className="flex items-start gap-2">
                <span className="mt-0.5">
                  <MessageIcon />
                </span>
                <textarea
                  value={message}
                  onChange={(e) =>
                    e.target.value.length <= maxMessageLength &&
                    setMessage(e.target.value)
                  }
                  placeholder={content.placeholderMessage}
                  rows={5}
                  className="w-full resize-none text-[15px] font-[Montserrat] text-[#1C1C1C] placeholder-[#1C1C1C]/40 outline-none"
                />
              </div>
              <div className="mt-2 text-right text-xs text-[#1C1C1C]/40">
                {message.length}/{maxMessageLength}
              </div>
            </div>

            {/* Submit button */}
            <button
              type="button"
              className="mt-8 rounded-lg bg-[#C9A84C] px-7 py-3 text-sm font-bold text-white shadow-md shadow-[#C9A84C]/30 transition-opacity hover:opacity-90"
            >
              {content.button}
            </button>
          </div>
        </div>
      </div>
       <section className="relative overflow-hidden mt-10 px-4 lg:px-0">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=1800')",
        }}
      />

      <div className="absolute inset-0 bg-[#0A0A0A]/70"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#C9A84C]/10 via-transparent to-transparent"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col items-center justify-center text-center">
          <h2 className="text-xl md:text-2xl font-bold text-white mb-10">
           Want to take the next step now?
          </h2>

          <div className="flex flex-col sm:flex-row gap-5">
            <button className="px-5 py-2.5 text-sm font-bold  rounded-xl bg-[#C9A84C] text-[#0A0A0A] hover:bg-[#E8D5A3] transition-all duration-300 shadow-xl">
              {t.hero.cta}
            </button>

            <button className="px-5 py-3 text-sm font-bold  rounded-xl border border-[#E8D5A3] bg-white/10 backdrop-blur-md text-white hover:bg-[#E8D5A3] hover:text-[#0A0A0A] transition-all duration-300">
              {t.footer.buttons.register}
            </button>
          </div>
        </div>
      </div>
        </section>
    </div>
  );
}
