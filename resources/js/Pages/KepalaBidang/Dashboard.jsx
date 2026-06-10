import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { StatCard, Badge, EmptyState } from '@/Components/UI';

function ProgressBar({ pct }) {
    const color = pct >= 80 ? 'bg-green-500' : pct >= 50 ? 'bg-blue-500' : 'bg-amber-400';
    return (
        <div className="flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${pct}%` }} />
            </div>
            <span className="text-[10px] text-gray-500 w-8 text-right">{pct}%</span>
        </div>
    );
}

export default function Dashboard({ stats = {}, kegiatanTerbaru = [], pegawaiList = [] }) {
    const { totalPegawai = 0, kegiatanBerjalan = 0, kegiatanSelesai = 0, kegiatanTertunda = 0 } = stats;

    return (
        <AppLayout title="Dashboard Kepala Bidang">
            <Head title="Dashboard Kepala Bidang" />

            <div className="mb-5">
                <h2 className="text-base font-medium text-gray-900">Ringkasan Bidang</h2>
                <p className="text-xs text-gray-500 mt-0.5">Data kegiatan dan pegawai di bidang Anda</p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
                <StatCard label="Total Pegawai" value={totalPegawai}
                    icon="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0"
                    iconBg="bg-blue-50" iconColor="text-blue-600" />
                <StatCard label="Sedang Berjalan" value={kegiatanBerjalan}
                    icon="M13 10V3L4 14h7v7l9-11h-7z"
                    iconBg="bg-amber-50" iconColor="text-amber-600" />
                <StatCard label="Kegiatan Selesai" value={kegiatanSelesai}
                    icon="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0"
                    iconBg="bg-green-50" iconColor="text-green-600" />
                <StatCard label="Tertunda" value={kegiatanTertunda}
                    icon="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0"
                    iconBg="bg-red-50" iconColor="text-red-500" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

                {/* Kegiatan terbaru */}
                <div className="lg:col-span-2 govplan-card">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-medium text-gray-900">Kegiatan Terbaru</h3>
                        <Link href={route('kepala-bidang.kegiatan.index')} className="text-xs text-blue-600 hover:underline">Lihat semua</Link>
                    </div>
                    {kegiatanTerbaru.length === 0 ? (
                        <EmptyState title="Belum ada kegiatan" message="Buat kegiatan baru untuk staf bidang Anda." />
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-xs">
                                <thead>
                                    <tr className="border-b border-gray-100">
                                        <th className="text-left text-gray-500 font-medium pb-2 pr-4">Kegiatan</th>
                                        <th className="text-left text-gray-500 font-medium pb-2 pr-4">Pegawai</th>
                                        <th className="text-left text-gray-500 font-medium pb-2 pr-4">Tenggat</th>
                                        <th className="text-left text-gray-500 font-medium pb-2">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {kegiatanTerbaru.map(k => (
                                        <tr key={k.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                                            <td className="py-2.5 pr-4 font-medium text-gray-800 max-w-[160px] truncate">
                                                <Link href={route('kepala-bidang.kegiatan.show', k.id)} className="hover:text-blue-600">{k.judul}</Link>
                                            </td>
                                            <td className="py-2.5 pr-4 text-gray-600">{k.pegawai?.nama || '—'}</td>
                                            <td className="py-2.5 pr-4 text-gray-500">{k.tenggat_waktu}</td>
                                            <td className="py-2.5"><Badge variant={k.status}>{k.status}</Badge></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {/* Kinerja pegawai */}
                <div className="govplan-card">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-medium text-gray-900">Kinerja Pegawai</h3>
                        <Link href={route('kepala-bidang.pegawai.index')} className="text-xs text-blue-600 hover:underline">Detail</Link>
                    </div>
                    {pegawaiList.length === 0 ? (
                        <p className="text-xs text-gray-400 text-center py-6">Belum ada data</p>
                    ) : (
                        <div className="space-y-3">
                            {pegawaiList.map(p => {
                                const pct = p.totalKegiatan > 0 ? Math.round((p.kegiatanSelesai / p.totalKegiatan) * 100) : 0;
                                const inits = p.nama.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
                                return (
                                    <div key={p.id}>
                                        <div className="flex items-center gap-2 mb-1">
                                            <div className="w-6 h-6 rounded-full bg-teal-100 text-teal-700 text-[10px] font-medium flex items-center justify-center flex-shrink-0">{inits}</div>
                                            <span className="text-xs font-medium text-gray-700 flex-1 truncate">{p.nama}</span>
                                            <span className="text-[10px] text-gray-400">{p.kegiatanSelesai}/{p.totalKegiatan}</span>
                                        </div>
                                        <ProgressBar pct={pct} />
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Aksi cepat */}
                <div className="govplan-card lg:col-span-3">
                    <h3 className="text-sm font-medium text-gray-900 mb-3">Aksi Cepat</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {[
                            { label: 'Buat Kegiatan', href: 'kepala-bidang.kegiatan.index', d: 'M12 9v3m0 0v3m0-3h3m-3 0h-3m9 3a9 9 0 11-18 0 9 9 0 0118 0z' },
                            { label: 'Daftar Pegawai', href: 'kepala-bidang.pegawai.index', d: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0' },
                            { label: 'Profil Saya', href: 'profil', d: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
                        ].map(({ label, href, d }) => (
                            <Link key={href} href={route(href)}
                                className="flex items-center gap-2 p-2.5 border border-gray-100 rounded-lg hover:border-teal-200 hover:bg-teal-50/30 transition text-xs text-gray-600 hover:text-teal-700">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={d} />
                                </svg>
                                {label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
