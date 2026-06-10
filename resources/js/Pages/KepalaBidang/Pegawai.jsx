import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { Badge, SearchInput, EmptyState } from '@/Components/UI';

function ProgressRing({ value }) {
    const r = 16, c = 2 * Math.PI * r;
    const dash = (value / 100) * c;
    const color = value >= 80 ? '#22c55e' : value >= 50 ? '#3b82f6' : '#f59e0b';
    return (
        <svg width="40" height="40" viewBox="0 0 40 40" className="flex-shrink-0">
            <circle cx="20" cy="20" r={r} fill="none" stroke="#f3f4f6" strokeWidth="3" />
            <circle cx="20" cy="20" r={r} fill="none" stroke={color} strokeWidth="3"
                strokeDasharray={`${dash} ${c}`} strokeLinecap="round" transform="rotate(-90 20 20)" />
            <text x="20" y="24" textAnchor="middle" fontSize="9" fontWeight="600" fill={color}>{value}%</text>
        </svg>
    );
}

export default function Pegawai({ pegawai = [] }) {
    const [search, setSearch] = useState('');

    const filtered = pegawai.filter(p =>
        p.nama.toLowerCase().includes(search.toLowerCase()) ||
        (p.nip || '').includes(search)
    );

    return (
        <AppLayout title="Pegawai Bidang" breadcrumbs={[{ label: 'Pegawai' }]}>
            <Head title="Pegawai Bidang" />

            <div className="flex items-center justify-between mb-4">
                <div>
                    <h2 className="text-sm font-medium text-gray-900">Pegawai di Bidang Anda</h2>
                    <p className="text-xs text-gray-500 mt-0.5">{pegawai.length} pegawai</p>
                </div>
            </div>

            <div className="govplan-card">
                <div className="mb-4">
                    <SearchInput value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari nama atau NIP..." />
                </div>

                {filtered.length === 0 ? (
                    <EmptyState title="Belum ada pegawai" message="Belum ada pegawai terdaftar di bidang ini." />
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {filtered.map(p => {
                            const inits  = p.nama.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
                            const pct    = p.totalKegiatan > 0 ? Math.round((p.kegiatanSelesai / p.totalKegiatan) * 100) : 0;
                            return (
                                <div key={p.id} className="border border-gray-100 rounded-xl p-4 hover:border-teal-200 hover:bg-teal-50/20 transition-all">
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex items-center gap-3 flex-1 min-w-0">
                                            <div className="w-10 h-10 rounded-full bg-teal-100 text-teal-700 font-semibold text-sm flex items-center justify-center flex-shrink-0">
                                                {inits}
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-sm font-medium text-gray-900 truncate">{p.nama}</p>
                                                <p className="text-xs text-gray-400">{p.jabatan?.nama || '—'}</p>
                                                {p.nip && <code className="text-[10px] text-gray-400">{p.nip}</code>}
                                            </div>
                                        </div>
                                        <ProgressRing value={pct} />
                                    </div>
                                    <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-gray-100">
                                        {[
                                            ['Total', p.totalKegiatan, 'text-gray-600'],
                                            ['Berjalan', p.kegiatanBerjalan, 'text-blue-600'],
                                            ['Selesai', p.kegiatanSelesai, 'text-green-600'],
                                        ].map(([label, val, cls]) => (
                                            <div key={label} className="text-center">
                                                <p className={`text-base font-semibold ${cls}`}>{val}</p>
                                                <p className="text-[10px] text-gray-400">{label}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
