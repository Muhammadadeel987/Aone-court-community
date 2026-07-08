import React, { useState } from 'react'
import InfoPageLayout from '../../components/pages/InfoPageLayout'
import { FaChevronDown, FaChevronLeft, FaChevronRight, FaChevronUp } from 'react-icons/fa'
import faqimg from '../../assets/faq.webp'

const pageSizes = [8, 5, 3]

export default function CmsFaqsPage({ t }) {
  const content = t?.pages?.cmsFaqs || {
    title: 'CMS FAQs',
    subtitle: 'Answers to the most common questions about managing your club.',
    items: [
      {
        question: 'What is the Club Management System (CMS)?',
        answer:
          'The ACE CMS is your all-in-one solution for managing your club efficiently. From court bookings and memberships to events, finances, accounting, and member engagement, everything is managed from one powerful dashboard.',
      },
      {
        question: 'How do I register my club on the CMS?',
        answer:
          "Simply create an account, verify your club details, and complete the onboarding process. Once approved, you'll gain full access to the management dashboard.",
      },
      {
        question: 'Can members book courts online?',
        answer:
          'Yes. Members can easily check availability and reserve courts directly through the platform using any device.',
      },
      {
        question: 'Does the CMS support payment tracking?',
        answer:
          'Absolutely. The system includes payment tracking, invoicing, financial reports, and accounting tools.',
      },
      {
        question: 'Can I manage memberships and renewals from the CMS?',
        answer:
          'Yes. The CMS helps you track memberships, renewals, and member status in one place.',
      },
      {
        question: 'Can I use the CMS for event planning and promotions?',
        answer:
          'Yes. You can create events, publish updates, and communicate with members directly through the platform.',
      },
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
  const pageTitle = content?.title || 'CMS FAQs'
  const pageSubtitle = content?.subtitle || 'Answers to the most common questions about managing your club.'

  const handlePageChange = (newPage) => {
    const validPage = Math.min(Math.max(1, newPage), totalPages)
    setPage(validPage)
    setActive(null)
  }

  return (
    <InfoPageLayout title={content.title} subtitle={content.subtitle}>
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1280px] px-4 lg:px-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 md:gap-6 w-full max-w-[1280px] px-4 lg:px-6 mx-auto">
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
                src={faqimg}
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
