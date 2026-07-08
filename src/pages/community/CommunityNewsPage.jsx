import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { HiChevronDown, HiOutlineCalendarDays, HiOutlineArrowRight } from "react-icons/hi2"
import InfoPageLayout from '../../components/pages/InfoPageLayout'
import newsImage from '../../assets/announce.png'
import { newsArticles } from '../../data/communityNews'

const newsCategories = [
  'Clubs Announcements',
  'ACE Announcements',
  'Tutorials',
]

export default function CommunityNewsPage({ t }) {
  const content = t.pages.communityNews
  const [selectedCategory, setSelectedCategory] = useState('News Categories')
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const news = newsArticles
  const previewLimit = 151
  const truncatePreview = (text) =>
    text.length > previewLimit ? text.slice(0, previewLimit).trimEnd() + '...' : text

  return (
    <InfoPageLayout title={content.title} subtitle={content.subtitle}>
      <section className="bg-white py-24 overflow-hidden">
        <div className="max-w-[1250px] mx-auto px-4 lg:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div>
              <h2
                className="font-bold text-[#C9A84C] leading-tight"
                style={{ fontSize: "36px" }}
              >
                Stay Updated. Stay
                <br />
                Connected. Stay in the Game.
              </h2>

              <p
                className="text-[#1C1C1C] mt-8 max-w-lg leading-9"
                style={{ fontSize: "16px" }}
              >
                From tournaments to club news and rising stars, stay in
                the loop with updates that bring the ACE community
                together, on and off the court.
              </p>
            </div>

            {/* Right Image */}
            <div className="flex justify-center lg:justify-end">
              <img
                src={newsImage}
                alt="Sports News"
                className="w-full max-w-[560px] object-contain"
              />
            </div>
          </div>
             {/* Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mt-16 relative">
            <div className="relative w-full lg:w-auto">
              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="flex items-center gap-2 bg-[#C9A84C] hover:bg-[#E8D5A3] text-white hover:text-[#0A0A0A] font-semibold text-lg px-5 py-3 rounded-lg transition-all duration-300 !w-full lg:w-auto flex !justify-between"
              >
                {selectedCategory}
                <HiChevronDown
                  size={18}
                  className={`transition-transform duration-300 ${dropdownOpen ? 'rotate-180' : 'rotate-0'}`}
                />
              </button>

              {dropdownOpen && (
                <div className="absolute left-0 z-50 mt-2 w-auto rounded-2xl bg-white shadow-xl">
                  {['News Categories', ...newsCategories].map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(category)
                        setDropdownOpen(false)
                      }}
                      className="w-full text-left px-5 py-3 text-[#0A0A0A] transition-colors whitespace-nowrap rounded-lg duration-200 bg-[#FFF9E6] hover:bg-[#F7E1A7]"
                    >
                      {category}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button className="w-full lg:w-auto border border-[#C9A84C] text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0A0A0A] font-semibold px-5 py-3 rounded-lg transition-all duration-300">
              Live Streaming
            </button>
          </div>

          <div className="mt-16">
            <div className="text-center mb-10">
              <h2 className="font-bold text-[#C9A84C] text-[26px]">
                Sports News
              </h2>
            </div>
            <div className="grid gap-8 lg:grid-cols-3">
              {news.map((item) => (
              <Link
                key={item.id}
                to={`/community-news/${item.id}`}
                className="h-full block"
              >
                <article
                  className="overflow-hidden rounded-2xl bg-white shadow-md border border-gray-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl h-full flex flex-col"
                >
                  <div className="relative">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-[200px] w-full object-cover"
                    />

                    <span className="absolute bottom-4 left-4 bg-[#48A8D8] text-white text-xs px-4 py-1 rounded-full capitalize font-semibold">
                      {item.category}
                    </span>
                  </div>

                  <div className="p-5 flex flex-col h-full">
                    <div className="flex items-center gap-2 text-[#9CA3AF] text-sm mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      <HiOutlineCalendarDays size={15} />
                      {item.date}
                    </div>

                    <h3
                      className="font-bold mb-2"
                      style={{
                        fontFamily: "Oswald",
                        color: "#111827",
                        fontSize: "20px",
                      }}
                    >
                      {item.title}
                    </h3>

                    <p
                      className="mb-4 flex-1"
                      style={{
                        fontSize: "14px",
                        color: "#5B7D95",
                      }}
                    >
                      {truncatePreview(item.description)}
                    </p>

                    <div className="mt-auto">
                      <div className="inline-flex items-center gap-2 text-[#C9A84C] text-sm hover:gap-3 duration-300" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                        Read more
                        <HiOutlineArrowRight size={18} />
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </InfoPageLayout>
  )
}
