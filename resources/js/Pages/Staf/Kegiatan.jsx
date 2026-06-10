import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { Badge, SearchInput, EmptyState, Pagination } from '@/Components/UI';

const STATUS_LIST = ['Belum Dimulai', 'Sedang Berjalan', 'Selesai', 'Tertunda'];

function ProgressBar({ pct }) {
    const color = pct >= 100 ? 'bg-green-500' : pct >= 60 ? 'bg-blue-500' : pct >= 30 ? 'bg-amber-400' : 'bg-gray-200';
    return (
        <div className="flex items-center gap-1.5 mt-1">
            <div className="flex-1 h-1 bg-gray-100 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
            </div>
            <span className="text-[10px] text-gray-400">{pct}%</span>
        </div>
    );
}

export default function Kegiatan({ kegiatan }) {
    const [search, setSearch]         = useState('');
    const [filterStatus, setFilterStatus] = useState('');

    const filtered = (kegiatan?.data || []).filter(k => {
        const matchSearch = k.judul.toLowerCase().includes(search.toLowerCase());
        const matchStatus = !filterStatus || k.status === filterStatus;
        return matchSearch && matchStatus;
    });

    const urgencyBadge = (sisa) => {
        const d = Math.round(sisa);
        if (d < 0)  return <span className="text-[10px] font-medium text-red-500 bg-red-50 px-1.5 py-0.5 rounded">Terlambat {Math.abs(d)}h</span>;
        if (d <= 3) return <span className="text-[10px] font-medium text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">⚠ {d} hari lagi</span>;
        return null;
    };

    return (
        <AppLayout title="Tugas Saya" breadcrumbs={[{ label: 'Tugas Saya' }]}>
            <Head title="Tugas Saya" />

            <div className="flex items-center justify-between mb-4">
                <div>
                    <h2 className="text-sm font-medium text-gray-900">Daftar Tugas</h2>
                    <p className="text-xs text-gray-500 mt-0.5">{kegiatan?.total || 0} kegiatan ditugaskan kepada Anda</p>
                </div>
            </div>

            <div className="govplan-card">
                <div className="flex flex-wrap gap-2 mb-4">
                    <div className="flex-1 min-w-48">
                        <SearchInput value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari kegiatan..." />
                    </div>
                    <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="govplan-input h-9 text-sm w-44">
                        <option value="">Semua Status</option>
                        {STATUS_LIST.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                </div>

                {filtered.length === 0 ? (
                    <EmptyState title="Tidak ada tugas" message="Belum ada tugas yang sesuai filter." />
                ) : (
                    <div className="space-y-2">
                        {filtered.map(k => (
                            <Link key={k.id} href={route('staf.kegiatan.show', k.id)}
                                className="flex items-center gap-4 p-3.5 border border-gray-100 rounded-xl hover:border-slate-300 hover:shadow-sm transition-all group">
                                {/* Status dot */}
                                <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 mt-0.5 ${
                                    k.status === 'Selesai'         ? 'bg-green-400' :
                                    k.status === 'Sedang Berjalan' ? 'bg-blue-400 animate-pulse' :
                                    k.status === 'Tertunda'        ? 'bg-orange-400' : 'bg-gray-300'
                                }`} />

                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-2">
                                        <p className="text-sm font-medium text-gray-800 truncate group-hover:text-slate-700">{k.judul}</p>
                                        <Badge variant={k.status}>{k.status}</Badge>
                                    </div>
                                    <div className="flex items-center gap-3 mt-1">
                                        <span className="text-[10px] text-gray-400">Mulai: {k.tanggal_mulai}</span>
                                        <span className="text-[10px] text-gray-300">·</span>
                                        <span className="text-[10px] text-gray-400">Tenggat: {k.tenggat_waktu}</span>
                                        {urgencyBadge(k.sisa_hari)}
                                    </div>
                                    <ProgressBar pct={k.progres_terakhir} />
                                </div>

                                <svg className="w-4 h-4 text-gray-300 group-hover:text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </Link>
                        ))}
                    </div>
                )}
                <Pagination links={kegiatan?.links} />
            </div>
        </AppLayout>
    );
}
