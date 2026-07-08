import React, { useState } from 'react'
import { FaChevronDown, FaCommentAlt, FaEnvelope, FaUser } from 'react-icons/fa'
import InfoPageLayout from '../../components/pages/InfoPageLayout'
import growth from '../../assets/growth.png'
import feedbackimg from '../../assets/feedback.webp'

export default function CommunityFeedbackPage({ t }) {
  const content = t.pages.communityFeedback
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'Who are you?',
    feedback: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    console.log('Feedback submitted:', formData)
  }

  return (
    <InfoPageLayout title={content.title} subtitle={content.subtitle}>
      <section className="bg-white py-24">
        <div className="mx-auto max-w-[1280px] px-4 lg:px-6">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            {/* Left Image */}
            <div className="flex justify-center">
              <img
                src={growth}
                alt="Community"
                className="h-[345px] w-[90%] rounded-[24px] object-cover"
              />
            </div>

            {/* Right Content */}
            <div className="max-w-[620px]">
              <h2
                className="mb-8 text-xl font-bold leading-tight text-[#C9A84C] lg:text-3xl"
                style={{
                  fontFamily: 'Oswald, sans-serif',
                }}
              >
                Your Voice. Your Game. Our Growth
              </h2>

              <p className="text-[#1C1C1C]">
                ACE Community is powered by its people, players, coaches, and clubs
                like you. Use this space to drop your feedback, share your journey,
                or give us a shout. Once reviewed, your message might be featured on
                our homepage as part of the pulse that keeps ACE alive.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-24">
        <div
          className="absolute inset-0 bg-fixed bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(28, 28, 28, 0.8), rgba(201, 168, 76, 0.72)), url(${feedbackimg})`,
          }}
        />
        <div className="relative mx-auto max-w-[1280px] px-4 lg:px-6">
          <div className="flex justify-end">
            <form
              onSubmit={handleSubmit}
              className="w-full max-w-[670px] rounded-2xl bg-white p-8 shadow-xl sm:p-10"
            >
              <div className="relative mb-6">
                <FaUser className="absolute left-5 top-1/2 -translate-y-1/2 text-[#C9A84C]" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  required
                  className="h-[52px] w-full rounded-lg border border-gray-300 pl-12 pr-4 text-[#1C1C1C] outline-none focus:border-[#C9A84C]"
                />
              </div>

              <div className="relative mb-6">
                <FaEnvelope className="absolute left-5 top-1/2 -translate-y-1/2 text-[#C9A84C]" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  required
                  className="h-[52px] w-full rounded-lg border border-gray-300 pl-12 pr-4 text-[#1C1C1C] outline-none focus:border-[#C9A84C]"
                />
              </div>

              <div className="relative mb-6">
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="h-[52px] w-full appearance-none rounded-lg border border-gray-300 px-4 text-gray-400 outline-none focus:border-[#C9A84C]"
                >
                  <option>Who are you?</option>
                  <option>Player</option>
                  <option>Coach</option>
                  <option>Club</option>
                </select>
                <FaChevronDown className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-[#C9A84C]" />
              </div>

              <div className="relative mb-8">
                <FaCommentAlt className="absolute left-5 top-5 text-[#C9A84C]" />
                <textarea
                  name="feedback"
                  value={formData.feedback}
                  onChange={handleChange}
                  maxLength={300}
                  placeholder="Your Feedback"
                  rows={5}
                  required
                  className="w-full resize-none rounded-lg border border-gray-300 pb-8 pl-12 pr-6 pt-4 text-[#1C1C1C] outline-none focus:border-[#C9A84C]"
                />
                <span className="absolute bottom-3 right-4 text-sm text-[#1C1C1C]">
                  {formData.feedback.length}/300
                </span>
              </div>

              <button
                type="submit"
                className="rounded-xl bg-[#C9A84C] px-8 py-4 font-semibold text-white transition hover:opacity-90"
              >
                Submit Feedback
              </button>
            </form>
          </div>
        </div>
      </section>
    </InfoPageLayout>
  )
}
