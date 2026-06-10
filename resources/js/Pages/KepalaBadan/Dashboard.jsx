import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { StatCard, Badge, EmptyState } from '@/Components/UI';

export default function Dashboard({ stats = {}, rekapBidang = [], kegiatanTerbaru = [] }) {
    const { totalPegawai=0, totalBidang=0, kegiatanBerjalan=0, kegiatanSelesai=0, kegiatanTertunda=0, kegiatanBelum=0 } = stats;
    const totalKegiatan = kegiatanBerjalan + kegiatanSelesai + kegiatanTertunda + kegiatanBelum;

    return (
        <AppLayout title="Dashboard Kepala Badan">
            <Head title="Dashboard Kepala Badan" />

            <div className="mb-5">
                <h2 className="text-base font-medium text-gray-900">Ringkasan Instansi</h2>
                <p className="text-xs text-gray-500 mt-0.5">Monitoring seluruh kegiatan dan pegawai</p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-5">
                <StatCard label="Total Pegawai" value={totalPegawai}
                    icon="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0"
                    iconBg="bg-purple-50" iconColor="text-purple-600" />
                <StatCard label="Total Bidang" value={totalBidang}
                    icon="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    iconBg="bg-indigo-50" iconColor="text-indigo-600" />
                <StatCard label="Kegiatan Berjalan" value={kegiatanBerjalan}
                    icon="M13 10V3L4 14h7v7l9-11h-7z"
                    iconBg="bg-blue-50" iconColor="text-blue-600" />
                <StatCard label="Kegiatan Selesai" value={kegiatanSelesai}
                    icon="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0"
                    iconBg="bg-green-50" iconColor="text-green-600" />
                <StatCard label="Belum Dimulai" value={kegiatanBelum}
                    icon="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0"
                    iconBg="bg-gray-50" iconColor="text-gray-500" />
                <StatCard label="Tertunda" value={kegiatanTertunda}
                    icon="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    iconBg="bg-orange-50" iconColor="text-orange-500" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

                {/* Rekap per bidang */}
                <div className="govplan-card">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-medium text-gray-900">Rekap Per Bidang</h3>
                        <Link href={route('kepala-badan.laporan.index')} className="text-xs text-purple-600 hover:underline">Laporan</Link>
                    </div>
                    {rekapBidang.length === 0 ? (
                        <p className="text-xs text-gray-400 text-center py-6">Belum ada bidang</p>
                    ) : (
                        <div className="space-y-3">
                            {rekapBidang.map(b => {
                                const total = b.kegiatanBerjalan + b.kegiatanSelesai;
                                const pct   = total > 0 ? Math.round((b.kegiatanSelesai / total) * 100) : 0;
                                return (
                                    <div key={b.id} className="border border-gray-100 rounded-lg p-3">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-xs font-medium text-gray-800 truncate max-w-[140px]">{b.nama}</span>
                                            <span className="text-[10px] text-gray-400">{b.jumlah_pegawai} pegawai</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                                <div className="h-full bg-purple-500 rounded-full" style={{ width: `${pct}%` }} />
                                            </div>
                                            <span className="text-[10px] text-gray-500">{pct}%</span>
                                        </div>
                                        <div className="flex gap-2 mt-1.5">
                                            <span className="text-[10px] text-blue-600">{b.kegiatanBerjalan} berjalan</span>
                                            <span className="text-[10px] text-gray-300">·</span>
                                            <span className="text-[10px] text-green-600">{b.kegiatanSelesai} selesai</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Kegiatan terbaru */}
                <div className="lg:col-span-2 govplan-card">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-medium text-gray-900">Kegiatan Terbaru</h3>
                        <Link href={route('kepala-badan.kegiatan.index')} className="text-xs text-purple-600 hover:underline">Lihat semua</Link>
                    </div>
                    {kegiatanTerbaru.length === 0 ? (
                        <EmptyState title="Belum ada kegiatan" message="Belum ada kegiatan yang terdaftar." />
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-xs">
                                <thead>
                                    <tr className="border-b border-gray-100">
                                        <th className="text-left text-gray-500 font-medium pb-2 pr-4">Kegiatan</th>
                                        <th className="text-left text-gray-500 font-medium pb-2 pr-4">Pegawai</th>
                                        <th className="text-left text-gray-500 font-medium pb-2 pr-4">Bidang</th>
                                        <th className="text-left text-gray-500 font-medium pb-2 pr-4">Tenggat</th>
                                        <th className="text-left text-gray-500 font-medium pb-2">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {kegiatanTerbaru.map(k => (
                                        <tr key={k.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                                            <td className="py-2.5 pr-4 font-medium text-gray-800 max-w-[150px] truncate">
                                                <Link href={route('kepala-badan.kegiatan.show', k.id)} className="hover:text-purple-600">{k.judul}</Link>
                                            </td>
                                            <td className="py-2.5 pr-4 text-gray-600">{k.pegawai?.nama || '—'}</td>
                                            <td className="py-2.5 pr-4 text-gray-500">{k.bidang?.nama || '—'}</td>
                                            <td className="py-2.5 pr-4 text-gray-500">{k.tenggat_waktu}</td>
                                            <td className="py-2.5"><Badge variant={k.status}>{k.status}</Badge></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {/* Distribusi status */}
                <div className="govplan-card lg:col-span-3">
                    <h3 className="text-sm font-medium text-gray-900 mb-3">Distribusi Status Kegiatan</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {[
                            { label: 'Belum Dimulai', val: kegiatanBelum,   color: 'bg-gray-100 text-gray-700' },
                            { label: 'Berjalan',      val: kegiatanBerjalan, color: 'bg-blue-50 text-blue-700' },
                            { label: 'Selesai',       val: kegiatanSelesai,  color: 'bg-green-50 text-green-700' },
                            { label: 'Tertunda',      val: kegiatanTertunda, color: 'bg-orange-50 text-orange-700' },
                        ].map(({ label, val, color }) => (
                            <div key={label} className={`rounded-xl p-4 text-center ${color}`}>
                                <p className="text-2xl font-bold">{val}</p>
                                <p className="text-xs mt-0.5 opacity-80">{label}</p>
                                {totalKegiatan > 0 && (
                                    <p className="text-[10px] mt-1 opacity-60">{Math.round((val / totalKegiatan) * 100)}% dari total</p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
