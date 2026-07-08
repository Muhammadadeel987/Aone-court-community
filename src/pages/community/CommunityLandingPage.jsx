import React from 'react'
import InfoPageLayout from '../../components/pages/InfoPageLayout'

export default function CommunityLandingPage({ t }) {
  const content = t.pages.community

  return (
    <InfoPageLayout title={content.title} subtitle={content.subtitle}>
      <div className="grid gap-6 md:grid-cols-2">
        {content.cards.map((card) => (
          <div key={card.title} className="rounded-2xl border border-[#E8D5A3] bg-[#FDF8EE] p-6">
            <h2 className="text-xl font-semibold text-[#1C1C1C]">{card.title}</h2>
            <p className="mt-3 text-[15px] leading-7 text-[#4B4B4B]">{card.desc}</p>
          </div>
        ))}
      </div>
    </InfoPageLayout>
  )
}
