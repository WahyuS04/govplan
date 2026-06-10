import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { StatCard, Badge, EmptyState } from '@/Components/UI';

export default function Dashboard({ stats = {}, tugasTerbaru = [] }) {
    const { totalTugas=0, sedangBerjalan=0, selesai=0, tertunda=0 } = stats;

    const sisBadge = (sisa) => {
        if (sisa < 0)  return <span className="text-[10px] text-red-500 font-medium">Terlambat {Math.abs(Math.round(sisa))} hari</span>;
        if (sisa <= 3) return <span className="text-[10px] text-amber-600 font-medium">{Math.round(sisa)} hari lagi</span>;
        return null;
    };

    return (
        <AppLayout title="Dashboard Staf">
            <Head title="Dashboard Staf" />

            <div className="mb-5">
                <h2 className="text-base font-medium text-gray-900">Tugas Saya</h2>
                <p className="text-xs text-gray-500 mt-0.5">Ringkasan kegiatan yang ditugaskan kepada Anda</p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
                <StatCard label="Total Tugas" value={totalTugas}
                    icon="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    iconBg="bg-slate-50" iconColor="text-slate-600" />
                <StatCard label="Sedang Berjalan" value={sedangBerjalan}
                    icon="M13 10V3L4 14h7v7l9-11h-7z"
                    iconBg="bg-blue-50" iconColor="text-blue-600" />
                <StatCard label="Selesai" value={selesai}
                    icon="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0"
                    iconBg="bg-green-50" iconColor="text-green-600" />
                <StatCard label="Tertunda" value={tertunda}
                    icon="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0"
                    iconBg="bg-orange-50" iconColor="text-orange-500" />
            </div>

            <div className="govplan-card">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-gray-900">Tugas Terbaru</h3>
                    <Link href={route('staf.kegiatan.index')} className="text-xs text-blue-600 hover:underline">Lihat semua</Link>
                </div>

                {tugasTerbaru.length === 0 ? (
                    <EmptyState title="Belum ada tugas" message="Anda belum mendapat tugas dari atasan." />
                ) : (
                    <div className="space-y-2">
                        {tugasTerbaru.map(k => (
                            <Link key={k.id} href={route('staf.kegiatan.show', k.id)}
                                className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg hover:border-slate-300 hover:bg-gray-50/50 transition-all group">
                                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                                    k.status === 'Selesai' ? 'bg-green-400' :
                                    k.status === 'Sedang Berjalan' ? 'bg-blue-400' :
                                    k.status === 'Tertunda' ? 'bg-orange-400' : 'bg-gray-300'
                                }`} />
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs font-medium text-gray-800 truncate group-hover:text-slate-700">{k.judul}</p>
                                    <div className="flex items-center gap-2 mt-0.5">
                                        <span className="text-[10px] text-gray-400">Tenggat: {k.tenggat_waktu}</span>
                                        {sisBadge(k.sisa_hari)}
                                    </div>
                                </div>
                                <Badge variant={k.status}>{k.status}</Badge>
                                <svg className="w-3.5 h-3.5 text-gray-300 group-hover:text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
