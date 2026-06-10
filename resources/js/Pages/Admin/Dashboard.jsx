import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { StatCard, Badge } from '@/Components/UI';

function MiniBar({ value, max, color = 'bg-navy' }) {
    const pct = max > 0 ? Math.round((value / max) * 100) : 0;
    return (
        <div className="flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
            </div>
            <span className="text-xs text-gray-500 w-6 text-right">{value}</span>
        </div>
    );
}

export default function Dashboard({
    stats = {},
    distribusibidang = [],
    kegiatanTerbaru = [],
    aktivitasSistem = [],
    pegawaiTerbaru = [],
}) {
    const {
        totalPegawai = 0,
        totalbidang = 0,
        kegiatanAktif = 0,
        kegiatanSelesai = 0,
        pegawaiAktif = 0,
        jabatanTerdaftar = 0,
    } = stats;

    const maxDept = Math.max(...distribusibidang.map(d => d.jumlah_pegawai), 1);

    return (
        <AdminLayout title="Dashboard Admin" breadcrumbs={[]}>
            <Head title="Dashboard Admin" />

            <div className="mb-5">
                <h2 className="text-base font-medium text-gray-900">Ringkasan Sistem</h2>
                <p className="text-xs text-gray-500 mt-0.5">Data keseluruhan instansi per hari ini</p>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
                <StatCard label="Total Pegawai" value={totalPegawai}
                    icon="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0"
                    iconBg="bg-blue-50" iconColor="text-blue-600" />
                <StatCard label="Total Bidang" value={totalbidang}
                    icon="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    iconBg="bg-teal-50" iconColor="text-teal-600" />
                <StatCard label="Kegiatan Aktif" value={kegiatanAktif}
                    icon="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    iconBg="bg-amber-50" iconColor="text-amber-600" />
                <StatCard label="Kegiatan Selesai" value={kegiatanSelesai}
                    icon="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0"
                    iconBg="bg-green-50" iconColor="text-green-600" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

                {/* Kegiatan terbaru */}
                <div className="lg:col-span-2 govplan-card">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-medium text-gray-900">Kegiatan Terbaru</h3>
                    </div>
                    {kegiatanTerbaru.length === 0 ? (
                        <p className="text-xs text-gray-400 text-center py-6">Belum ada kegiatan</p>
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
                                    {kegiatanTerbaru.map((k) => (
                                        <tr key={k.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                                            <td className="py-2.5 pr-4 font-medium text-gray-800 max-w-[180px] truncate">{k.judul}</td>
                                            <td className="py-2.5 pr-4 text-gray-600">{k.pegawai?.nama}</td>
                                            <td className="py-2.5 pr-4 text-gray-500">{k.tenggat_waktu}</td>
                                            <td className="py-2.5">
                                                <Badge variant={k.status}>{k.status}</Badge>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {/* Distribusi bidang */}
                <div className="govplan-card">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-medium text-gray-900">Distribusi Bidang</h3>
                        <Link href={route('admin.bidang.index')} className="text-xs text-blue-600 hover:underline">Lihat</Link>
                    </div>
                    <div className="space-y-3">
                        {distribusibidang.length === 0
                            ? <p className="text-xs text-gray-400 text-center py-4">Belum ada bidang</p>
                            : distribusibidang.map((d) => (
                                <div key={d.id}>
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="text-xs font-medium text-gray-700 truncate max-w-[140px]">{d.nama}</span>
                                        <span className="text-[10px] text-gray-400">{d.jumlah_pegawai} orang</span>
                                    </div>
                                    <MiniBar value={d.jumlah_pegawai} max={maxDept} />
                                </div>
                            ))
                        }
                    </div>
                </div>

                {/* Pegawai terbaru */}
                <div className="govplan-card">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-medium text-gray-900">Pegawai Terbaru</h3>
                        <Link href={route('admin.pegawai.index')} className="text-xs text-blue-600 hover:underline">Lihat semua</Link>
                    </div>
                    <div className="space-y-2.5">
                        {pegawaiTerbaru.length === 0
                            ? <p className="text-xs text-gray-400 text-center py-4">Belum ada data</p>
                            : pegawaiTerbaru.map((p) => {
                                const inits = p.nama.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
                                const colors = ['bg-blue-100 text-blue-700', 'bg-teal-100 text-teal-700', 'bg-amber-100 text-amber-700', 'bg-purple-100 text-purple-700'];
                                const color = colors[p.id % 4];
                                return (
                                    <div key={p.id} className="flex items-center gap-2.5">
                                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-medium flex-shrink-0 ${color}`}>
                                            {inits}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-xs font-medium text-gray-800 truncate">{p.nama}</p>
                                            <p className="text-[10px] text-gray-400 truncate">{p.jabatan?.nama} · {p.bidang?.nama}</p>
                                        </div>
                                        {p.jabatan && <Badge variant={p.jabatan.level_akses}>{p.jabatan.level_akses}</Badge>}
                                    </div>
                                );
                            })
                        }
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="lg:col-span-2 govplan-card">
                    <h3 className="text-sm font-medium text-gray-900 mb-3">Aksi Cepat</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {[
                            { label: 'Tambah Pegawai', href: 'admin.pegawai.index',    d: 'M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z' },
                            { label: 'Tambah Bidang',  href: 'admin.bidang.index', d: 'M12 9v3m0 0v3m0-3h3m-3 0h-3m9 3a9 9 0 11-18 0 9 9 0 0118 0z' },
                            { label: 'Tambah Jabatan', href: 'admin.jabatan.index',    d: 'M12 9v3m0 0v3m0-3h3m-3 0h-3m9 3a9 9 0 11-18 0 9 9 0 0118 0z' },
                            { label: 'Profil Saya',    href: 'profil',                 d: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
                        ].map(({ label, href, d }) => (
                            <Link key={href} href={route(href)}
                                className="flex items-center gap-2 p-2.5 border border-gray-100 rounded-lg hover:border-navy/30 hover:bg-navy/[0.02] transition text-xs text-gray-600 hover:text-navy">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={d} />
                                </svg>
                                {label}
                            </Link>
                        ))}
                    </div>
                    <div className="mt-3 pt-3 border-t border-gray-100 grid grid-cols-2 gap-2 text-center">
                        <div>
                            <p className="text-lg font-semibold text-navy">{totalPegawai}</p>
                            <p className="text-[10px] text-gray-400">Total Pegawai</p>
                        </div>
                        <div>
                            <p className="text-lg font-semibold text-navy">{jabatanTerdaftar}</p>
                            <p className="text-[10px] text-gray-400">Jabatan Terdaftar</p>
                        </div>
                    </div>
                </div>

            </div>
        </AdminLayout>
    );
}
