import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { HiOutlineArrowLeft, HiOutlineShare } from 'react-icons/hi2'
import InfoPageLayout from '../../components/pages/InfoPageLayout'
import { newsArticles } from '../../data/communityNews'

export default function CommunityNewsDetailPage({ t }) {
  const { id } = useParams()
  const article = newsArticles.find((item) => item.id === Number(id))

  if (!article) {
    return (
      <InfoPageLayout title={t.pages.communityNews.title} subtitle={t.pages.communityNews.subtitle}>
        <section className="py-14">
          <div className="max-w-[1600px] mx-auto px-5 text-center">
            <p className="text-[#C9A84C] font-medium">Article not found.</p>
            <Link
              to="/community-news"
              className="mt-6 inline-flex items-center gap-2 text-[#C9A84C] hover:underline font-medium"
            >
              <HiOutlineArrowLeft size={18} />
              Back to News
            </Link>
          </div>
        </section>
      </InfoPageLayout>
    )
  }

  return (
    <InfoPageLayout title={t.pages.communityNews.title} subtitle={t.pages.communityNews.subtitle}>
      <section className="py-14">
        <div className="max-w-[1600px] mx-auto px-5">

          <Link
            to="/community-news"
            className="inline-flex items-center gap-2 text-[#C9A84C] hover:underline mb-5" style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            <HiOutlineArrowLeft size={18} />
            Back to News
          </Link>

          <h1 className="text-[#C9A84C] font-oswald text-4xl leading-tight font-bold max-w-7xl">
            {article.title}
          </h1>

          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mt-8 mb-8">
            <div className="flex items-center gap-4">
              <img
                src={article.image}
                alt={article.title}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="text-[#C9A84C] text-sm font-semibold">{article.category === 'padel' ? 'Sports News' : article.category}</p>
                <p className="text-[#C9A84C] text-xs">{article.date}</p>
              </div>
            </div>

            <button className="bg-[#C9A84C] text-white rounded-xl px-5 py-2.5 text-sm flex items-center gap-3 font-semibold hover:bg-[#E8D5A3] duration-300">
              <HiOutlineShare size={18} />
              Share
            </button>
          </div>

          <img
            src={article.image}
            alt={article.title}
            className="w-full h-[420px] rounded-3xl"
          />

          <div className="mt-10">
            <p className="text-[#C9A84C]">
              {article.description}
            </p>
          </div>

        </div>
      </section>
    </InfoPageLayout>
  )
}
