'use client';
import { useState, useEffect } from 'react';
import { getClaims } from '@/lib/api';

const STATUS_LABELS: Record<string, string> = {
  draft: 'Ноорог', submitted: 'Илгээсэн', under_review: 'Хянагдаж байна',
  ai_processing: 'AI боловсруулж байна', pending_inspection: 'Шалгалт хүлээж байна',
  approved: 'Зөвшөөрсөн', partially_approved: 'Хэсэгчлэн зөвшөөрсөн',
  rejected: 'Татгалзсан', closed: 'Хаагдсан',
};

const TYPE_LABELS: Record<string, string> = {
  collision: 'Мөргөлдөөн', rear_end: 'Ар талаас', side_impact: 'Хажуугийн цохилт',
  rollover: 'Эргэлт', hit_and_run: 'Зугтсан', weather: 'Цаг агаар',
  vandalism: 'Эвдрэл', theft: 'Хулгай', fire: 'Түймэр', flood: 'Үер', other: 'Бусад',
};

const STATUS_FILTERS = ['Бүгд', 'draft', 'submitted', 'under_review', 'pending_inspection', 'approved', 'rejected'];

export default function ClaimsPage() {
  const [claims, setClaims] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('Бүгд');
  const [search, setSearch] = useState('');

  useEffect(() => {
    getClaims().then(setClaims).catch(console.error).finally(() => setLoading(false));
  }, []);

  const filtered = claims.filter(c => {
    const matchStatus = filter === 'Бүгд' || c.status === filter;
    const matchSearch = !search || c.claimNumber.toLowerCase().includes(search.toLowerCase()) || c.accidentLocation.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="skeleton h-10 w-64 rounded-xl"/>
        <div className="space-y-3">
          {[1,2,3,4,5].map(i => <div key={i} className="skeleton h-16 rounded-xl"/>)}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-extrabold" style={{ fontFamily: 'Syne' }}>Claim-үүд</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Нийт {claims.length} claim бүртгэлтэй</p>
        </div>
        <div className="text-sm px-4 py-2 rounded-lg font-medium" style={{ background: 'var(--primary-light)', color: 'var(--primary)' }}>
          Апп-аас шинэ claim үүсгэнэ
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {STATUS_FILTERS.map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
            style={{
              background: filter === f ? 'var(--primary)' : 'white',
              color: filter === f ? 'white' : 'var(--text-muted)',
              border: '1px solid',
              borderColor: filter === f ? 'var(--primary)' : 'var(--border)',
            }}>
            {f === 'Бүгд' ? `Бүгд (${claims.length})` : STATUS_LABELS[f] ?? f}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Claim дугаар эсвэл байршлаар хайх..."
          className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm outline-none"
          style={{ border: '1.5px solid var(--border)', background: 'white', color: 'var(--text)' }}
          onFocus={e => e.target.style.borderColor = 'var(--primary)'}
          onBlur={e => e.target.style.borderColor = 'var(--border)'}/>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {filtered.length === 0 ? (
          <div className="py-16 text-center">
            <div className="text-4xl mb-3">🔍</div>
            <p className="font-semibold" style={{ color: 'var(--text-muted)' }}>Claim олдсонгүй</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)', background: 'var(--background)' }}>
                  {['Claim №', 'Ослын төрөл', 'Байршил', 'Огноо', 'Статус', 'AI Зардал', 'Зөвшөөрсөн дүн'].map(h => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((claim, i) => (
                  <tr key={claim.id} className="hover:bg-gray-50 transition-colors" style={{ borderBottom: i < filtered.length - 1 ? '1px solid var(--border)' : 'none' }}>
                    <td className="px-5 py-4">
                      <span className="font-bold text-sm" style={{ color: 'var(--primary)', fontFamily: 'Syne' }}>{claim.claimNumber}</span>
                    </td>
                    <td className="px-5 py-4 text-sm" style={{ color: 'var(--text)' }}>{TYPE_LABELS[claim.accidentType] ?? claim.accidentType}</td>
                    <td className="px-5 py-4 text-sm max-w-xs truncate" style={{ color: 'var(--text-muted)' }}>{claim.accidentLocation}</td>
                    <td className="px-5 py-4 text-sm" style={{ color: 'var(--text-muted)' }}>
                      {new Date(claim.accidentDate).toLocaleDateString('mn-MN', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="px-5 py-4">
                      <span className={`badge-${claim.status} text-xs font-semibold px-2.5 py-1 rounded-full`}>{STATUS_LABELS[claim.status] ?? claim.status}</span>
                    </td>
                    <td className="px-5 py-4 text-sm font-semibold" style={{ color: claim.estimatedRepairCost ? '#7C3AED' : 'var(--text-light)' }}>
                      {claim.estimatedRepairCost ? `₮${Number(claim.estimatedRepairCost).toLocaleString()}` : '—'}
                    </td>
                    <td className="px-5 py-4 text-sm font-semibold" style={{ color: claim.approvedAmount ? 'var(--secondary)' : 'var(--text-light)' }}>
                      {claim.approvedAmount ? `₮${Number(claim.approvedAmount).toLocaleString()}` : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
