import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { Badge, EmptyState } from '@/Components/UI';

function DonutSegment({ pct, color, offset }) {
    const r = 40, c = 2 * Math.PI * r;
    return (
        <circle cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth="14"
            strokeDasharray={`${(pct / 100) * c} ${c}`} strokeDashoffset={-offset}
            transform="rotate(-90 50 50)" />
    );
}

export default function Laporan({ rekapStatus = [], rekapBidang = [], kegiatanTertunda = [] }) {
    const total = rekapStatus.reduce((s, r) => s + r.jumlah, 0);

    const STATUS_COLORS = {
        'Belum Dimulai':  '#9ca3af',
        'Sedang Berjalan':'#3b82f6',
        'Selesai':        '#22c55e',
        'Tertunda':       '#f97316',
    };

    // Hitung offset untuk donut
    let offset = 0;
    const segments = rekapStatus.map(r => {
        const pct = total > 0 ? (r.jumlah / total) * 100 : 0;
        const r2 = 40, c = 2 * Math.PI * r2;
        const seg = { ...r, pct, offset: -(offset / 100) * c, color: STATUS_COLORS[r.status] || '#9ca3af' };
        offset += pct;
        return seg;
    });

    return (
        <AppLayout title="Laporan Kegiatan" breadcrumbs={[{ label: 'Laporan' }]}>
            <Head title="Laporan Kegiatan" />

            <div className="mb-5">
                <h2 className="text-base font-medium text-gray-900">Laporan Kegiatan Instansi</h2>
                <p className="text-xs text-gray-500 mt-0.5">Rekap status kegiatan seluruh bidang</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
                {/* Donut chart */}
                <div className="govplan-card flex flex-col items-center">
                    <h3 className="text-sm font-medium text-gray-900 mb-4 self-start">Distribusi Status</h3>
                    <svg viewBox="0 0 100 100" className="w-36 h-36">
                        {total === 0
                            ? <circle cx="50" cy="50" r="40" fill="none" stroke="#f3f4f6" strokeWidth="14" />
                            : segments.map((s, i) => (
                                <circle key={i} cx="50" cy="50" r="40" fill="none" stroke={s.color} strokeWidth="14"
                                    strokeDasharray={`${(s.pct / 100) * 2 * Math.PI * 40} ${2 * Math.PI * 40}`}
                                    strokeDashoffset={s.offset}
                                    transform="rotate(-90 50 50)" />
                            ))
                        }
                        <text x="50" y="46" textAnchor="middle" fontSize="14" fontWeight="700" fill="#111827">{total}</text>
                        <text x="50" y="58" textAnchor="middle" fontSize="7" fill="#9ca3af">Total</text>
                    </svg>
                    <div className="space-y-2 w-full mt-3">
                        {rekapStatus.map(r => (
                            <div key={r.status} className="flex items-center justify-between text-xs">
                                <div className="flex items-center gap-2">
                                    <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: STATUS_COLORS[r.status] || '#9ca3af' }} />
                                    <span className="text-gray-600">{r.status}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="font-semibold text-gray-900">{r.jumlah}</span>
                                    <span className="text-gray-400">({total > 0 ? Math.round((r.jumlah / total) * 100) : 0}%)</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Rekap per bidang */}
                <div className="lg:col-span-2 govplan-card">
                    <h3 className="text-sm font-medium text-gray-900 mb-4">Rekap Per Bidang</h3>
                    {rekapBidang.length === 0 ? (
                        <EmptyState title="Belum ada data" message="Belum ada bidang terdaftar." />
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-xs">
                                <thead>
                                    <tr className="border-b border-gray-100">
                                        <th className="text-left text-gray-500 font-medium py-2 pr-4">Bidang</th>
                                        <th className="text-center text-gray-500 font-medium py-2 pr-4">Total</th>
                                        <th className="text-center text-gray-500 font-medium py-2 pr-4">Berjalan</th>
                                        <th className="text-center text-gray-500 font-medium py-2 pr-4">Selesai</th>
                                        <th className="text-center text-gray-500 font-medium py-2 pr-4">Tertunda</th>
                                        <th className="text-left text-gray-500 font-medium py-2">Progres</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {rekapBidang.map(b => {
                                        const pct = b.total > 0 ? Math.round((b.selesai / b.total) * 100) : 0;
                                        return (
                                            <tr key={b.nama} className="border-b border-gray-50 hover:bg-gray-50/50">
                                                <td className="py-3 pr-4 font-medium text-gray-800">{b.nama}</td>
                                                <td className="py-3 pr-4 text-center text-gray-600">{b.total}</td>
                                                <td className="py-3 pr-4 text-center text-blue-600 font-medium">{b.berjalan}</td>
                                                <td className="py-3 pr-4 text-center text-green-600 font-medium">{b.selesai}</td>
                                                <td className="py-3 pr-4 text-center text-orange-500 font-medium">{b.tertunda}</td>
                                                <td className="py-3">
                                                    <div className="flex items-center gap-2">
                                                        <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                                            <div className="h-full bg-purple-500 rounded-full" style={{ width: `${pct}%` }} />
                                                        </div>
                                                        <span className="text-[10px] text-gray-400 w-8">{pct}%</span>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            {/* Kegiatan tertunda */}
            {kegiatanTertunda.length > 0 && (
                <div className="govplan-card">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
                        <h3 className="text-sm font-medium text-gray-900">Kegiatan Tertunda ({kegiatanTertunda.length})</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-xs">
                            <thead>
                                <tr className="border-b border-gray-100">
                                    <th className="text-left text-gray-500 font-medium py-2 pr-4">Kegiatan</th>
                                    <th className="text-left text-gray-500 font-medium py-2 pr-4">Pegawai</th>
                                    <th className="text-left text-gray-500 font-medium py-2 pr-4">Bidang</th>
                                    <th className="text-left text-gray-500 font-medium py-2 pr-4">Tenggat</th>
                                    <th className="text-left text-gray-500 font-medium py-2">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {kegiatanTertunda.map(k => (
                                    <tr key={k.id} className="border-b border-gray-50 hover:bg-orange-50/30">
                                        <td className="py-2.5 pr-4 font-medium text-gray-800 max-w-[180px] truncate">{k.judul}</td>
                                        <td className="py-2.5 pr-4 text-gray-600">{k.pegawai?.nama || '—'}</td>
                                        <td className="py-2.5 pr-4 text-gray-500">{k.bidang?.nama || '—'}</td>
                                        <td className="py-2.5 pr-4 text-orange-600 font-medium">{k.tenggat_waktu}</td>
                                        <td className="py-2.5">
                                            <Link href={route('kepala-badan.kegiatan.show', k.id)}
                                                className="text-[10px] text-purple-600 hover:underline">Detail</Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
