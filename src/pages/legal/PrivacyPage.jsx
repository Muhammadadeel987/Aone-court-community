import React from 'react'
import InfoPageLayout from '../../components/pages/InfoPageLayout'

function SectionCard({ children }) {
  return (
    <div className="mt-3 rounded-lg bg-white p-6 shadow-lg md:p-7">
      {children}
    </div>
  )
}

function SectionHeading({ number, title }) {
  return (
    <div className="mt-10 flex items-center gap-2.5">
      <h2 className="text-xl md:text-[28px] font-bold tracking-tight text-[#C9A84C]">
        {number}. {title}
      </h2>
    </div>
  )
}

function SubHeading({ letter, title }) {
  return (
    <h3 className="mb-2 mt-4 text-[15px] font-bold text-[#C9A84C] first:mt-0">
      {letter}. {title}
    </h3>
  )
}

function Paragraph({ children }) {
  return (
    <p className="mb-3.5 text-[15px] leading-relaxed text-[#1C1C1C]/85 last:mb-0">
      {children}
    </p>
  )
}

function BulletList({ items }) {
  return (
    <ul className="mb-3.5 list-disc space-y-1 pl-6 marker:text-[#C9A84C] last:mb-0">
      {items.map((item, i) => (
        <li key={i} className="text-[15px] leading-relaxed text-[#1C1C1C]/85">
          {item}
        </li>
      ))}
    </ul>
  )
}

export default function PrivacyPage({ t }) {
  const content = t?.pages?.privacy || {
    title: 'Privacy Policy',
    subtitle: 'We are committed to keeping personal information secure and transparent.',
  }

  return (
    <InfoPageLayout title={content.title} subtitle={content.subtitle}>
      <div className="min-h-screen max-w-5xl mx-auto bg-white px-4 lg:px-6 py-10 sm:py-14">
          <div className="rounded-xl bg-[#C9A84C] py-6 text-center shadow-lg shadow-[#C9A84C]/30">
            <h1 className="text-2xl font-bold text-white md:text-4xl">Privacy Policy</h1>
          </div>

          <div className="mt-4 inline-block rounded-lg bg-[#C9A84C] px-5 py-2 text-sm font-semibold text-white shadow-sm">
            Effective Date: 22 July, 2025
          </div>

          <div className="relative mt-12 mb-8 overflow-hidden rounded-r-lg bg-[#C9A84C] py-5 pl-7 pr-6 leading-relaxed text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            <span className="absolute inset-y-0 left-0 w-1.5 bg-[#0A0A0A]" />
            This Privacy Policy (<strong className="text-white">&quot;Policy&quot;</strong>) governs the collection, use, storage, disclosure, and protection of personal data by <strong className="text-white">Ace Community</strong>, an unlimited liability company duly established under the laws of the Lebanese Republic (<strong className="text-white">&quot;Company&quot;</strong>, <strong className="text-white">&quot;we&quot;</strong>, <strong className="text-white">&quot;us&quot;</strong>, or <strong className="text-white">&quot;our&quot;</strong>), in connection with your access to and use of the Ace Community mobile and web application (the <strong className="text-white">&quot;App&quot;</strong>).
          </div>
        <div className="mx-auto max-w-5xl rounded-2xl border border-[#1C1C1C]/5 bg-white p-6 shadow-xl shadow-[#1C1C1C]/10 sm:p-10 md:p-12">

          <div className="mt-3 rounded-lg shadow-lg px-6 py-5 text-xl font-semibold leading-relaxed text-[#1C1C1C]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            By creating an account, accessing, or using the App, you confirm that you have read, understood, and agreed to the practices described in this Policy.
          </div>

          <SectionHeading number={1} title="Scope and Consent" />
          <SectionCard>
            <Paragraph>This Policy applies to all users of the App.</Paragraph>
            <Paragraph>
              By accessing or using the App, you <strong className="text-[#C9A84C]">expressly consent</strong> to the collection, processing, storage, and use of your personal data as described herein.
            </Paragraph>
            <Paragraph>If you do not agree, you must refrain from using the App.</Paragraph>
          </SectionCard>

          <SectionHeading number={2} title="Legal Framework" />
          <SectionCard>
            <Paragraph>
              This Policy complies with the provisions of <strong className="text-[#C9A84C]">Law No. 81/2018</strong> on Electronic Transactions and Personal Data in Lebanon and is designed to ensure compliance with international data protection principles, including the <strong className="text-[#C9A84C]">General Data Protection Regulation (GDPR)</strong>, to the extent applicable.
            </Paragraph>
          </SectionCard>

          <SectionHeading number={3} title="Data Collected" />
          <SectionCard>
            <Paragraph>We may collect and process the following categories of data:</Paragraph>

            <SubHeading letter="a" title="Personal Identification Data" />
            <BulletList items={['Full name, username, date of birth.', 'Email address, mobile number.', 'Nationality (optional), gender (optional).']} />

            <SubHeading letter="b" title="Account and Usage Data" />
            <BulletList items={['Profile photo, bio, activity history.', 'Court bookings, sports preferences.', 'Match participation, chat history.', 'Communications with support.']} />

            <SubHeading letter="c" title="Location Data" />
            <BulletList items={['Device location (with consent), for venue recommendations and player discovery.']} />

            <SubHeading letter="d" title="Technical Data" />
            <BulletList items={['IP address, device ID, operating system, browser type.', 'Log files, cookies, and session data.', 'App usage analytics.']} />

            <SubHeading letter="e" title="Payment Data" />
            <BulletList items={['Payment method and transaction records (cash, bank transfer, Western Union or Whish Money).', 'We do not store or process credit card information directly.']} />
          </SectionCard>

          <SectionHeading number={4} title="Purpose of Processing" />
          <SectionCard>
            <Paragraph>Your data may be processed for the following legitimate purposes:</Paragraph>
            <BulletList items={['Creating and managing user accounts.', 'Processing court bookings, purchases, and refunds.', 'Enabling player interactions, chats, and events.', 'Managing user profiles and matchmaking features.', 'Conducting internal analytics and improving services.', 'Displaying your public profile to other users.', 'Detecting and preventing unauthorized access or misuse.', 'Complying with legal and regulatory obligations.']} />
          </SectionCard>

          <SectionHeading number={5} title="Ownership and Rights in User Content" />
          <SectionCard>
            <Paragraph>
              Any information, photographs, comments, reviews, or other content that you voluntarily upload to the App (<strong className="text-[#C9A84C]">&quot;User Content&quot;</strong>) may be collected and used by the Company in accordance with this Policy and the Terms and Conditions.
            </Paragraph>
            <Paragraph>
              You grant the Company an irrevocable, royalty-free, worldwide, perpetual, sublicensable license to use, copy, modify, distribute, display, publish, and otherwise exploit any User Content for any legitimate business, operational, or promotional purpose.
            </Paragraph>
            <Paragraph>
              All intellectual property rights in and to such content, when published through the App, shall be deemed owned or licensed by the Company.
            </Paragraph>
          </SectionCard>

          <SectionHeading number={6} title="Disclosure of Information" />
          <SectionCard>
            <Paragraph>We may disclose personal data to the following categories of recipients:</Paragraph>
            <BulletList items={[
              <><strong className="text-[#C9A84C]">Authorized service providers</strong>, including hosting, analytics, communication, and marketing platforms.</>,
              <><strong className="text-[#C9A84C]">Payment or financial institutions</strong>, solely to confirm transactions.</>,
              <><strong className="text-[#C9A84C]">Venue partners</strong>, for the fulfillment of bookings.</>,
              <><strong className="text-[#C9A84C]">Governmental or judicial authorities</strong>, when required under Lebanese law, court orders, or regulatory obligations.</>,
              <><strong className="text-[#C9A84C]">Other users</strong>, in connection with features that involve player matching, public profiles, or event participation.</>,
            ]} />
            <Paragraph>
              <strong className="text-[#C9A84C]">We do not sell, lease, or rent your personal data to third parties.</strong>
            </Paragraph>
          </SectionCard>

          <SectionHeading number={7} title="Data Retention" />
          <SectionCard>
            <Paragraph>
              We retain your personal data only for as long as necessary to fulfill the purposes for which it was collected, including complying with legal, accounting, or reporting requirements. Unless a longer retention period is required or permitted by law, we will retain your data for no more than <strong className="text-[#C9A84C]">[X years/months]</strong> after your last interaction with our services or account closure.
            </Paragraph>
            <Paragraph>You may request deletion of your account and associated data, subject to any legal or contractual retention obligations.</Paragraph>
          </SectionCard>

          <SectionHeading icon="shield" number={8} title="Data Security" />
          <SectionCard>
            <Paragraph>
              We implement commercially reasonable administrative, technical, and physical safeguards to protect personal data against loss, misuse, unauthorized access, disclosure, alteration, or destruction.
            </Paragraph>
            <Paragraph>
              Despite these efforts, we do not guarantee the absolute security of information transmitted over the internet or stored electronically, and you expressly acknowledge and accept this risk.
            </Paragraph>
          </SectionCard>

          <SectionHeading number={9} title="User Rights" />
          <SectionCard>
            <Paragraph>Subject to applicable law, you may:</Paragraph>
            <BulletList items={['Request access to your personal data.', 'Request correction or deletion of inaccurate or outdated data.', 'Object to or restrict processing under certain conditions.', 'Withdraw your consent at any time if we are processing your personal data based on your prior consent (for example, for marketing communications or certain types of cookies). This will not affect the legality of any processing carried out before you withdrew your consent.', 'Request a copy of your personal data in a portable format (where applicable).']} />
            <Paragraph>To exercise your rights, send a signed request to:</Paragraph>
            <Paragraph>Email: <strong className="text-[#C9A84C]">legal@acecommunity.me</strong></Paragraph>
          </SectionCard>

          <SectionHeading number={10} title="Use of the App by Minors" />
          <SectionCard>
            <Paragraph>
              Use of the App by people under the age of 18 is permitted <strong className="text-[#C9A84C]">only with the explicit consent and supervision of a parent or legal guardian</strong>, who shall be fully responsible for the minor&apos;s activities on the App.
            </Paragraph>
            <Paragraph>We do not knowingly collect personal data from minors without such consent.</Paragraph>
          </SectionCard>

          <SectionHeading number={11} title="International Transfers" />
          <SectionCard>
            <Paragraph>If your data is transferred to or processed in countries outside Lebanon, we will ensure that appropriate safeguards are in place, consistent with applicable laws, to protect your data.</Paragraph>
          </SectionCard>

          <SectionHeading number={12} title="Third-Party Services and Links" />
          <SectionCard>
            <Paragraph>The App may contain links to third-party services (e.g. Google Maps, Apple/Google login, Facebook Pixel).</Paragraph>
            <Paragraph>These third parties operate independently, and their privacy practices are governed by their own policies.</Paragraph>
            <Paragraph>We disclaim all liability for their conduct.</Paragraph>
          </SectionCard>

          <SectionHeading number={13} title="Changes to This Privacy Policy" />
          <SectionCard>
            <Paragraph>We reserve the right to amend this Policy at any time.</Paragraph>
            <Paragraph>Any material changes will be notified via the App or email.</Paragraph>
            <Paragraph>Your continued use of the App following any changes shall constitute your acceptance of the updated Policy.</Paragraph>
          </SectionCard>

          <SectionHeading number={14} title="Limitation of Liability" />
          <SectionCard>
            <Paragraph>
              To the <strong className="text-[#C9A84C]">maximum extent permitted by Lebanese law</strong>, the Company shall not be liable for any indirect, incidental, or consequential damages arising from the collection, use, or disclosure of personal data in accordance with this Policy.
            </Paragraph>
            <Paragraph>Use of the App and provision of personal data is done <strong className="text-[#C9A84C]">at your own risk.</strong></Paragraph>
          </SectionCard>

          <SectionHeading number={15} title="Contact Information" />
          <div className="mt-3 rounded-lg bg-[#C9A84C] px-6 py-5 text-[15px] leading-relaxed text-white">
            <p>If you have any questions or concerns regarding this Policy or your personal data, please contact:</p>
            <p className="mt-2.5 font-semibold">Ace Community</p>
            <p className="mt-1">Email: <strong className="text-white">Support@acecommunity.me</strong></p>
            <p className="mt-1">Address: plot no. 4916, section 13, Badaro, Georges Katroux Street, Khanamerian building, 5th floor, Mazraa, Beirut 1105</p>
          </div>
        </div>
      </div>
    </InfoPageLayout>
  )
}