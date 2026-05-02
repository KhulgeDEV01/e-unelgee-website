'use client';
import { useState, useEffect } from 'react';
import { getAdminStats, getAdminQuickStats, getClaimsByStatus, getTopDamageTypes, getFraudAlerts, getDisputedClaims, getClaimsByDay } from '@/lib/api';

function StatCard({ label, value, icon, color, bg, sub }: any) {
  return (
    <div className="card p-5">
      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-3" style={{ background: bg }}>{icon}</div>
      <div className="text-2xl font-extrabold mb-1" style={{ fontFamily: 'Syne', color }}>{value ?? '—'}</div>
      <div className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>{label}</div>
      {sub && <div className="text-xs mt-1" style={{ color: 'var(--text-light)' }}>{sub}</div>}
    </div>
  );
}

const STATUS_LABELS: Record<string, string> = {
  draft: 'Ноорог', submitted: 'Илгээсэн', under_review: 'Хянагдаж байна',
  ai_processing: 'AI боловсруулж байна', pending_inspection: 'Шалгалт хүлээж байна',
  approved: 'Зөвшөөрсөн', partially_approved: 'Хэсэгчлэн зөвшөөрсөн',
  rejected: 'Татгалзсан', closed: 'Хаагдсан',
};

export default function AdminPage() {
  const [stats, setStats] = useState<any>(null);
  const [quickStats, setQuickStats] = useState<any>(null);
  const [claimsByStatus, setClaimsByStatus] = useState<any[]>([]);
  const [claimsByDay, setClaimsByDay] = useState<any[]>([]);
  const [damageTypes, setDamageTypes] = useState<any[]>([]);
  const [fraudAlerts, setFraudAlerts] = useState<any[]>([]);
  const [disputedClaims, setDisputedClaims] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const safe = async <T,>(fn: () => Promise<T>, fallback: T): Promise<T> => {
      try { return (await fn()) ?? fallback; } catch { return fallback; }
    };

    Promise.all([
      safe(getAdminStats, null),
      safe(getAdminQuickStats, null),
      safe(getClaimsByStatus, []),
      safe(() => getClaimsByDay(7), []),
      safe(getTopDamageTypes, []),
      safe(getFraudAlerts, []),
      safe(getDisputedClaims, []),
    ]).then(([s, qs, cbs, cbd, dt, fa, dc]) => {
      setStats(s);
      setQuickStats(qs);
      setClaimsByStatus(Array.isArray(cbs) ? cbs : []);
      setClaimsByDay(Array.isArray(cbd) ? cbd : []);
      setDamageTypes(Array.isArray(dt) ? dt : []);
      setFraudAlerts(Array.isArray(fa) ? fa : []);
      setDisputedClaims(Array.isArray(dc) ? dc : []);
      if (!s && !qs) setError('Admin эрх шаардлагатай. Admin эрхтэй хэрэглэгчээр нэвтэрнэ үү.');
    }).finally(() => setLoading(false));
  }, []);

  const formatCurrency = (v: number) => {
    const n = Number(v || 0);
    if (n >= 1e9) return `₮${(n/1e9).toFixed(1)}B`;
    if (n >= 1e6) return `₮${(n/1e6).toFixed(1)}M`;
    if (n >= 1e3) return `₮${(n/1e3).toFixed(0)}K`;
    return `₮${n.toLocaleString()}`;
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1,2,3,4].map(i => <div key={i} className="skeleton h-28 rounded-2xl"/>)}
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[1,2].map(i => <div key={i} className="skeleton h-48 rounded-2xl"/>)}
        </div>
      </div>
    );
  }

  const maxDayCount = Math.max(...claimsByDay.map(d => d.count), 1);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-extrabold" style={{ fontFamily: 'Syne' }}>Admin Panel</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Системийн ерөнхий статистик</p>
      </div>

      {error && (
        <div className="p-4 rounded-xl text-sm" style={{ background: 'var(--danger-light)', color: 'var(--danger)', border: '1px solid rgba(224,36,36,0.2)' }}>
          🔒 {error}
        </div>
      )}

      {/* Main stats */}
      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Нийт claim" value={stats.totalClaims} icon="📋" color="var(--primary)" bg="var(--primary-light)"/>
          <StatCard label="Зөвшөөрсөн" value={stats.approvedClaims} icon="✅" color="var(--secondary)" bg="var(--secondary-light)" sub={`${stats.totalClaims > 0 ? Math.round(stats.approvedClaims/stats.totalClaims*100) : 0}% зөвшөөрөлт`}/>
          <StatCard label="Нийт төлбөр" value={formatCurrency(stats.totalPayoutAmount)} icon="💳" color="#7C3AED" bg="#F5F3FF" sub={`Дундаж: ${formatCurrency(stats.avgClaimAmount)}`}/>
          <StatCard label="Нийт хэрэглэгч" value={stats.totalUsers} icon="👥" color="var(--warning)" bg="var(--warning-light)" sub={`${stats.totalVehicles} машин`}/>
        </div>
      )}

      {/* Quick stats */}
      {quickStats && (
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Өнөөдөр', value: quickStats.todayClaims, payout: quickStats.todayPayout },
            { label: '7 хоног', value: quickStats.weekClaims, payout: null },
            { label: 'Сар', value: quickStats.monthClaims, payout: null },
          ].map(s => (
            <div key={s.label} className="card p-4 text-center">
              <p className="text-xs font-semibold mb-1" style={{ color: 'var(--text-muted)' }}>{s.label}</p>
              <p className="text-3xl font-extrabold" style={{ fontFamily: 'Syne', color: 'var(--primary)' }}>{s.value ?? 0}</p>
              <p className="text-xs" style={{ color: 'var(--text-light)' }}>claim</p>
              {s.payout != null && <p className="text-xs font-semibold mt-1" style={{ color: 'var(--secondary)' }}>{formatCurrency(s.payout)}</p>}
            </div>
          ))}
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Claims by day chart */}
        {claimsByDay.length > 0 && (
          <div className="card p-6">
            <h3 className="font-bold mb-4" style={{ fontFamily: 'Syne' }}>7 хоногийн дүн</h3>
            <div className="space-y-2">
              {claimsByDay.map((d, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-xs w-20 flex-shrink-0" style={{ color: 'var(--text-muted)' }}>
                    {new Date(d.date).toLocaleDateString('mn-MN', { month: 'short', day: 'numeric' })}
                  </span>
                  <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'var(--border)' }}>
                    <div className="h-full rounded-full transition-all" style={{ width: `${(d.count / maxDayCount) * 100}%`, background: 'var(--primary)' }}/>
                  </div>
                  <span className="text-sm font-bold w-6 text-right" style={{ color: 'var(--text)' }}>{d.count}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Status distribution */}
        {claimsByStatus.length > 0 && (
          <div className="card p-6">
            <h3 className="font-bold mb-4" style={{ fontFamily: 'Syne' }}>Статусаар</h3>
            <div className="space-y-2">
              {claimsByStatus.map((s, i) => (
                <div key={i} className="flex items-center justify-between py-1.5">
                  <span className={`badge-${s.status} text-xs font-semibold px-2.5 py-1 rounded-full`}>{STATUS_LABELS[s.status] ?? s.status}</span>
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 rounded-full" style={{ width: `${Math.min(s.count * 8, 80)}px`, background: 'var(--primary)', minWidth: 4 }}/>
                    <span className="text-sm font-bold" style={{ color: 'var(--text)' }}>{s.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Damage types */}
        {damageTypes.length > 0 && (
          <div className="card p-6">
            <h3 className="font-bold mb-4" style={{ fontFamily: 'Syne' }}>🔧 Гэмтлийн төрлүүд</h3>
            <div className="space-y-3">
              {damageTypes.map((d, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-xs font-medium w-24 flex-shrink-0" style={{ color: 'var(--text)' }}>{d.damageType}</span>
                  <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'var(--border)' }}>
                    <div className="h-full rounded-full" style={{ width: `${Math.min(d.percentage, 100)}%`, background: 'var(--secondary)' }}/>
                  </div>
                  <span className="text-xs font-bold w-10 text-right" style={{ color: 'var(--text-muted)' }}>{(d.percentage || 0).toFixed(0)}%</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Fraud alerts */}
        {fraudAlerts.length > 0 && (
          <div className="card p-6">
            <h3 className="font-bold mb-4 flex items-center gap-2" style={{ fontFamily: 'Syne' }}>
              🚨 Сэжигтэй claim-үүд
              <span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={{ background: 'var(--danger-light)', color: 'var(--danger)' }}>{fraudAlerts.length}</span>
            </h3>
            <div className="space-y-3">
              {fraudAlerts.slice(0, 5).map((a, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl" style={{ background: a.suspiciousLevel === 'high' ? '#FEF2F2' : '#FFFBEB', border: `1px solid ${a.suspiciousLevel === 'high' ? 'rgba(224,36,36,0.15)' : 'rgba(255,193,7,0.3)'}` }}>
                  <span className="text-sm">{a.suspiciousLevel === 'high' ? '🔴' : '🟡'}</span>
                  <div>
                    <p className="text-sm font-bold" style={{ color: 'var(--text)', fontFamily: 'Syne' }}>{a.claimNumber}</p>
                    {Array.isArray(a.flags) && a.flags.slice(0, 2).map((f: string, j: number) => (
                      <p key={j} className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>• {f}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Disputed claims */}
      {disputedClaims.length > 0 && (
        <div className="card overflow-hidden">
          <div className="px-6 py-4 border-b flex items-center gap-2" style={{ borderColor: 'var(--border)' }}>
            <h3 className="font-bold" style={{ fontFamily: 'Syne' }}>💬 Санал нийлэхгүй claim-үүд</h3>
            <span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={{ background: 'var(--danger-light)', color: 'var(--danger)' }}>{disputedClaims.length}</span>
          </div>
          <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
            {disputedClaims.slice(0, 8).map((c, i) => (
              <div key={i} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm mb-1" style={{ fontFamily: 'Syne', color: 'var(--primary)' }}>{c.claimNumber}</p>
                    <p className="text-sm italic" style={{ color: 'var(--text-muted)' }}>"{c.disputeReason}"</p>
                    {c.submittedBy && (
                      <p className="text-xs mt-1" style={{ color: 'var(--text-light)' }}>
                        {c.submittedBy.firstName} {c.submittedBy.lastName} • {c.submittedBy.phoneNumber}
                      </p>
                    )}
                  </div>
                  <div className="text-right flex-shrink-0">
                    {c.estimatedRepairCost && (
                      <p className="text-sm font-bold" style={{ color: '#7C3AED' }}>₮{Number(c.estimatedRepairCost).toLocaleString()}</p>
                    )}
                    <p className="text-xs mt-0.5" style={{ color: 'var(--text-light)' }}>
                      {new Date(c.updatedAt).toLocaleDateString('mn-MN', { month: 'short', day: 'numeric' })}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!stats && !quickStats && claimsByStatus.length === 0 && (
        <div className="card py-20 text-center">
          <div className="text-5xl mb-4">🔒</div>
          <p className="font-bold text-lg mb-2" style={{ fontFamily: 'Syne', color: 'var(--text-muted)' }}>Admin эрх шаардлагатай</p>
          <p className="text-sm" style={{ color: 'var(--text-light)' }}>Admin эрхтэй хэрэглэгчээр нэвтэрч ахин оролдоно уу</p>
        </div>
      )}
    </div>
  );
}
