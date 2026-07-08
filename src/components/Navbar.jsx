import React, { useState } from "react";
import {
  FaGlobeAmericas,
  FaChevronDown,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import logo from "../assets/AONE-logo.png";

export default function Navbar({
  lang,
  setLang,
  t,
  user,
  onLoginOpen,
  onLogout,
  onGoogleLogin,
  navigate,
  location,
}) {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const menus = [
    {
      label: t.nav.about,
      items: [
        { label: t.nav.menuItems.aboutUs, path: '/about' },
        { label: t.nav.menuItems.whyChoose, path: '/why-choose' },
        { label: t.nav.menuItems.cms, path: '/cms' },
        { label: 'The AONE Community', path: '/aone-community' },
        { label: t.nav.menuItems.marketplace, path: '/marketplace' },
      ],
    },
    {
      label: t.nav.community,
      items: [
        { label: t.nav.communityItems.news, path: '/community-news' },
        { label: t.nav.communityItems.feedback, path: '/community-feedback' },
      ],
    },
    {
      label: t.nav.legal,
      items: [
        { label: t.nav.legalItems.terms, path: '/terms' },
        { label: t.nav.legalItems.privacy, path: '/privacy' },
      ],
    },
    {
      label: t.nav.faqs,
      items: [
        { label: t.nav.faqItems.cms, path: '/cms-faqs' },
        { label: t.nav.faqItems.app, path: '/app-faqs' },
      ],
    },
    {
      label: t.nav.contact,
      items: [
        { label: t.nav.contactItem, path: '/contact' },
      ],
    },
  ];

  const languages = [
    { code: "en", label: "English" },
    { code: "es", label: "Español" },
    { code: "fr", label: "Français" },
    { code: "ar", label: "العربية" },
  ];

  const normalizePath = (path) => (path || '').replace(/\/+$/, '') || '/';
  const currentPath = normalizePath(location?.pathname || '/');

  return (
    <header
      className="sticky top-0 z-50 bg-white border-b border-[#E8D5A3]"
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="h-[89px] flex items-center justify-between">
          <div className="flex items-center flex-shrink-0">
            <button type="button" onClick={() => navigate('/')} className="flex items-center">
              <img
                src={logo}
                alt="AONE COURTS logo"
                className="h-[89px] w-[83px] object-contain"
              />
            </button>
          </div>

          <nav className="hidden min-[1260px]:flex flex-2 items-center justify-between gap-4">
            <div className={`flex items-center gap-4 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
              {menus.map((menu, index) => {
                const currentPath = location?.pathname || ''
                const normalizePath = (path) => path.replace(/\/+$|\/?$/, '')
                const isActive = menu.items.some((item) => currentPath === normalizePath(item.path))

                return (
                  <div
                    key={index}
                    className="relative"
                    onMouseLeave={() => setOpenMenu(null)}
                  >
                    <button
                      onMouseEnter={() => setOpenMenu(index)}
                      onClick={() => setOpenMenu(index)}
                      className={`text-[20px] font-medium whitespace-nowrap transition py-1 z-50${
                          isActive
                            ? 'text-[#C9A84C] border-b-4 border-[#C9A84C]'
                            : 'text-[#1C1C1C] hover:text-[#C9A84C]'
                        }`}
                    >
                      {menu.label}
                    </button>
                    {menu.items.length > 0 && openMenu === index && (
                      <div className="absolute left-0 top-[39px] bg-white shadow-xl rounded-xl w-[240px] overflow-hidden">
                        {menu.items.map((item) => {
                          const isItemActive = currentPath === normalizePath(item.path)

                          return (
                            <button
                              key={item.path}
                              type="button"
                              onClick={() => {
                                navigate(item.path)
                                setOpenMenu(null)
                              }}
                              className={`block w-full px-5 py-3 text-left cursor-pointer transition ${
                                isItemActive
                                  ? 'bg-[#E8D5A3] text-[#C9A84C] font-semibold'
                                  : 'text-[#1C1C1C] hover:bg-[#E8D5A3]'
                              }`}
                            >
                              {item.label}
                            </button>
                          )
                        })}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            <div className={`flex items-center gap-3 shrink-0 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
              <div className="relative">
                <button
                  onClick={() => setOpenMenu(openMenu === "lang" ? null : "lang")}
                  className="flex items-center gap-1.5 text-[#1C1C1C] hover:text-[#C9A84C] transition font-medium whitespace-nowrap"
                >
                  <FaGlobeAmericas />
                  <span>{lang.toUpperCase()}</span>
                  <FaChevronDown size={12} />
                </button>

                {openMenu === "lang" && (
                  <div className={`absolute ${lang === "ar" ? "left-0" : "right-0"} top-[40px] bg-white shadow-lg rounded-xl w-[180px] overflow-hidden`}>
                    {languages.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => {
                          setLang(l.code);
                          setOpenMenu(null);
                        }}
                        className="w-full text-left px-5 py-3 hover:bg-[#E8D5A3] transition"
                      >
                        {l.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {!user ? (
                <button
                  onClick={onLoginOpen}
                  className="bg-[#C9A84C] text-[#0A0A0A] px-5 py-2.5 rounded-xl font-semibold hover:bg-[#b79638] transition whitespace-nowrap"
                >
                  {t.nav.login}
                </button>
              ) : (
                <div className="flex items-center gap-3">
                  <span className="text-[14px] font-medium">{user.name}</span>
                  <button
                    onClick={onLogout}
                    className="text-[#C9A84C] font-semibold text-[14px]"
                  >
                    {t.nav.logout}
                  </button>
                </div>
              )}
            </div>
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="min-[1260px]:hidden text-2xl"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {mobileOpen && (
          <div className="min-[1260px]:hidden pb-6 border-t border-[#E8D5A3]">
            <div className="flex flex-col gap-4 pt-5">
              {menus.map((menu) => {
                const isMenuActive = menu.items.some((item) => currentPath === normalizePath(item.path))

                return menu.items.length > 0 ? (
                  <details key={menu.label} open={isMenuActive}>
                    <summary className={`cursor-pointer font-semibold py-2 text-[19px] transition ${
                      isMenuActive ? 'text-[#C9A84C]' : 'text-[#1C1C1C]'
                    }`}>
                      {menu.label}
                    </summary>
                    <div className="pl-4 pt-3 space-y-2">
                      {menu.items.map((item) => {
                        const isItemActive = currentPath === normalizePath(item.path)

                        return (
                          <button
                            key={item.path}
                            type="button"
                            onClick={() => {
                              navigate(item.path)
                              setMobileOpen(false)
                            }}
                            className={`block w-full text-left text-[19px] transition ${
                              isItemActive
                                ? 'text-[#C9A84C] font-semibold'
                                : 'text-[#1C1C1C]'
                            }`}
                          >
                            {item.label}
                          </button>
                        )
                      })}
                    </div>
                  </details>
                ) : (
                  <button
                    key={menu.label}
                    type="button"
                    onClick={() => {
                      navigate(menu.path || '/contact')
                      setMobileOpen(false)
                    }}
                    className="text-left font-semibold py-2 text-[19px] text-[#1C1C1C]"
                  >
                    {menu.label}
                  </button>
                )
              })}

              <div className="flex flex-col gap-3 border-t border-[#E8D5A3] pt-3">
                <div className="flex items-center justify-between rounded-xl border border-[#E8D5A3] px-4 py-3">
                  <span className="font-semibold text-[20px] text-[#1C1C1C]">{lang.toUpperCase()}</span>
                  <div className="flex flex-wrap gap-2">
                    {languages.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => {
                          setLang(l.code);
                          setMobileOpen(false);
                        }}
                        className={`rounded-full px-3 py-1 text-sm ${lang === l.code ? 'bg-[#C9A84C] text-[#0A0A0A]' : 'bg-[#F7F2E8] text-[#1C1C1C]'}`}
                      >
                        {l.label}
                      </button>
                    ))}
                  </div>
                </div>

                {!user ? (
                  <button
                    onClick={onLoginOpen}
                    className="bg-[#C9A84C] rounded-xl py-3 font-semibold text-[14px]"
                  >
                    {t.nav.login}
                  </button>
                ) : (
                  <div className="flex items-center justify-between rounded-xl border border-[#E8D5A3] px-4 py-3">
                    <span className="text-[14px] font-medium">{user.name}</span>
                    <button onClick={onLogout} className="text-[#C9A84C] font-semibold text-[14px]">
                      {t.nav.logout}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
