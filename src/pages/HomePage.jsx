import React from 'react'
import HeroSlider from '../components/HeroSlider'
import DownloadSection from '../components/DownloadSection'
import CommunityUniqueSection from '../components/CommunityUniqueSection'
import SmartWatchSection from '../components/SmartWatchSection'
import MarketplaceSection from '../components/MarketplaceSection'
import Testimonials from '../components/Testimonials'
import CallSection from '../components/CallSection'

export default function HomePage({ t, dir, lang, navigate }) {
  return (
    <>
      <HeroSlider t={t} dir={dir} lang={lang} navigate={navigate} />
      <DownloadSection t={t} navigate={navigate} />
      <CommunityUniqueSection t={t} navigate={navigate} />
      <SmartWatchSection t={t} navigate={navigate} />
      <MarketplaceSection t={t} navigate={navigate} />
      <Testimonials t={t} />
      <CallSection t={t} navigate={navigate} />
    </>
  )
}
