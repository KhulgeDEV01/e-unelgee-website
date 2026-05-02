'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { login } from '@/lib/api';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const result = await login(email.trim().toLowerCase(), password);
      // Redirect based on role
      if (result.user.role === 'admin' || result.user.role === 'adjuster') {
        router.push('/dashboard');
      } else {
        router.push('/dashboard');
      }
    } catch (err: any) {
      const msg = err?.response?.data?.message || 'Нэвтрэх үед алдаа гарлаа';
      setError(Array.isArray(msg) ? msg.join(', ') : msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--background)' }}>
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden" style={{ background: 'var(--primary)' }}>
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full opacity-10" style={{ background: 'white' }}/>
          <div className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full opacity-10" style={{ background: 'white' }}/>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-white opacity-5 animate-spin-slow"/>
        </div>
        <div className="relative flex flex-col justify-center p-16 text-white">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.2)' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M19 17H5m14 0a2 2 0 002-2v-3a7 7 0 00-14 0v3a2 2 0 002 2m14 0v1a2 2 0 01-2 2H7a2 2 0 01-2-2v-1" strokeLinecap="round"/>
              </svg>
            </div>
            <span style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 22 }}>е-Үнэлгээ</span>
          </div>
          <h2 className="text-4xl font-extrabold mb-6" style={{ fontFamily: 'Syne', lineHeight: 1.2 }}>
            Ослын үнэлгээ<br/>AI-тай хамт
          </h2>
          <p className="text-blue-100 text-base leading-relaxed mb-10">
            Зургаа оруулаад хэдхэн секундын дотор гэмтлийн үнэлгээ аваарай.
          </p>
          <div className="space-y-4">
            {[
              '⚡ 30 секундын дотор үнэлгээ',
              '🔬 Gemini AI гэмтэл таних',
              '🛡️ Аюулгүй, найдвартай',
            ].map(t => (
              <div key={t} className="flex items-center gap-3 text-blue-100 text-sm">
                <span>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'var(--primary)' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M19 17H5m14 0a2 2 0 002-2v-3a7 7 0 00-14 0v3a2 2 0 002 2m14 0v1a2 2 0 01-2 2H7a2 2 0 01-2-2v-1" strokeLinecap="round"/>
              </svg>
            </div>
            <span style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 18 }}>е-Үнэлгээ</span>
          </div>

          <div className="mb-8">
            <h1 className="text-3xl font-extrabold mb-2" style={{ fontFamily: 'Syne' }}>Нэвтрэх</h1>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Таны бүртгэлд нэвтэрнэ үү</p>
          </div>

          {error && (
            <div className="mb-4 p-4 rounded-xl text-sm font-medium" style={{ background: 'var(--danger-light)', color: 'var(--danger)', border: '1px solid rgba(224,36,36,0.2)' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text)' }}>Имэйл хаяг</label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="example@mail.com"
                  required
                  className="w-full pl-11 pr-4 py-3 rounded-xl text-sm outline-none transition-all"
                  style={{ border: '1.5px solid var(--border)', background: 'white', color: 'var(--text)' }}
                  onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border)'}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text)' }}>Нууц үг</label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                    <path d="M7 11V7a5 5 0 0110 0v4"/>
                  </svg>
                </div>
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Нууц үгээ оруулна уу"
                  required
                  className="w-full pl-11 pr-12 py-3 rounded-xl text-sm outline-none transition-all"
                  style={{ border: '1.5px solid var(--border)', background: 'white', color: 'var(--text)' }}
                  onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border)'}
                />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 opacity-50 hover:opacity-80 transition-opacity">
                  {showPass ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl font-semibold text-base text-white transition-all flex items-center justify-center gap-2"
              style={{ background: loading ? '#93C5FD' : 'var(--primary)', fontFamily: 'Syne', boxShadow: loading ? 'none' : '0 4px 14px rgba(26,86,219,0.3)', cursor: loading ? 'not-allowed' : 'pointer' }}
            >
              {loading ? (
                <>
                  <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
                  Нэвтэрч байна...
                </>
              ) : 'Нэвтрэх'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              Бүртгэлгүй юу?{' '}
              <Link href="/" className="font-semibold hover:underline" style={{ color: 'var(--primary)' }}>Нүүр хуудас</Link>
            </p>
          </div>

          <div className="mt-6 p-4 rounded-xl" style={{ background: 'var(--background)', border: '1px solid var(--border)' }}>
            <p className="text-xs font-semibold mb-2" style={{ color: 'var(--text-muted)' }}>🧪 Тест бүртгэл</p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Admin эрхтэй бүртгэл үүсгэн backend-д шууд холбогдоно</p>
          </div>
        </div>
      </div>
    </div>
  );
}
