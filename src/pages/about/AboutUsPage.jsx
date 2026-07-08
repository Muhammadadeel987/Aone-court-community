import React from 'react'
import InfoPageLayout from '../../components/pages/InfoPageLayout'

export default function AboutUsPage({ t }) {
  const content = t.pages.aboutUs

  return (
    <InfoPageLayout title={content.title} subtitle={content.subtitle}>
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-2xl border border-[#E8D5A3] bg-[#FDF8EE] p-6">
          <h2 className="text-xl font-semibold text-[#1C1C1C]">{content.highlight}</h2>
          <p className="mt-3 text-[15px] leading-7 text-[#4B4B4B]">{content.body}</p>
        </div>
        <div className="rounded-2xl border border-[#C9A84C] bg-[#0A0A0A] p-6 text-white">
          <h3 className="text-lg font-semibold">{content.callout}</h3>
          <ul className="mt-4 space-y-3 text-sm text-[#F7F2E8]">
            {content.points.map((point) => (
              <li key={point} className="flex gap-2"><span className="text-[#C9A84C]">•</span><span>{point}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </InfoPageLayout>
  )
}
