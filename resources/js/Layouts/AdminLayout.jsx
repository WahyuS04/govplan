import React, { useState } from 'react';
import { Link, usePage, router } from '@inertiajs/react';

const menuItems = [
    {
        section: 'Master Data',
        items: [
            { label: 'Dashboard', href: 'admin.dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
            { label: 'Bidang',    href: 'admin.bidang.index', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
            { label: 'Jabatan',   href: 'admin.jabatan.index',    icon: 'M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4m0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2' },
            { label: 'Pegawai',   href: 'admin.pegawai.index',    icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0' },
        ],
    },
];

function NavIcon({ d }) {
    return (
        <svg className="w-[18px] h-[18px] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={d} />
        </svg>
    );
}

export default function AdminLayout({ children, title, breadcrumbs = [] }) {
    const { auth } = usePage().props;
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const isActive = (href) => {
        try { return route().current(href); } catch { return false; }
    };

    const handleLogout = () => {
        router.post(route('logout'));
    };

    const initials = (auth?.user?.nama || 'A')
        .split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();

    return (
        <div className="flex h-screen overflow-hidden bg-gray-50 font-sans">

            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-20 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* ── Sidebar ── */}
            <aside className={`
                fixed inset-y-0 left-0 z-30 w-56 bg-navy flex flex-col transition-transform duration-200
                lg:static lg:translate-x-0
                ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            `}>
                {/* Brand */}
                <div className="flex items-center gap-2.5 px-4 py-5 border-b border-white/10">
                    <div className="w-8 h-8 bg-gold rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 10v11M12 10v11M16 10v11" />
                        </svg>
                    </div>
                    <span className="font-display text-lg text-white">Gov<span className="text-gold">Plan</span></span>
                </div>

                {/* Menu */}
                <nav className="flex-1 overflow-y-auto py-3">
                    {menuItems.map(({ section, items }) => (
                        <div key={section} className="mb-1">
                            <p className="px-4 py-2 text-[10px] font-medium text-white/30 uppercase tracking-widest">
                                {section}
                            </p>
                            {items.map(({ label, href, icon }) => (
                                <Link
                                    key={href}
                                    href={route(href)}
                                    className={`
                                        flex items-center gap-2.5 px-4 py-2.5 mx-2 rounded-lg text-sm transition-all
                                        ${isActive(href)
                                            ? 'bg-white/10 text-white border-l-2 border-gold -ml-px pl-[15px]'
                                            : 'text-white/55 hover:text-white hover:bg-white/5'}
                                    `}
                                >
                                    <NavIcon d={icon} />
                                    {label}
                                </Link>
                            ))}
                        </div>
                    ))}
                </nav>

                {/* User info */}
                <div className="border-t border-white/10 p-3">
                    <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center text-gold text-xs font-medium flex-shrink-0">
                            {initials}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-white text-xs font-medium truncate">{auth?.user?.nama}</p>
                            <p className="text-white/40 text-[10px]">{auth?.user?.level_akses || 'Administrator'}</p>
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

            {/* ── Main ── */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

                {/* Topbar */}
                <header className="flex-shrink-0 h-14 bg-white border-b border-gray-100 flex items-center px-5 gap-4">
                    <button
                        className="lg:hidden text-gray-500 hover:text-gray-800"
                        onClick={() => setSidebarOpen(true)}
                        aria-label="Buka menu"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>

                    <div className="flex-1">
                        <h1 className="text-sm font-medium text-gray-900">{title}</h1>
                        {breadcrumbs.length > 0 && (
                            <nav className="flex items-center gap-1 text-xs text-gray-400">
                                <Link href={route('admin.dashboard')} className="hover:text-gray-600">Beranda</Link>
                                {breadcrumbs.map((b, i) => (
                                    <React.Fragment key={i}>
                                        <span>/</span>
                                        {b.href
                                            ? <Link href={b.href} className="hover:text-gray-600">{b.label}</Link>
                                            : <span className="text-gray-500">{b.label}</span>
                                        }
                                    </React.Fragment>
                                ))}
                            </nav>
                        )}
                    </div>

                </header>

                {/* Page content */}
                <main className="flex-1 overflow-y-auto p-5 lg:p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
