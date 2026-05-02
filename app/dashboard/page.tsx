'use client';
import { useState, useEffect } from 'react';
import { getClaims, getVehicles } from '@/lib/api';

interface Claim {
  id: string;
  claimNumber: string;
  status: string;
  accidentType: string;
  accidentLocation: string;
  accidentDate: string;
  estimatedRepairCost?: number;
  createdAt: string;
}

const STATUS_LABELS: Record<string, string> = {
  draft: 'Ноорог',
  submitted: 'Илгээсэн',
  under_review: 'Хянагдаж байна',
  ai_processing: 'AI боловсруулж байна',
  pending_inspection: 'Шалгалт хүлээж байна',
  approved: 'Зөвшөөрсөн',
  partially_approved: 'Хэсэгчлэн зөвшөөрсөн',
  rejected: 'Татгалзсан',
  closed: 'Хаагдсан',
};

const TYPE_LABELS: Record<string, string> = {
  collision: 'Мөргөлдөөн', rear_end: 'Ар талаас', side_impact: 'Хажуу',
  rollover: 'Эргэлт', hit_and_run: 'Зугтсан', weather: 'Цаг агаар',
  vandalism: 'Эвдрэл', theft: 'Хулгай', fire: 'Түймэр', flood: 'Үер', other: 'Бусад',
};

function StatCard({ label, value, icon, color, bg, sub }: any) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: bg }}>
          <span style={{ color }}>{icon}</span>
        </div>
      </div>
      <div className="text-2xl font-extrabold mb-1" style={{ fontFamily: 'Syne', color }}>{value}</div>
      <div className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>{label}</div>
      {sub && <div className="text-xs mt-1" style={{ color: 'var(--text-light)' }}>{sub}</div>}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`badge-${status} text-xs font-semibold px-2.5 py-1 rounded-full`}>
      {STATUS_LABELS[status] ?? status}
    </span>
  );
}

export default function DashboardPage() {
  const [claims, setClaims] = useState<Claim[]>([]);
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [c, v] = await Promise.all([
          getClaims().catch(() => []),
          getVehicles().catch(() => []),
        ]);
        setClaims(c);
        setVehicles(v);
      } catch {
        setError('Өгөгдөл ачааллахад алдаа гарлаа. Backend ажиллаж байгаа эсэхийг шалгана уу.');
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const total = claims.length;
  const pending = claims.filter(c => ['submitted', 'under_review', 'pending_inspection'].includes(c.status)).length;
  const approved = claims.filter(c => c.status === 'approved').length;
  const totalCost = claims.reduce((s, c) => s + (c.estimatedRepairCost ? Number(c.estimatedRepairCost) : 0), 0);
  const recent = [...claims].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 8);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1,2,3,4].map(i => <div key={i} className="skeleton h-28 rounded-2xl"/>)}
        </div>
        <div className="skeleton h-64 rounded-2xl"/>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold" style={{ fontFamily: 'Syne' }}>Dashboard</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Таны claim болон тээвэр хэрэгслийн тойм</p>
      </div>

      {error && (
        <div className="p-4 rounded-xl text-sm" style={{ background: 'var(--danger-light)', color: 'var(--danger)', border: '1px solid rgba(224,36,36,0.2)' }}>
          ⚠️ {error}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Нийт claim" value={total} icon="📋" color="var(--primary)" bg="var(--primary-light)" sub={`${vehicles.length} машин бүртгэлтэй`}/>
        <StatCard label="Хянагдаж буй" value={pending} icon="⏳" color="var(--warning)" bg="var(--warning-light)" sub="Шалгалт хүлээж байна"/>
        <StatCard label="Зөвшөөрсөн" value={approved} icon="✅" color="var(--secondary)" bg="var(--secondary-light)" sub={`${total > 0 ? Math.round(approved/total*100) : 0}% зөвшөөрөлт`}/>
        <StatCard label="Нийт зардал" value={totalCost > 0 ? `₮${(totalCost/1000000).toFixed(1)}M` : '₮0'} icon="💰" color="#7C3AED" bg="#F5F3FF" sub="AI тооцоолсон"/>
      </div>

      {/* Recent claims */}
      <div className="card overflow-hidden">
        <div className="px-6 py-4 border-b flex items-center justify-between" style={{ borderColor: 'var(--border)' }}>
          <h2 className="font-bold text-base" style={{ fontFamily: 'Syne' }}>Сүүлийн claim-үүд</h2>
          <a href="/dashboard/claims" className="text-sm font-semibold hover:underline" style={{ color: 'var(--primary)' }}>Бүгдийг харах →</a>
        </div>
        {recent.length === 0 ? (
          <div className="py-16 text-center">
            <div className="text-4xl mb-3">📋</div>
            <p className="font-semibold" style={{ color: 'var(--text-muted)' }}>Claim байхгүй байна</p>
            <p className="text-sm mt-1" style={{ color: 'var(--text-light)' }}>Апп-аас шинэ claim үүсгэнэ үү</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  {['Claim №', 'Ослын төрөл', 'Байршил', 'Огноо', 'Статус', 'Зардал'].map(h => (
                    <th key={h} className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recent.map((claim, i) => (
                  <tr key={claim.id} className="transition-colors hover:bg-gray-50" style={{ borderBottom: i < recent.length - 1 ? '1px solid var(--border)' : 'none' }}>
                    <td className="px-6 py-4">
                      <span className="font-bold text-sm" style={{ color: 'var(--primary)', fontFamily: 'Syne' }}>{claim.claimNumber}</span>
                    </td>
                    <td className="px-6 py-4 text-sm" style={{ color: 'var(--text)' }}>
                      {TYPE_LABELS[claim.accidentType] ?? claim.accidentType}
                    </td>
                    <td className="px-6 py-4 text-sm max-w-xs truncate" style={{ color: 'var(--text-muted)' }}>
                      {claim.accidentLocation}
                    </td>
                    <td className="px-6 py-4 text-sm" style={{ color: 'var(--text-muted)' }}>
                      {new Date(claim.accidentDate).toLocaleDateString('mn-MN', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="px-6 py-4"><StatusBadge status={claim.status}/></td>
                    <td className="px-6 py-4 text-sm font-semibold" style={{ color: claim.estimatedRepairCost ? '#7C3AED' : 'var(--text-light)' }}>
                      {claim.estimatedRepairCost ? `₮${Number(claim.estimatedRepairCost).toLocaleString()}` : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Status distribution */}
      {claims.length > 0 && (
        <div className="grid md:grid-cols-2 gap-4">
          <div className="card p-6">
            <h3 className="font-bold mb-4" style={{ fontFamily: 'Syne' }}>Статусаар</h3>
            <div className="space-y-3">
              {Object.entries(
                claims.reduce((acc: Record<string, number>, c) => {
                  acc[c.status] = (acc[c.status] || 0) + 1;
                  return acc;
                }, {})
              ).map(([status, count]) => (
                <div key={status} className="flex items-center gap-3">
                  <StatusBadge status={status}/>
                  <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'var(--border)' }}>
                    <div className="h-full rounded-full transition-all" style={{ width: `${(count / total) * 100}%`, background: 'var(--primary)' }}/>
                  </div>
                  <span className="text-sm font-semibold w-8 text-right" style={{ color: 'var(--text)' }}>{count}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="card p-6">
            <h3 className="font-bold mb-4" style={{ fontFamily: 'Syne' }}>Ослын төрлөөр</h3>
            <div className="space-y-2">
              {Object.entries(
                claims.reduce((acc: Record<string, number>, c) => {
                  const label = TYPE_LABELS[c.accidentType] ?? c.accidentType;
                  acc[label] = (acc[label] || 0) + 1;
                  return acc;
                }, {})
              ).slice(0, 6).map(([type, count]) => (
                <div key={type} className="flex items-center justify-between py-1.5">
                  <span className="text-sm" style={{ color: 'var(--text-muted)' }}>{type}</span>
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 rounded-full" style={{ width: `${(count/total)*80}px`, background: 'var(--secondary)', minWidth: 8 }}/>
                    <span className="text-sm font-semibold" style={{ color: 'var(--text)' }}>{count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
