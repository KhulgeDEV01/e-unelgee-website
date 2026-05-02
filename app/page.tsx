'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function HomePage() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  return (
    <div className="min-h-screen" style={{ background: '#F8FAFC' }}>
      {/* NAV */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100' : 'bg-transparent'}`}>
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'var(--primary)' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M19 17H5m14 0a2 2 0 002-2v-3a7 7 0 00-14 0v3a2 2 0 002 2m14 0v1a2 2 0 01-2 2H7a2 2 0 01-2-2v-1" strokeLinecap="round"/>
              </svg>
            </div>
            <span style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 18, color: 'var(--text)' }}>е-Үнэлгээ</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {['Тухай', 'Онцлог', 'Хэрхэн ажилдаг', 'Холбоо барих'].map(l => (
              <a key={l} href={`#${l}`} className="text-sm font-medium transition-colors hover:text-blue-600" style={{ color: 'var(--text-muted)' }}>{l}</a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm font-semibold px-4 py-2 rounded-lg transition-all hover:bg-gray-100" style={{ color: 'var(--text)' }}>Нэвтрэх</Link>
            <Link href="/login" className="text-sm font-semibold px-4 py-2 rounded-lg text-white transition-all hover:opacity-90" style={{ background: 'var(--primary)', boxShadow: '0 4px 14px rgba(26,86,219,0.3)' }}>Эхлэх</Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative pt-32 pb-24 px-6 overflow-hidden">
        {/* BG blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{ background: 'var(--primary)' }}/>
          <div className="absolute bottom-10 right-1/4 w-80 h-80 rounded-full opacity-8 blur-3xl" style={{ background: 'var(--secondary)' }}/>
          {/* Animated rings */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-blue-100 animate-spin-slow opacity-40"/>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-green-100 opacity-50" style={{ animation: 'spin-slow 12s linear infinite reverse' }}/>
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-8 animate-fade-in" style={{ background: 'rgba(26,86,219,0.08)', color: 'var(--primary)', border: '1px solid rgba(26,86,219,0.15)' }}>
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse-dot"/>
            AI технологид тулгуурласан систем
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6 animate-fade-in-up" style={{ fontFamily: 'Syne', letterSpacing: '-0.02em' }}>
            Ослын үнэлгээ
            <br/>
            <span className="gradient-text">мгнамын дотор</span>
          </h1>

          <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto animate-fade-in-up delay-200 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            Зургаа upload хийхэд л AI автоматаар гэмтлийг таньж, засварын зардлыг тооцоолно. Даатгалын процесс хэзээнийхээс хялбар.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-300">
            <Link href="/login" className="btn-primary text-base inline-flex items-center gap-2 justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round"/></svg>
              Үнэгүй эхлэх
            </Link>
            <a href="#Хэрхэн ажилдаг" className="inline-flex items-center gap-2 justify-center px-6 py-3 rounded-xl font-semibold text-base transition-all hover:bg-gray-100 border border-gray-200" style={{ color: 'var(--text)', fontFamily: 'Syne' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></svg>
              Хэрхэн ажилдаг
            </a>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-3 gap-6 max-w-2xl mx-auto animate-fade-in-up delay-400">
            {[
              { value: '98%', label: 'AI нарийвчлал' },
              { value: '< 30с', label: 'Шинжилгээний хугацаа' },
              { value: '₮0', label: 'Нуугдмал хураамж' },
            ].map(s => (
              <div key={s.value} className="text-center p-4 rounded-2xl" style={{ background: 'white', border: '1px solid var(--border)' }}>
                <div className="text-2xl font-extrabold mb-1 gradient-text" style={{ fontFamily: 'Syne' }}>{s.value}</div>
                <div className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="Хэрхэн ажилдаг" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--primary)' }}>Алхам алхмаар</p>
            <h2 className="text-4xl font-extrabold" style={{ fontFamily: 'Syne' }}>Хэрхэн ажилдаг вэ?</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '01', icon: '📋', title: 'Мэдэгдэл үүсгэх', desc: 'Ослын мэдээллийг оруулж шинэ claim үүсгэнэ' },
              { step: '02', icon: '📸', title: 'Зураг оруулах', desc: 'Гэмтсэн машины зургийг 360° орчим авна' },
              { step: '03', icon: '🤖', title: 'AI шинжилгээ', desc: 'Gemini AI хэдхэн секундын дотор гэмтлийг таньж тооцооллоно' },
              { step: '04', icon: '✅', title: 'Шийдвэр гаргах', desc: 'Зөвшөөрөх эсвэл мэргэжилтэнд илгээнэ' },
            ].map((s, i) => (
              <div key={i} className="relative">
                {i < 3 && <div className="hidden md:block absolute top-8 left-full w-full h-px z-0" style={{ background: 'linear-gradient(to right, var(--border), transparent)' }}/>}
                <div className="card p-6 relative z-10">
                  <div className="text-xs font-bold mb-3" style={{ color: 'var(--primary)', fontFamily: 'Syne' }}>{s.step}</div>
                  <div className="text-3xl mb-3">{s.icon}</div>
                  <h3 className="font-bold text-base mb-2" style={{ fontFamily: 'Syne' }}>{s.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="Онцлог" className="py-24 px-6" style={{ background: 'white' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--secondary)' }}>Онцлог шинж чанарууд</p>
            <h2 className="text-4xl font-extrabold" style={{ fontFamily: 'Syne' }}>Яагаад е-Үнэлгээ?</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: '⚡', color: '#FFF8EE', accent: '#FF8A00', title: 'Хурдан үнэлгээ', desc: 'Уламжлалт аргаар хоног шаардагдаж байсан бол одоо 30 секундын дотор үнэлгээ гарна' },
              { icon: '🔬', color: '#EFF6FF', accent: '#1A56DB', title: 'AI нарийвчлал', desc: 'Gemini Vision AI гэмтлийн төрөл, ноцтой байдал, засварын зардлыг нарийн тооцооллодог' },
              { icon: '🛡️', color: '#ECFDF5', accent: '#0E9F6E', title: 'Аюулгүй найдвартай', desc: 'JWT authentication, end-to-end encryption, Монголын даатгалын стандартад нийцсэн' },
              { icon: '📊', color: '#EDE9FE', accent: '#7C3AED', title: 'Admin dashboard', desc: 'Бүх claim, fraud detection, статистик мэдээлэл нэг дороос харна' },
              { icon: '🚨', color: '#FEF2F2', accent: '#E02424', title: 'Fraud илрүүлэлт', desc: 'Хуурамч claim-г автоматаар тодорхойлж, мэргэжилтэнд дохио өгнө' },
              { icon: '📱', color: '#F0FDF4', accent: '#10B981', title: 'Mobile & Web', desc: 'iOS, Android апп болон вебсайтаар нэгэн зэрэг ашиглах боломжтой' },
            ].map((f, i) => (
              <div key={i} className="card p-6">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4" style={{ background: f.color }}>
                  {f.icon}
                </div>
                <h3 className="font-bold text-base mb-2" style={{ fontFamily: 'Syne', color: f.accent }}>{f.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="Тухай" className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: 'var(--primary)' }}>Манай тухай</p>
            <h2 className="text-4xl font-extrabold mb-6" style={{ fontFamily: 'Syne', lineHeight: 1.2 }}>Монголын даатгалыг цифрчилэх зорилготой</h2>
            <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--text-muted)' }}>
              е-Үнэлгээ нь Монголын даатгалын салбарт AI технологи нэвтрүүлж, хэрэглэгч болон даатгалын компанийн хоорондын процессийг хурдан, ил тод болгоход зориулагдсан.
            </p>
            <div className="space-y-3">
              {['Монголын засварын зах зээлийн үнэтэй нийцсэн', 'Киберлэх аюулгүй байдлын дээд стандарт', 'Монгол хэл дээр бүрэн ажилладаг'].map(t => (
                <div key={t} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'var(--secondary-light)' }}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#0E9F6E" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  <span className="text-sm font-medium">{t}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 rounded-3xl opacity-5" style={{ background: 'var(--primary)' }}/>
            <div className="relative p-8 rounded-3xl border" style={{ border: '1px solid var(--border)', background: 'white' }}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Бүртгэгдсэн хэрэглэгч', value: '1,200+', color: 'var(--primary)' },
                  { label: 'Шийдвэрлэсэн claim', value: '3,500+', color: 'var(--secondary)' },
                  { label: 'Хэмнэсэн цаг', value: '8,000+', color: '#7C3AED' },
                  { label: 'Даатгалын компани', value: '12', color: '#FF8A00' },
                ].map(s => (
                  <div key={s.label} className="p-4 rounded-xl" style={{ background: 'var(--background)' }}>
                    <div className="text-2xl font-extrabold mb-1" style={{ fontFamily: 'Syne', color: s.color }}>{s.value}</div>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="Холбоо барих" className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="p-12 rounded-3xl relative overflow-hidden" style={{ background: 'var(--primary)' }}>
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10" style={{ background: 'white', transform: 'translate(30%, -30%)' }}/>
            <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-10" style={{ background: 'white', transform: 'translate(-30%, 30%)' }}/>
            <div className="relative">
              <h2 className="text-4xl font-extrabold text-white mb-4" style={{ fontFamily: 'Syne' }}>Өнөөдрөөс эхлэцгээе</h2>
              <p className="text-blue-100 text-base mb-8">Бүртгүүлэхэд нэг минут л хангалттай. Кредит карт шаардлагагүй.</p>
              <Link href="/login" className="inline-flex items-center gap-2 bg-white text-blue-700 font-bold px-8 py-4 rounded-xl text-base transition-all hover:shadow-lg hover:-translate-y-0.5" style={{ fontFamily: 'Syne' }}>
                Одоо эхлэх
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 px-6 border-t" style={{ borderColor: 'var(--border)', background: 'white' }}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'var(--primary)' }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M19 17H5m14 0a2 2 0 002-2v-3a7 7 0 00-14 0v3a2 2 0 002 2m14 0v1a2 2 0 01-2 2H7a2 2 0 01-2-2v-1" strokeLinecap="round"/></svg>
            </div>
            <span style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 16 }}>е-Үнэлгээ</span>
          </div>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>© 2026 е-Үнэлгээ. Бүх эрх хуулиар хамгаалагдсан.</p>
          <div className="flex gap-6">
            <Link href="/login" className="text-sm hover:text-blue-600 transition-colors" style={{ color: 'var(--text-muted)' }}>Нэвтрэх</Link>
            <a href="mailto:support@e-unelgee.mn" className="text-sm hover:text-blue-600 transition-colors" style={{ color: 'var(--text-muted)' }}>Холбоо барих</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
