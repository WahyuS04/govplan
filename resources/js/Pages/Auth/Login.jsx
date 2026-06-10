import React, { useState } from 'react';
import { Head, useForm, Link } from '@inertiajs/react';

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/login', {
            onFinish: () => reset('password'),
        });
    };

    const fillDemo = (role) => {
        const demos = {
            admin:   { email: 'admin@instansi.go.id',  password: 'admin123' },
            kepala_bidang: { email: 'kabid@instansi.go.id',  password: 'kabid123' },
            kepala_badan: { email: 'kabadan@instansi.go.id',  password: 'kabadan123' },
            staf:    { email: 'staf@instansi.go.id',   password: 'staf123' },
        };
        setData({ ...data, ...demos[role] });
    };

    return (
        <>
            <Head title="Login" />

            <div className="min-h-screen flex">
                {/* ── Left Panel ── */}
                <div className="hidden lg:flex lg:w-5/12 bg-navy flex-col justify-between p-10 relative overflow-hidden">
                    {/* Decorative circles */}
                    <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full border-[40px] border-white/[0.04]" />
                    <div className="absolute -bottom-16 -left-16 w-52 h-52 rounded-full border-[30px] border-white/[0.04]" />

                    {/* Brand */}
                    <div className="relative z-10">
                        <div className="w-12 h-12 bg-gold rounded-xl flex items-center justify-center mb-5">
                            <svg className="w-6 h-6 text-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                    d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 10v11M12 10v11M16 10v11" />
                            </svg>
                        </div>
                        <h1 className="font-display text-3xl text-white leading-tight">
                            Gov<span className="text-gold">Plan</span>
                        </h1>
                        <p className="text-white/40 text-xs tracking-widest uppercase mt-1">
                            Sistem Manajemen Kegiatan
                        </p>
                    </div>

                    {/* Feature list */}
                    <div className="relative z-10">
                        <ul className="space-y-0 mb-6">
                            {[
                                'Penugasan berbasis hierarki instansi',
                                'Monitoring progres real-time',
                                'Pelaporan dengan unggah dokumen',
                                'Kontrol akses multi-peran',
                            ].map((f) => (
                                <li key={f} className="flex items-center gap-3 py-3 border-b border-white/[0.06] text-white/60 text-sm last:border-0">
                                    <span className="text-gold text-base">✓</span>
                                    {f}
                                </li>
                            ))}
                        </ul>
                        <p className="text-white/25 text-[11px] tracking-widest uppercase">
                            Badan Kesatuan Bangsa dan Politik Kab. Kebumen
                        </p>
                    </div>
                </div>

                {/* ── Right Panel ── */}
                <div className="w-full lg:w-7/12 flex items-center justify-center p-6 bg-white">
                    <div className="w-full max-w-md">

                        {/* Header */}
                        <div className="mb-8">
                            {/* Mobile brand */}
                            <div className="flex items-center gap-2 mb-6 lg:hidden">
                                <div className="w-8 h-8 bg-navy rounded-lg flex items-center justify-center">
                                    <svg className="w-4 h-4 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                            d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 10v11M12 10v11M16 10v11" />
                                    </svg>
                                </div>
                                <span className="font-display text-xl text-navy">Gov<span className="text-gold">Plan</span></span>
                            </div>
                            <h2 className="font-display text-2xl text-gray-900 mb-1">Selamat Datang</h2>
                            <p className="text-gray-500 text-sm">Masuk menggunakan akun instansi Anda</p>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-5">
                            {/* Email */}
                            <div>
                                <label htmlFor="email" className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1.5">
                                    Email / NIP
                                </label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                                                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                    </span>
                                    <input
                                        id="email"
                                        type="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        placeholder="pegawai@instansi.go.id"
                                        autoComplete="username"
                                        className={`w-full h-11 pl-9 pr-4 border rounded-lg text-sm bg-gray-50 text-gray-900 outline-none transition
                                            focus:bg-white focus:border-navy focus:ring-2 focus:ring-navy/10
                                            ${errors.email ? 'border-red-400' : 'border-gray-200'}`}
                                    />
                                </div>
                                {errors.email && (
                                    <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                                )}
                            </div>

                            {/* Password */}
                            <div>
                                <label htmlFor="password" className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1.5">
                                    Kata Sandi
                                </label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                                                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                        </svg>
                                    </span>
                                    <input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        placeholder="••••••••"
                                        autoComplete="current-password"
                                        className={`w-full h-11 pl-9 pr-10 border rounded-lg text-sm bg-gray-50 text-gray-900 outline-none transition
                                            focus:bg-white focus:border-navy focus:ring-2 focus:ring-navy/10
                                            ${errors.password ? 'border-red-400' : 'border-gray-200'}`}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                        aria-label="Tampilkan/sembunyikan kata sandi"
                                    >
                                        {showPassword ? (
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                                                    d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                                            </svg>
                                        ) : (
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                                                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                                                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                            </svg>
                                        )}
                                    </button>
                                </div>
                                {errors.password && (
                                    <p className="mt-1 text-xs text-red-500">{errors.password}</p>
                                )}
                            </div>

                            {/* Options */}
                            <div className="flex items-center justify-between">
                                <label className="flex items-center gap-2 text-sm text-gray-500 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={data.remember}
                                        onChange={(e) => setData('remember', e.target.checked)}
                                        className="rounded border-gray-300 text-navy focus:ring-navy/20"
                                    />
                                    Ingat saya
                                </label>
                                <a
                                    href="#"
                                    className="text-sm text-navy font-medium hover:underline"
                                >
                                    Lupa kata sandi?
                                </a>
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full h-11 bg-navy text-white rounded-lg text-sm font-medium
                                    flex items-center justify-center gap-2
                                    hover:bg-navy-dark active:scale-[0.99] transition disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {processing ? (
                                    <>
                                        <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                                        </svg>
                                        Memproses...
                                    </>
                                ) : (
                                    <>
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                                        </svg>
                                        Masuk ke Sistem
                                    </>
                                )}
                            </button>
                        </form>

                        {/* Demo role selector */}
                        <div className="mt-6">
                            <div className="relative flex items-center gap-3 mb-4">
                                <div className="flex-1 border-t border-gray-100" />
                                <span className="text-[11px] text-gray-400 uppercase tracking-widest">login sebagai</span>
                                <div className="flex-1 border-t border-gray-100" />
                            </div>
                            <div className="grid grid-cols-4 gap-2">
                                {[
                                    { role: 'admin',   label: 'Administrator', icon: '🛡️' },
                                    { role: 'kepala_bidang', label: 'Kepala Bidang', icon: '💼' },
                                    { role: 'kepala_badan', label: 'Kepala Badan', icon: '💼' },
                                    { role: 'staf',    label: 'Staf',          icon: '👤' },
                                ].map(({ role, label, icon }) => (
                                    <button
                                        key={role}
                                        type="button"
                                        onClick={() => fillDemo(role)}
                                        className="py-3 border border-gray-200 rounded-lg text-center hover:border-navy hover:bg-navy/[0.03] transition"
                                    >
                                        <span className="text-xl block mb-1">{icon}</span>
                                        <span className="text-xs text-gray-500">{label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="mt-8 pt-5 border-t border-gray-100 flex items-center gap-3">
                            <div className="w-7 h-7 bg-navy rounded-md flex items-center justify-center flex-shrink-0">
                                <svg className="w-3.5 h-3.5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                        d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 10v11M12 10v11M16 10v11" />
                                </svg>
                            </div>
                            <p className="text-xs text-gray-400 leading-relaxed">
                                <span className="font-medium text-gray-600 block">Sistem Manajemen Kegiatan GovPlan</span>
                                Hubungi IT Support untuk bantuan akses akun
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
