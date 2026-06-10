import React, { useState, useEffect } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { Badge, FormField, Textarea, Alert } from '@/Components/UI';

function ProgressRing({ pct }) {
    const r = 32, c = 2 * Math.PI * r;
    const dash = (pct / 100) * c;
    const color = pct >= 100 ? '#22c55e' : pct >= 60 ? '#3b82f6' : pct >= 30 ? '#f59e0b' : '#d1d5db';
    return (
        <svg width="80" height="80" viewBox="0 0 80 80">
            <circle cx="40" cy="40" r={r} fill="none" stroke="#f3f4f6" strokeWidth="7" />
            <circle cx="40" cy="40" r={r} fill="none" stroke={color} strokeWidth="7"
                strokeDasharray={`${dash} ${c}`} strokeLinecap="round" transform="rotate(-90 40 40)"
                style={{ transition: 'stroke-dasharray 0.5s ease' }} />
            <text x="40" y="37" textAnchor="middle" fontSize="16" fontWeight="700" fill={color}>{pct}</text>
            <text x="40" y="50" textAnchor="middle" fontSize="9" fill="#9ca3af">persen</text>
        </svg>
    );
}

export default function KegiatanDetail({ kegiatan, flash = {} }) {
    const [alert, setAlert] = useState(flash.success ? { type: 'success', message: flash.success } : null);
    const [showForm, setShowForm] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        catatan_laporan: '',
        persentase:      kegiatan.progres_terakhir || 0,
        lampiran_file:   null,
    });

    useEffect(() => {
        if (alert) { const t = setTimeout(() => setAlert(null), 4000); return () => clearTimeout(t); }
    }, [alert]);

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('staf.kegiatan.progres', kegiatan.id), {
            forceFormData: true,
            onSuccess: () => {
                reset();
                setShowForm(false);
                setAlert({ type: 'success', message: 'Laporan progres berhasil disimpan!' });
            },
        });
    };

    const sisaHari = kegiatan.sisa_hari;
    const urgencyColor = sisaHari < 0 ? 'text-red-500' : sisaHari <= 3 ? 'text-amber-600' : 'text-gray-500';
    const urgencyLabel = sisaHari < 0
        ? `Terlambat ${Math.abs(Math.round(sisaHari))} hari`
        : sisaHari <= 3
        ? `${Math.round(sisaHari)} hari lagi`
        : `${Math.round(sisaHari)} hari lagi`;

    const canReport = kegiatan.status !== 'Selesai';

    return (
        <AppLayout title="Detail Tugas" breadcrumbs={[
            { label: 'Tugas Saya', href: route('staf.kegiatan.index') },
            { label: kegiatan.judul },
        ]}>
            <Head title={kegiatan.judul} />

            {alert && (
                <Alert type={alert.type} message={alert.message} onDismiss={() => setAlert(null)} />
            )}

            <div className="max-w-2xl">
                {/* Header card */}
                <div className="govplan-card mb-4">
                    <div className="flex items-start gap-4">
                        <ProgressRing pct={kegiatan.progres_terakhir} />
                        <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                                <h2 className="text-base font-semibold text-gray-900 leading-snug">{kegiatan.judul}</h2>
                                <Badge variant={kegiatan.status}>{kegiatan.status}</Badge>
                            </div>
                            {kegiatan.deskripsi && (
                                <p className="text-xs text-gray-500 mt-1 leading-relaxed">{kegiatan.deskripsi}</p>
                            )}
                            <div className="grid grid-cols-2 gap-x-4 mt-3 text-xs">
                                <div>
                                    <span className="text-gray-400">Tanggal Mulai</span>
                                    <p className="font-medium text-gray-700">{kegiatan.tanggal_mulai}</p>
                                </div>
                                <div>
                                    <span className="text-gray-400">Tenggat Waktu</span>
                                    <p className={`font-medium ${urgencyColor}`}>{kegiatan.tenggat_waktu}</p>
                                    <p className={`text-[10px] ${urgencyColor}`}>{urgencyLabel}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Form lapor progres */}
                {canReport && (
                    <div className="govplan-card mb-4">
                        <div className="flex items-center justify-between mb-3">
                            <h3 className="text-sm font-medium text-gray-900">Lapor Progres</h3>
                            {!showForm && (
                                <button onClick={() => setShowForm(true)} className="btn-primary text-xs px-4 h-8 flex items-center gap-1.5">
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                    </svg>
                                    Tambah Laporan
                                </button>
                            )}
                        </div>

                        {showForm && (
                            <form onSubmit={handleSubmit} encType="multipart/form-data">
                                <FormField label="Catatan Laporan" required error={errors.catatan_laporan}>
                                    <Textarea
                                        value={data.catatan_laporan}
                                        onChange={e => setData('catatan_laporan', e.target.value)}
                                        placeholder="Jelaskan progres yang telah dicapai, kendala yang dihadapi, dan rencana selanjutnya..."
                                        rows={4}
                                        error={errors.catatan_laporan}
                                        autoFocus
                                    />
                                </FormField>

                                <FormField label="Persentase Penyelesaian" required error={errors.persentase}>
                                    <div className="flex items-center gap-4 mt-1">
                                        <input
                                            type="range" min="0" max="100" step="5"
                                            value={data.persentase}
                                            onChange={e => setData('persentase', parseInt(e.target.value))}
                                            className="flex-1 accent-slate-700"
                                        />
                                        <div className="w-12 h-9 border border-gray-200 rounded-lg flex items-center justify-center text-sm font-semibold text-gray-800 bg-gray-50">
                                            {data.persentase}%
                                        </div>
                                    </div>
                                    <div className="flex justify-between text-[10px] text-gray-400 mt-1 px-0.5">
                                        {[0,25,50,75,100].map(v => <span key={v}>{v}%</span>)}
                                    </div>
                                </FormField>

                                <FormField label="Lampiran (opsional)" error={errors.lampiran_file} hint="PDF, Word, atau gambar — maks 5MB">
                                    <input
                                        type="file"
                                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                                        onChange={e => setData('lampiran_file', e.target.files[0])}
                                        className="govplan-input text-sm py-1.5 file:mr-3 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-medium file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
                                    />
                                </FormField>

                                {data.persentase >= 100 && (
                                    <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-xs text-green-700 mb-3">
                                        ✓ Dengan persentase 100%, status kegiatan akan otomatis berubah menjadi <strong>Selesai</strong>.
                                    </div>
                                )}

                                <div className="flex gap-2 justify-end border-t border-gray-100 pt-3">
                                    <button type="button" onClick={() => { setShowForm(false); reset(); }} className="btn-secondary text-xs px-4 h-9">Batal</button>
                                    <button type="submit" disabled={processing} className="btn-primary text-xs px-5 h-9">
                                        {processing ? 'Menyimpan...' : 'Kirim Laporan'}
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                )}

                {/* Riwayat progres */}
                <div className="govplan-card">
                    <h3 className="text-sm font-medium text-gray-900 mb-4">
                        Riwayat Laporan
                        {kegiatan.progres?.length > 0 && (
                            <span className="ml-2 text-[10px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded font-normal">{kegiatan.progres.length} laporan</span>
                        )}
                    </h3>

                    {kegiatan.progres?.length === 0 ? (
                        <div className="text-center py-8">
                            <svg className="w-8 h-8 text-gray-200 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                            </svg>
                            <p className="text-xs text-gray-400">Belum ada laporan progres</p>
                            {canReport && (
                                <button onClick={() => setShowForm(true)} className="mt-2 text-xs text-slate-600 hover:underline font-medium">
                                    Tambah laporan pertama →
                                </button>
                            )}
                        </div>
                    ) : (
                        <div className="relative">
                            {/* Timeline line */}
                            <div className="absolute left-[15px] top-2 bottom-2 w-px bg-gray-100" />

                            <div className="space-y-4">
                                {kegiatan.progres.map((p, i) => (
                                    <div key={p.id} className="flex gap-3 relative">
                                        {/* Dot */}
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 z-10 ${
                                            i === 0 ? 'bg-slate-700 text-white' : 'bg-gray-100 text-gray-500'
                                        }`}>
                                            {p.persentase}%
                                        </div>

                                        <div className={`flex-1 border rounded-xl p-3 ${i === 0 ? 'border-slate-200 bg-slate-50/50' : 'border-gray-100'}`}>
                                            <div className="flex items-center justify-between mb-1.5">
                                                <span className="text-[10px] text-gray-400">{p.tanggal_lapor}</span>
                                                {i === 0 && <span className="text-[10px] bg-slate-700 text-white px-1.5 py-0.5 rounded font-medium">Terbaru</span>}
                                            </div>
                                            <p className="text-xs text-gray-700 leading-relaxed">{p.catatan_laporan}</p>
                                            {p.lampiran_file && (
                                                <a href={`/storage/${p.lampiran_file}`} target="_blank" rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1 mt-2 text-xs text-blue-600 hover:underline">
                                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                                                    </svg>
                                                    Lihat Lampiran
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className="mt-4">
                    <Link href={route('staf.kegiatan.index')} className="btn-secondary text-xs px-4 h-9 inline-flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Kembali ke Daftar Tugas
                    </Link>
                </div>
            </div>
        </AppLayout>
    );
}
