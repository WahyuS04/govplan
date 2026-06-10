import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { Badge } from '@/Components/UI';

function ProgressBar({ pct }) {
    const color = pct >= 100 ? 'bg-green-500' : pct >= 60 ? 'bg-blue-500' : pct >= 30 ? 'bg-amber-400' : 'bg-gray-300';
    return (
        <div className="mt-2">
            <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Progres</span><span className="font-medium">{pct}%</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${pct}%` }} />
            </div>
        </div>
    );
}

export default function KegiatanDetail({ kegiatan }) {
    const latestPct = kegiatan.progres?.[0]?.persentase ?? 0;

    return (
        <AppLayout title="Detail Kegiatan" breadcrumbs={[
            { label: 'Kegiatan', href: route('kepala-bidang.kegiatan.index') },
            { label: kegiatan.judul },
        ]}>
            <Head title={`Detail: ${kegiatan.judul}`} />

            <div className="max-w-3xl">
                <div className="govplan-card mb-4">
                    <div className="flex items-start justify-between gap-4 mb-4">
                        <div>
                            <h2 className="text-base font-semibold text-gray-900">{kegiatan.judul}</h2>
                            <p className="text-xs text-gray-500 mt-0.5">Ditugaskan ke: <span className="font-medium text-gray-700">{kegiatan.pegawai?.nama || '—'}</span></p>
                        </div>
                        <Badge variant={kegiatan.status}>{kegiatan.status}</Badge>
                    </div>

                    {kegiatan.deskripsi && <p className="text-sm text-gray-600 mb-4">{kegiatan.deskripsi}</p>}

                    <div className="grid grid-cols-2 gap-4 text-xs mb-4">
                        <div className="bg-gray-50 rounded-lg p-3">
                            <p className="text-gray-400">Tanggal Mulai</p>
                            <p className="font-medium text-gray-800 mt-0.5">{kegiatan.tanggal_mulai}</p>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-3">
                            <p className="text-gray-400">Tenggat Waktu</p>
                            <p className="font-medium text-gray-800 mt-0.5">{kegiatan.tenggat_waktu}</p>
                        </div>
                    </div>

                    <ProgressBar pct={latestPct} />
                </div>

                {/* Riwayat progres */}
                <div className="govplan-card">
                    <h3 className="text-sm font-medium text-gray-900 mb-4">Riwayat Laporan Progres</h3>
                    {kegiatan.progres?.length === 0 ? (
                        <p className="text-xs text-gray-400 text-center py-8">Belum ada laporan progres dari pegawai.</p>
                    ) : (
                        <div className="space-y-3">
                            {kegiatan.progres?.map((p, i) => (
                                <div key={p.id} className={`border rounded-lg p-3 ${i === 0 ? 'border-teal-200 bg-teal-50/30' : 'border-gray-100'}`}>
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs font-medium text-gray-700">{p.tanggal_lapor}</span>
                                        <div className="flex items-center gap-2">
                                            {i === 0 && <span className="text-[10px] bg-teal-100 text-teal-700 px-1.5 py-0.5 rounded font-medium">Terbaru</span>}
                                            <span className="text-[10px] font-bold text-blue-600">{p.persentase}%</span>
                                        </div>
                                    </div>
                                    <p className="text-xs text-gray-600">{p.catatan_laporan}</p>
                                    {p.lampiran_file && (
                                        <a href={`/storage/${p.lampiran_file}`} target="_blank" rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 mt-2 text-xs text-blue-600 hover:underline">
                                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                                            </svg>
                                            Lihat Lampiran
                                        </a>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="mt-4">
                    <Link href={route('kepala-bidang.kegiatan.index')} className="btn-secondary text-xs px-4 h-9 inline-flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Kembali
                    </Link>
                </div>
            </div>
        </AppLayout>
    );
}
