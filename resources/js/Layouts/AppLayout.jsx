import React, { useState } from 'react';
import { Link, usePage, router } from '@inertiajs/react';

const MENUS = {
    'Kepala Bidang': [
        {
            section: 'Utama',
            items: [
                { label: 'Dashboard',   href: 'kepala-bidang.dashboard',      icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
                { label: 'Kegiatan',    href: 'kepala-bidang.kegiatan.index', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
                { label: 'Pegawai',     href: 'kepala-bidang.pegawai.index',  icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0' },
            ],
        },
        {
            section: 'Akun',
            items: [
                { label: 'Profil Saya', href: 'profil', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
            ],
        },
    ],
    'Kepala Badan': [
        {
            section: 'Utama',
            items: [
                { label: 'Dashboard',      href: 'kepala-badan.dashboard',      icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
                { label: 'Semua Kegiatan', href: 'kepala-badan.kegiatan.index', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
                { label: 'Laporan',        href: 'kepala-badan.laporan.index',  icon: 'M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
                { label: 'Pegawai',        href: 'kepala-badan.pegawai.index',  icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0' },
            ],
        },
        {
            section: 'Akun',
            items: [
                { label: 'Profil Saya', href: 'profil', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
            ],
        },
    ],
    'Staf': [
        {
            section: 'Utama',
            items: [
                { label: 'Dashboard',  href: 'staf.dashboard',      icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
                { label: 'Tugas Saya', href: 'staf.kegiatan.index', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01' },
            ],
        },
        {
            section: 'Akun',
            items: [
                { label: 'Profil Saya', href: 'profil', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
            ],
        },
    ],
};

const ROLE_ACCENT = {
    'Kepala Bidang': 'bg-teal-600',
    'Kepala Badan':  'bg-purple-700',
    'Staf':          'bg-slate-700',
};

function NavIcon({ d }) {
    return (
        <svg className="w-[18px] h-[18px] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={d} />
        </svg>
    );
}

export default function AppLayout({ children, title, breadcrumbs = [] }) {
    const page = usePage();

    console.log('PAGE', page);
    console.log('PROPS', page.props);

    const auth = page.props?.auth;
    
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const role      = auth?.user?.level_akses || 'Staf';

    console.log('AUTH:', auth);
    console.log('USER:', auth?.user);
    console.log('ROLE:', auth?.user?.level_akses);

    const menuItems = MENUS[role] || MENUS['Staf'];
    const sidebarBg = ROLE_ACCENT[role] || 'bg-slate-700';

    const isActive = (href) => {
        try { return route().current(href); } catch { return false; }
    };

    const handleLogout = () => router.post(route('logout'));

    const initials = (auth?.user?.nama || 'U')
        .split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();

    return (
        <div className="flex h-screen overflow-hidden bg-gray-50 font-sans">
            {sidebarOpen && (
                <div className="fixed inset-0 bg-black/40 z-20 lg:hidden" onClick={() => setSidebarOpen(false)} />
            )}

            {/* Sidebar */}
            <aside className={`
                fixed inset-y-0 left-0 z-30 w-56 flex flex-col transition-transform duration-200
                ${sidebarBg} lg:static lg:translate-x-0
                ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            `}>
                <div className="flex items-center gap-2.5 px-4 py-5 border-b border-white/10">
                    <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 10v11M12 10v11M16 10v11" />
                        </svg>
                    </div>
                    <div>
                        <span className="font-display text-base text-white font-semibold">GovPlan</span>
                        <p className="text-white/50 text-[10px] -mt-0.5">{role}</p>
                    </div>
                </div>

                <nav className="flex-1 overflow-y-auto py-3">
                    {(menuItems || []).map(({ section, items }) => (
                        <div key={section} className="mb-1">
                            <p className="px-4 py-2 text-[10px] font-medium text-white/30 uppercase tracking-widest">{section}</p>
                            {items.map(({ label, href, icon }) => {
                                const active = isActive(href);
                                return (
                                    <Link key={href} href={route(href)}
                                        className={`
                                            flex items-center gap-2.5 px-4 py-2.5 mx-2 rounded-lg text-sm transition-all
                                            ${active
                                                ? 'bg-white/15 text-white font-medium'
                                                : 'text-white/60 hover:text-white hover:bg-white/10'}
                                        `}>
                                        <NavIcon d={icon} />
                                        {label}
                                        {active && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-white/70" />}
                                    </Link>
                                );
                            })}
                        </div>
                    ))}
                </nav>

                <div className="border-t border-white/10 p-3">
                    <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white text-xs font-medium flex-shrink-0">
                            {initials}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-white text-xs font-medium truncate">{auth?.user?.nama}</p>
                            <p className="text-white/40 text-[10px] truncate">{auth?.user?.bidang?.nama || role}</p>
                        </div>
                        <button onClick={handleLogout} className="text-white/40 hover:text-white/70 transition" title="Keluar">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                            </svg>
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <header className="flex-shrink-0 h-14 bg-white border-b border-gray-100 flex items-center px-5 gap-4">
                    <button className="lg:hidden text-gray-500 hover:text-gray-800" onClick={() => setSidebarOpen(true)}>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                    <div className="flex-1">
                        <h1 className="text-sm font-medium text-gray-900">{title}</h1>
                        {breadcrumbs.length > 0 && (
                            <nav className="flex items-center gap-1 text-xs text-gray-400">
                                {breadcrumbs.map((b, i) => (
                                    <React.Fragment key={i}>
                                        {i > 0 && <span>/</span>}
                                        {b.href
                                            ? <Link href={b.href} className="hover:text-gray-600">{b.label}</Link>
                                            : <span className="text-gray-500">{b.label}</span>}
                                    </React.Fragment>
                                ))}
                            </nav>
                        )}
                    </div>
                    <Link href={route('profil')}
                        className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 text-xs font-medium hover:bg-gray-200 transition">
                        {initials}
                    </Link>
                </header>

                <main className="flex-1 overflow-y-auto p-5 lg:p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
