import React, { useState } from 'react'
import InfoPageLayout from '../../components/pages/InfoPageLayout'
import { FaChevronDown, FaChevronLeft, FaChevronRight, FaChevronUp } from 'react-icons/fa'
import faqmobileimg from '../../assets/faq mobile.webp'

const pageSizes = [8, 5, 3]

export default function AppFaqsPage({ t }) {
  const content = t?.pages?.appFaqs || {
    title: 'Everything You Need to Know About The AONE APP',
    subtitle: 'Helpful answers about the app experience for members and club managers.',
    items: [
      { question: 'How do I log in?', answer: 'Use the club portal login or your Google account to access your profile.' },
      { question: 'Can I access bookings from the app?', answer: 'Yes, the app gives you direct access to bookings, updates, and community activity.' },
      { question: 'Can I view my membership status?', answer: 'Yes, your membership status and subscriptions are visible from your profile.' },
      { question: 'How do I join an event?', answer: 'Search for events, reserve your spot, and receive confirmation inside the app.' },
      { question: 'Can I enable club notifications?', answer: 'Yes, enable notifications to receive alerts about bookings and announcements.' },
      { question: 'How do I update my availability?', answer: 'Use the availability settings to share your preferred playing times with your club.' },
      { question: 'Can I message my coach through the app?', answer: 'Yes, the app supports messaging and direct communication with club staff.' },
      { question: 'Does the app have a calendar view?', answer: 'Yes, you can view upcoming sessions, matches, and events in a calendar layout.' },
      { question: 'Is multi-language support available?', answer: 'Yes, the app supports multiple languages based on user preferences.' },
      { question: 'How do I update my profile picture?', answer: 'Use the profile editor in the app settings to upload a new photo.' },
      { question: 'Can I see club announcements?', answer: 'Yes, announcements appear on your app dashboard and notifications feed.' },
      { question: 'Does the app support team chat?', answer: 'Yes, you can message teammates and coaches inside the community chat feature.' },
      { question: 'How do I reset my password?', answer: 'Use the forgot password link on the login screen to reset your credentials.' },
      { question: 'Can I book courts for my club?', answer: 'Yes, the app allows court booking and availability checks directly from mobile.' },
      { question: 'How do I manage my schedule?', answer: 'View your upcoming sessions and training events in the app calendar.' },
      { question: 'Can I rate my matches?', answer: 'Yes, you can leave feedback for matches and events after they end.' },
    ],
  }

  const [active, setActive] = useState(null)
  const [page, setPage] = useState(1)
  const faqData = Array.isArray(content?.items) ? content.items : []

  const pages = []
  let nextOffset = 0

  for (const size of pageSizes) {
    const pageItems = faqData.slice(nextOffset, nextOffset + size)
    if (pageItems.length > 0) {
      pages.push(pageItems)
    }
    nextOffset += size
  }

  const totalPages = Math.max(1, pages.length)
  const currentPageFaqs = pages[page - 1] || []
  const pageTitle = content?.title || 'Everything You Need to Know About The AONE APP'
  const pageSubtitle = content?.subtitle || 'Helpful answers about the app experience for members and club managers.'

  const handlePageChange = (newPage) => {
    const validPage = Math.min(Math.max(1, newPage), totalPages)
    setPage(validPage)
    setActive(null)
  }

  return (
    <InfoPageLayout title={content.title} subtitle={content.subtitle}>
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1280px] px-4 lg:px-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 mx-auto">
            <div>
              <h2 className="max-w-md text-2xl font-bold leading-tight text-[#C9A84C] lg:text-4xl">
                {pageTitle}
              </h2>

              <p className="mt-4 max-w-md">
                {pageSubtitle}
              </p>
            </div>

            <div className="flex justify-center">
              <img
                src={faqmobileimg}
                alt="FAQ"
                className="w-full max-w-md rounded-3xl object-cover"
              />
            </div>
          </div>

          <div className="mt-20 max-w-[1280px] mx-auto space-y-5">
                      {currentPageFaqs.map((faq, index) => {
                        const open = active === index
          
                        return (
                          <div
                            key={faq.question}
                            className={`overflow-hidden rounded-2xl transition-all duration-300 ${
                              open ? 'shadow-lg' : 'shadow-lg'
                            }`}
                          >
                            <button
                              onClick={() => setActive(open ? null : index)}
                              className={`flex w-full items-center justify-between px-8 py-6 text-left transition-all duration-300 ${
                                open ? 'bg-[#C9A84C] text-white border-b border-white' : 'bg-white text-[#1C1C1C]'
                              }`}
                            >
                              <span className="font-semibold" style={{fontFamily: 'montserrat, sans-serif'}}>{faq.question}</span>
          
                              {open ? (
                                <FaChevronUp className="text-white" />
                              ) : (
                                <FaChevronDown className="text-[#C9A84C]" />
                              )}
                            </button>
          
                            <div className={`grid transition-all duration-500 ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                              <div className="overflow-hidden">
                                <div className="bg-[#C9A84C] px-8 py-6 text-white" style={{fontFamily: 'montserrat, sans-serif'}}>
                                  {faq.answer}
                                </div>
                              </div>
                            </div>
                          </div>
                        )
                      })}
          
                      {totalPages > 1 && (
                        <div className="flex items-center justify-center gap-3 pt-5">
                          <button
                            type="button"
                            onClick={() => handlePageChange(page - 1)}
                            disabled={page === 1}
                            className="inline-flex h-11 w-11 items-center justify-center text-[#1C1C1C] transition duration-200 disabled:cursor-not-allowed disabled:opacity-50 hover:border-[#C9A84C] hover:text-[#C9A84C]"
                          >
                            <FaChevronLeft />
                          </button>
          
                          {Array.from({ length: totalPages }, (_, index) => {
                            const pageNumber = index + 1
                            const selected = pageNumber === page
                            return (
                              <button
                                key={pageNumber}
                                type="button"
                                onClick={() => handlePageChange(pageNumber)}
                                className={`rounded-lg border px-4 py-2 text-xs font-semibold transition duration-200 ${
                                  selected
                                    ? 'border-[#C9A84C] bg-[#C9A84C] text-white'
                                    : 'border-[#E8D5A3] bg-white text-[#1C1C1C] hover:border-[#C9A84C] hover:text-[#C9A84C]'
                                }`}
                              >
                                {pageNumber}
                              </button>
                            )
                          })}
          
                          <button
                            type="button"
                            onClick={() => handlePageChange(page + 1)}
                            disabled={page === totalPages}
                            className="inline-flex h-11 w-11 items-center justify-center text-[#1C1C1C] transition duration-200 disabled:cursor-not-allowed disabled:opacity-50 hover:border-[#C9A84C] hover:text-[#C9A84C]"
                          >
                            <FaChevronRight />
                          </button>
                        </div>
                      )}
                    </div>
        </div>
      </section>
    </InfoPageLayout>
  )
}
