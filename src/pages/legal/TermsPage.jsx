import React from 'react'
import InfoPageLayout from '../../components/pages/InfoPageLayout'


function SectionIcon({ type }) {
  const common = { className: "w-5 h-5 shrink-0", viewBox: "0 0 24 24", fill: "none" };
  switch (type) {
    case "doc":
      return (
        <svg {...common}>
          <path
            d="M6 2h9l5 5v15a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z"
            stroke="#C9A84C"
            strokeWidth="1.6"
          />
          <path d="M15 2v5h5" stroke="#C9A84C" strokeWidth="1.6" />
        </svg>
      );
    case "people":
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3.2" stroke="#C9A84C" strokeWidth="1.6" />
          <path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" stroke="#C9A84C" strokeWidth="1.6" />
          <circle cx="17" cy="9" r="2.4" stroke="#C9A84C" strokeWidth="1.4" />
          <path d="M15.5 14.3c2.6.3 4.5 2.2 4.5 5.2" stroke="#C9A84C" strokeWidth="1.4" />
        </svg>
      );
    case "copyright":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9.5" stroke="#C9A84C" strokeWidth="1.6" />
          <path d="M14.5 9.3a3.2 3.2 0 1 0 0 5.4" stroke="#C9A84C" strokeWidth="1.6" />
        </svg>
      );
    case "gear":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3" stroke="#C9A84C" strokeWidth="1.6" />
          <path
            d="M12 2.5v3M12 18.5v3M21.5 12h-3M5.5 12h-3M18.5 5.5l-2 2M7.5 16.5l-2 2M18.5 18.5l-2-2M7.5 7.5l-2-2"
            stroke="#C9A84C"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "mail":
      return (
        <svg {...common}>
          <rect x="2.5" y="4.5" width="19" height="15" rx="1.5" stroke="#C9A84C" strokeWidth="1.6" />
          <path d="M3 5.5l9 7 9-7" stroke="#C9A84C" strokeWidth="1.6" />
        </svg>
      );
    default:
      return null;
  }
}
 
function SectionCard({ children }) {
  return (
    <div className="mt-3 rounded-lg border border-[#C9A84C]/25 bg-white p-6 md:p-7 shadow-sm">
      {children}
    </div>
  );
}
 
function Clause({ number, children }) {
  return (
    <p className="mb-3.5 text-[15px] leading-relaxed text-[#1C1C1C]/85">
      <span className="mr-1.5 font-bold text-[#C9A84C]">{number}</span>
      {children}
    </p>
  );
}
 
function BulletList({ items }) {
  return (
    <ul className="mb-3.5 list-disc space-y-1 pl-6 marker:text-[#C9A84C]">
      {items.map((item, i) => (
        <li key={i} className="text-[15px] leading-relaxed text-[#1C1C1C]/85">
          {item}
        </li>
      ))}
    </ul>
  );
}
 
function SectionHeading({ icon, number, title }) {
  return (
    <div className="mt-10 flex items-center gap-2.5  border-b w-full pb-2">
      <SectionIcon type={icon} />
      <h2 className="text-xl font-bold tracking-tight text-[#C9A84C]">
        {number}. {title}
      </h2>
    </div>
  );
}
 
export default function TermsAndConditions() {
  return (
    <div className="min-h-screen w-full bg-white px-4 py-10 sm:py-14">
      {/* Main container with soft shadow */}
        {/* Title */}
        <h1 className="text-4xl max-w-4xl mx-auto font-bold text-[#C9A84C] sm:text-4xl">
          Terms &amp; Conditions
        </h1>
 
        {/* Last updated badge */}
        <div className="mt-5 max-w-4xl mx-auto mb-16 ">
          <div className="rounded-md border bg-[#C9A84C] px-4 inline-block py-2 text-sm font-semibold text-white">
          Last Updated- 22 July,2025
          </div>
        </div>
      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-4 shadow-xl shadow-[#1C1C1C]/10 sm:p-10 md:p-8">
 
        {/* Intro banner */}
        <div className="rounded-r-lg border-l-4 border-[#1C1C1C] bg-[#C9A84C] px-6 py-5 text-[15px] leading-relaxed text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          These Terms and Conditions (<strong className="text-white">&quot;Terms&quot;</strong>) govern
          your access to and use of the Ace Community mobile and web
          application <strong className="text-white">(the &quot;App&quot;)</strong>, owned and
          operated by Ace Community S.A.L., an unlimited liability company
          registered in Lebanon (hereinafter referred to as{" "}
          <strong className="text-white">&quot;we&quot;</strong>,{" "}
          <strong className="text-white">&quot;us&quot;</strong>, or the{" "}
          <strong className="text-white">&quot;Company&quot;</strong>).
        </div>
 
        {/* Acceptance note */}
        <div className="mt-3 rounded-lg bg-[#1C1C1C]/[0.03] px-6 py-5 leading-relaxed text-[#1C1C1C]/85">
          <p>
            By creating an account or using any features of the App, you
            agree to be legally bound by these Terms.
          </p>
          <p className="mt-2">
            If you do not accept these Terms, please refrain from using the
            App.
          </p>
        </div>
 
        {/* 1. Eligibility and Account Creation */}
        <SectionHeading icon="doc" number={1} title="Eligibility and Account Creation" />
        <SectionCard>
          <Clause number="1.1">
            Use of the App requires registration. You agree to provide
            accurate, current, and complete information during the
            registration process and to promptly update such information as
            necessary.
          </Clause>
          <Clause number="1.2">
            The App is available to users aged{" "}
            <strong className="text-[#C9A84C]">13 years and above</strong>. Minors under the age of
            18 may use the App only under the supervision and with the
            consent of a parent or legal guardian, who shall bear full
            responsibility for the minor&apos;s use of the App.
          </Clause>
          <Clause number="1.3">
            You are solely responsible for maintaining the confidentiality of
            your login credentials and for all activities that occur under
            your account.
          </Clause>
        </SectionCard>
 
        {/* 2. Scope of Services */}
        <SectionHeading icon="doc" number={2} title="Scope of Services" />
        <SectionCard>
          <Clause number="2.1">
            The App provides users with access to the following features:
          </Clause>
          <BulletList
            items={[
              "Booking of sports courts (including padel, football etc.)",
              "Purchase of sports equipment",
              "Creation of personal profiles and skill ratings",
              "Player matchmaking and community interaction",
              "In-app messaging",
              "Push notifications",
              "Location-based court search",
              "Social media login and integrations",
            ]}
          />
          <Clause number="2.2">
            All services offered through the App are subject to availability
            and may be modified or discontinued at any time without prior
            notice.
          </Clause>
        </SectionCard>
 
        {/* 3. Payments, Cancellations, and Refunds */}
        <SectionHeading icon="people" number={3} title="Payments, Cancellations, and Refunds" />
        <SectionCard>
          <Clause number="3.1">
            Users may make payments via cash, bank transfer, Western Union or
            Whish Money. Additionally, users may use app credits they
            accumulate within the platform as a form of payment, where
            applicable.
          </Clause>
          <Clause number="3.2">
            A booking or purchase is only confirmed upon receipt of full
            payment.
          </Clause>
          <Clause number="3.3">
            Cancellations must be made no later than the cancellation
            deadline set by the Super Admin, which is currently{" "}
            <strong className="text-[#C9A84C]">6 hours prior</strong> to the scheduled booking, in
            order to be eligible for a refund or credit. Clubs are permitted
            to <strong className="text-[#C9A84C]">reduce</strong> this cancellation deadline to a
            shorter period if they wish to encourage greater booking
            flexibility and generate more traffic; however, they are{" "}
            <strong className="text-[#C9A84C]">not authorized to extend</strong> the cancellation
            deadline beyond the timeframe established by Super Admin.
            <br />
            <br />
            No refunds shall be made for late cancellations or no-shows.
          </Clause>
          <Clause number="3.4">
            Refunds, where applicable, will be processed within 14 days using
            the original method of payment, or alternatively, provided as
            in-app credit at our sole discretion. Payment methods include
            online card payments, onsite payments (subject to club approval),
            online payments split equally among all players, and online
            payments with customized splits per player as determined by the
            game administrator.
          </Clause>
        </SectionCard>
 
        {/* 4. User Conduct */}
        <SectionHeading icon="doc" number={4} title="User Conduct" />
        <SectionCard>
          <Clause number="4.1">
            Users agree not to engage in any activity that:
          </Clause>
          <BulletList
            items={[
              "Violates any applicable law or regulation.",
              "Harasses, defames, abuses, or threatens other users.",
              "Impersonates another individual or entity.",
              "Interferes with the functionality of the App or servers.",
              "Attempts to gain unauthorized access to any part of the App or other accounts.",
            ]}
          />
          <Clause number="4.2">
            We reserve the right to suspend or terminate any account that
            violates these Terms or causes disruption or harm to the
            community or platform.
          </Clause>
        </SectionCard>
 
        {/* 5. Intellectual Property */}
        <SectionHeading icon="copyright" number={5} title="Intellectual Property" />
        <SectionCard>
          <Clause number="5.1">
            All intellectual property rights in and to the{" "}
            <strong className="text-[#C9A84C]">Ace Community</strong> App—including but not limited
            to the design, layout, software code, databases, features,
            functionalities, booking system, content structure, trademarks,
            logos, branding elements, and all underlying technology—are and
            shall remain the sole and exclusive property of{" "}
            <strong className="text-[#C9A84C]">Ace Community</strong>.
          </Clause>
          <Clause number="5.2">
            This includes all visual, audio, and interactive elements of the
            App, such as:
          </Clause>
          <BulletList
            items={[
              "Court booking systems.",
              "Chat and matchmaking functions.",
              "User interfaces.",
              "Sports equipment listings.",
              "Player rating systems.",
              "Event and tournament modules.",
            ]}
          />
          <p className="mb-3.5 text-[15px] leading-relaxed text-[#1C1C1C]/85">
            All media content displayed or used within the App, including but
            not limited to images, icons, photographs, and videos, are the
            property of the App owner or are used under valid licenses.
            Unauthorized use, reproduction, or distribution of such media is
            strictly prohibited.
          </p>
          <p className="mb-3.5 text-[15px] leading-relaxed text-[#1C1C1C]/85">
            The App owner makes no representations or warranties regarding
            third-party media content that may be integrated or linked within
            the App. The App owner disclaims any liability for any data
            collection, tracking, or privacy practices related to such
            third-party media.
          </p>
          <Clause number="5.3">
            All rights, title, and interest in and to content created or
            generated solely by Ace Community as part of operating the
            platform (including system-generated data such as match results
            and analytics) or its users are owned exclusively by Ace
            Community. Users retain ownership of any content they upload or
            post but grant Ace Community the license described above.
          </Clause>
          <Clause number="5.4">
            By uploading or posting content on the App, you grant Ace
            Community a non-exclusive, royalty-free, worldwide, perpetual,
            and transferable license to use, reproduce, display, distribute,
            and modify such content in connection with the operation,
            promotion, and improvement of the App and its services. You
            (users) warrant that you have necessary rights to grant this
            license.
          </Clause>
          <Clause number="5.5">
            Except as expressly permitted in writing by{" "}
            <strong className="text-[#C9A84C]">Ace Community</strong>, you may not copy, reproduce,
            download, modify, adapt, distribute, sell, reverse-engineer, or
            create derivative works based on any part of the App or its
            content.
          </Clause>
          <Clause number="5.6">
            Nothing in these Terms shall be interpreted as granting any
            license or right to use any of the intellectual property owned by{" "}
            <strong className="text-[#C9A84C]">Ace Community</strong>, unless explicitly authorized
            in advance and in writing.
          </Clause>
        </SectionCard>
 
        {/* 6. Limitation of Liability and Disclaimer */}
        <SectionHeading icon="doc" number={6} title="Limitation of Liability and Disclaimer" />
        <SectionCard>
          <Clause number="6.1">
            The App is provided <strong className="text-[#C9A84C]">&quot;as is&quot;</strong> and{" "}
            <strong className="text-[#C9A84C]">&quot;as available&quot;</strong> without any
            warranties of any kind, express or implied, including but not
            limited to merchantability, fitness for a particular purpose, or
            non-infringement.
          </Clause>
          <Clause number="6.2">
            To the maximum extent permitted under Lebanese law, the Company
            disclaims all liability for:
          </Clause>
          <BulletList
            items={[
              "Any loss, injury, or damage resulting from the use of booked courts or facilities",
              "Any transactions or interactions between users",
              "Any malfunction, downtime, or technical issues with the App",
              "The accuracy or completeness of content posted by users or third parties",
            ]}
          />
          <Clause number="6.3">
            The Company shall not be held liable for any indirect,
            incidental, special, or consequential damages, including but not
            limited to loss of profits, loss of data, or personal injury,
            even if advised of the possibility of such damages.
          </Clause>
          <BulletList
            items={[
              "Furthermore, the Company shall not be responsible for any failure or delay in performing its obligations due to causes beyond its reasonable control, including but not limited to natural disasters, war, terrorism, government actions, labor disputes, pandemics, or other force majeure events.",
            ]}
          />
          <Clause number="6.4">
            The total liability of the Company, if any, shall be strictly
            limited to the amount paid by the user for the service giving
            rise to the claim.
          </Clause>
          <BulletList
            items={[
              "Some features of the Service may be offered in a beta or testing phase and are subject to change without prior notice.",
            ]}
          />
        </SectionCard>
 
        {/* 7. Third-Party Services */}
        <SectionHeading icon="doc" number={7} title="Third-Party Services" />
        <SectionCard>
          <Clause number="7.1">
            The App may incorporate services or APIs from third parties,
            including but not limited to Google Maps, Google Analytics, and
            payment processors.
          </Clause>
          <Clause number="7.2">
            The Company is not responsible for the functionality, security,
            or privacy practices of any third-party services.
          </Clause>
        </SectionCard>
 
        {/* 8. Termination */}
        <SectionHeading icon="gear" number={8} title="Termination" />
        <SectionCard>
          <Clause number="8.1">
            We reserve the right to suspend or terminate your account at any
            time and for any reason, including violation of these Terms,
            without prior notice or liability.
          </Clause>
          <Clause number="8.2">
            You may delete your account at any time. Termination shall not
            affect any rights or obligations accrued prior to termination.
          </Clause>
        </SectionCard>
 
        {/* 9. Written Communication */}
        <SectionHeading icon="gear" number={9} title="Written Communication" />
        <SectionCard>
          <Clause number="9.1">
            References to &quot;written form&quot; shall include both physical
            documents and electronic documents with legally recognized
            signatures (e.g., DocuSign or Adobe Sign).
          </Clause>
        </SectionCard>
 
        {/* 10. Governing Law and Jurisdiction */}
        <SectionHeading icon="gear" number={10} title="Governing Law and Jurisdiction" />
        <SectionCard>
          <Clause number="10.1">
            These Terms shall be governed by and construed in accordance with
            the laws of the Lebanese Republic.
          </Clause>
          <Clause number="10.2">
            Any disputes arising out of or relating to these Terms or the use
            of the App shall be subject to the exclusive jurisdiction of the{" "}
            <strong className="text-[#C9A84C]">courts of Beirut, Lebanon.</strong>
          </Clause>
        </SectionCard>
 
        {/* 11. Changes to Terms */}
        <SectionHeading icon="gear" number={11} title="Changes to Terms" />
        <SectionCard>
          <Clause number="11.1">We may update these Terms at any time.</Clause>
          <p className="mb-3.5 text-[15px] leading-relaxed text-[#1C1C1C]/85">
            Material changes will be communicated through the App or by
            email.
          </p>
          <p className="text-[15px] leading-relaxed text-[#1C1C1C]/85">
            Continued use of the App following such changes shall constitute
            your consent to the updated Terms.
          </p>
        </SectionCard>
 
        {/* 12. Contact Information */}
        <SectionHeading icon="mail" number={12} title="Contact Information" />
        <div className="mt-3 rounded-lg bg-[#C9A84C] px-6 py-5 text-[15px] leading-relaxed text-white">
          <p>If you have any questions about these Terms, please contact us at:</p>
          <p className="mt-2.5">
            Email address:{" "}
            <strong className="text-white">support@acecommunity.me</strong>
          </p>
          <p className="mt-1">
            Address: Badaro, Georges Katroux Street, Khanamerian building,
            5th floor - Mazraa, plot no. 4916, section 13.
          </p>
        </div>
      </div>
    </div>
  );
}
