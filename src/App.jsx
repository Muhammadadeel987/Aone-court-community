import React, { useEffect, useState } from 'react'
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import LoginModal from './components/LoginModal'
import { translations } from './i18n/translations'
import { translateContent } from './i18n/translateService'
import HomePage from './pages/HomePage'
import AboutLandingPage from './pages/about/AboutLandingPage'
import AboutUsPage from './pages/about/AboutUsPage'
import WhyChoosePage from './pages/about/WhyChoosePage'
import CmsPage from './pages/about/CmsPage'
import MarketplacePage from './pages/about/MarketplacePage'
import CommunityNewsPage from './pages/community/CommunityNewsPage'
import CommunityNewsDetailPage from './pages/community/CommunityNewsDetailPage'
import CommunityFeedbackPage from './pages/community/CommunityFeedbackPage'
import TermsPage from './pages/legal/TermsPage'
import PrivacyPage from './pages/legal/PrivacyPage'
import CmsFaqsPage from './pages/faqs/CmsFaqsPage'
import AppFaqsPage from './pages/faqs/AppFaqsPage'
import ContactPage from './pages/ContactPage'
import AoneCommunityPage from './pages/about/AoneCommunityPage'

const mergeContent = (source, override) => {
  if (!override || typeof override !== 'object' || Array.isArray(override)) {
    return source;
  }

  if (!source || typeof source !== 'object' || Array.isArray(source)) {
    return override;
  }

  return Object.fromEntries(
    Object.entries(source).map(([key, value]) => {
      if (override[key] && typeof override[key] === 'object' && !Array.isArray(override[key]) && value && typeof value === 'object' && !Array.isArray(value)) {
        return [key, mergeContent(value, override[key])];
      }

      return [key, override[key] ?? value];
    })
  );
};

export default function App(){
  const [lang, setLang] = useState('en')
  const [dir, setDir] = useState('ltr')
  const [user, setUser] = useState(null)
  const [t, setT] = useState(translations.en)
  const navigate = useNavigate()
  const location = useLocation()
  const isLoginPage = location.pathname === '/login'

  useEffect(()=>{
    const id = window.localStorage.getItem('VITE_GOOGLE_CLIENT_ID') || import.meta.env.VITE_GOOGLE_CLIENT_ID
    if(id && !window.google){
      const script = document.createElement('script')
      script.src = 'https://accounts.google.com/gsi/client'
      script.async = true
      script.defer = true
      document.head.appendChild(script)
    }
  },[])

  useEffect(()=>{
    const stored = localStorage.getItem('aone_user')
    if(stored) setUser(JSON.parse(stored))
  },[])

  useEffect(()=>{
    const currentDir = lang === 'ar' ? 'rtl' : 'ltr'
    setDir(currentDir)
    document.documentElement.lang = lang
    document.documentElement.dir = currentDir
  },[lang])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [location.pathname])

  useEffect(()=>{
    let active = true

    if (lang === 'en') {
      setT(translations.en)
      return () => { active = false }
    }

    const fallback = mergeContent(translations.en, translations[lang] || {})
    setT(fallback)

    translateContent(translations.en, lang, fallback)
      .then((translated) => {
        if (active) {
          setT(translated || fallback)
        }
      })
      .catch(() => {
        if (active) {
          setT(fallback)
        }
      })

    return () => { active = false }
  }, [lang])

  const handleLogin = (u)=> {
    localStorage.setItem('aone_user', JSON.stringify(u))
    setUser(u)
    navigate('/')
  }
  const handleLogout = ()=> { localStorage.removeItem('aone_user'); setUser(null) }
  const handleCloseLogin = ()=> {
    if (location.pathname === '/login') {
      navigate(-1)
    }
  }

  const handleGoogleLogin = ()=>{
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID
    if(!clientId){
      alert('Google Client ID not configured. See README to set VITE_GOOGLE_CLIENT_ID')
      return
    }

    if(window.google){
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: (resp)=>{
          try{
            const payload = JSON.parse(atob(resp.credential.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')))
            const user = { name: payload.name || payload.email, email: payload.email }
            localStorage.setItem('aone_user', JSON.stringify(user))
            setUser(user)
          }catch(e){
            console.error('Google decode failed', e)
          }
        }
      })
      window.google.accounts.id.prompt()
    } else {
      alert('Google script not loaded yet.')
    }
  }

  return (
    <div className="min-h-screen bg-white" dir={dir}>
      {!isLoginPage && (
        <Navbar
          lang={lang}
          setLang={setLang}
          t={t}
          user={user}
          onLoginOpen={()=>navigate('/login')}
          onLogout={handleLogout}
          onGoogleLogin={handleGoogleLogin}
          navigate={navigate}
          location={location}
        />
      )}

      <main>
        <Routes>
          <Route path="/login" element={<LoginModal t={t} onClose={handleCloseLogin} onLogin={handleLogin} onGoogleLogin={handleGoogleLogin} />} />
          <Route path="/" element={<HomePage t={t} dir={dir} lang={lang} navigate={navigate} />} />
          <Route path="/about" element={<AboutLandingPage t={t} />} />
          <Route path="/about-us" element={<AboutUsPage t={t} />} />
          <Route path="/why-choose" element={<WhyChoosePage t={t} />} />
          <Route path="/cms" element={<CmsPage t={t} />} />
          <Route path="/marketplace" element={<MarketplacePage t={t} />} />
          <Route path="/aone-community" element={<AoneCommunityPage t={t} />} />
          <Route path="/community-news" element={<CommunityNewsPage t={t} />} />
          <Route path="/community-news/:id" element={<CommunityNewsDetailPage t={t} />} />
          <Route path="/community-feedback" element={<CommunityFeedbackPage t={t} />} />
          <Route path="/terms" element={<TermsPage t={t} />} />
          <Route path="/privacy" element={<PrivacyPage t={t} />} />
          <Route path="/cms-faqs" element={<CmsFaqsPage t={t} />} />
          <Route path="/app-faqs" element={<AppFaqsPage t={t} />} />
          <Route path="/contact" element={<ContactPage t={t} />} />
        </Routes>
      </main>

      {!isLoginPage && <Footer t={t} onRegisterClick={()=>navigate('/login')} navigate={navigate} />}
    </div>
  )
}

