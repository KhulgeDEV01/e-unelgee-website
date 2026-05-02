'use client';
import { useState, useEffect } from 'react';
import { getVehicles } from '@/lib/api';

const FUEL_LABELS: Record<string, string> = {
  petrol: '⛽ Бензин', diesel: '🛢️ Дизель',
  electric: '⚡ Цахилгаан', hybrid: '🔋 Гибрид', lpg: '🔵 LPG',
};

const CONDITION_LABELS: Record<string, { label: string; color: string; bg: string }> = {
  excellent: { label: 'Маш сайн', color: '#065F46', bg: '#D1FAE5' },
  good: { label: 'Сайн', color: '#1D4ED8', bg: '#DBEAFE' },
  fair: { label: 'Дунд', color: '#92400E', bg: '#FEF3C7' },
  poor: { label: 'Муу', color: '#991B1B', bg: '#FEE2E2' },
};

export default function VehiclesPage() {
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getVehicles().then(setVehicles).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1,2,3,4,5,6].map(i => <div key={i} className="skeleton h-40 rounded-2xl"/>)}
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold" style={{ fontFamily: 'Syne' }}>Тээвэр хэрэгсэл</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Нийт {vehicles.length} машин бүртгэлтэй</p>
        </div>
        <div className="text-sm px-4 py-2 rounded-lg font-medium" style={{ background: 'var(--primary-light)', color: 'var(--primary)' }}>
          Апп-аас нэмэх боломжтой
        </div>
      </div>

      {vehicles.length === 0 ? (
        <div className="card py-20 text-center">
          <div className="text-5xl mb-4">🚗</div>
          <p className="font-bold text-lg mb-2" style={{ fontFamily: 'Syne', color: 'var(--text-muted)' }}>Машин байхгүй байна</p>
          <p className="text-sm" style={{ color: 'var(--text-light)' }}>Апп-аас шинэ машин бүртгэнэ үү</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {vehicles.map(v => {
            const cond = CONDITION_LABELS[v.condition] || { label: v.condition, color: 'var(--text-muted)', bg: 'var(--border)' };
            return (
              <div key={v.id} className="card p-5 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'var(--primary-light)' }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
                      <path d="M19 17H5m14 0a2 2 0 002-2v-3a7 7 0 00-14 0v3a2 2 0 002 2m14 0v1a2 2 0 01-2 2H7a2 2 0 01-2-2v-1" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: cond.bg, color: cond.color }}>{cond.label}</span>
                </div>
                <h3 className="font-bold text-base mb-1" style={{ fontFamily: 'Syne' }}>{v.make} {v.model}</h3>
                <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }}>{v.year} он • {v.color}</p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs px-2.5 py-1 rounded-lg font-semibold" style={{ background: 'var(--background)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}>
                    🔖 {v.licensePlate}
                  </span>
                  <span className="text-xs px-2.5 py-1 rounded-lg font-semibold" style={{ background: 'var(--background)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}>
                    {FUEL_LABELS[v.fuelType] ?? v.fuelType}
                  </span>
                  {v.mileage && (
                    <span className="text-xs px-2.5 py-1 rounded-lg font-semibold" style={{ background: 'var(--background)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}>
                      📍 {Number(v.mileage).toLocaleString()} км
                    </span>
                  )}
                </div>
                {v.insuranceProvider && (
                  <div className="mt-3 pt-3 border-t flex items-center gap-2" style={{ borderColor: 'var(--border)' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--secondary)" strokeWidth="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{v.insuranceProvider}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
