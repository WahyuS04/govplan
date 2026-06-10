import React from 'react';import { Link } from '@inertiajs/react';
// ── Modal ────────────────────────────────────────────────────────────────────
export function Modal({ show, onClose, title, children, size = 'md' }) {
    if (!show) return null;
    const sizes = { sm: 'max-w-md', md: 'max-w-lg', lg: 'max-w-2xl', xl: 'max-w-3xl' };
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/50" onClick={onClose} />
            <div className={`relative bg-white rounded-xl shadow-xl w-full ${sizes[size]} max-h-[90vh] flex flex-col`}>
                {/* Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                    <h3 className="font-medium text-gray-900 text-sm">{title}</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                {/* Body */}
                <div className="overflow-y-auto flex-1 p-5">{children}</div>
            </div>
        </div>
    );
}

// ── Confirm Dialog ────────────────────────────────────────────────────────────
export function ConfirmDialog({ show, onClose, onConfirm, title, message, confirmLabel = 'Hapus', danger = true }) {
    if (!show) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/50" onClick={onClose} />
            <div className="relative bg-white rounded-xl shadow-xl w-full max-w-sm p-5">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-4 ${danger ? 'bg-red-50' : 'bg-amber-50'}`}>
                    <svg className={`w-5 h-5 ${danger ? 'text-red-500' : 'text-amber-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                </div>
                <h3 className="font-medium text-gray-900 mb-1">{title}</h3>
                <p className="text-sm text-gray-500 mb-5">{message}</p>
                <div className="flex gap-2 justify-end">
                    <button onClick={onClose} className="btn-secondary text-sm px-4 h-9">Batal</button>
                    <button
                        onClick={onConfirm}
                        className={`text-sm px-4 h-9 rounded-lg font-medium transition ${danger ? 'bg-red-500 text-white hover:bg-red-600' : 'bg-amber-500 text-white hover:bg-amber-600'}`}
                    >
                        {confirmLabel}
                    </button>
                </div>
            </div>
        </div>
    );
}

// ── Form Field ────────────────────────────────────────────────────────────────
export function FormField({ label, error, required, children, hint }) {
    return (
        <div className="mb-4">
            {label && (
                <label className="block text-xs font-medium text-gray-600 mb-1.5 uppercase tracking-wide">
                    {label} {required && <span className="text-red-400 normal-case">*</span>}
                </label>
            )}
            {children}
            {hint && !error && <p className="mt-1 text-xs text-gray-400">{hint}</p>}
            {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
        </div>
    );
}

// ── Input ─────────────────────────────────────────────────────────────────────
export function Input({ error, className = '', ...props }) {
    return (
        <input
            className={`govplan-input ${error ? 'border-red-300 focus:border-red-400 focus:ring-red-100' : ''} ${className}`}
            {...props}
        />
    );
}

// ── Select ─────────────────────────────────────────────────────────────────────
export function Select({ error, className = '', children, ...props }) {
    return (
        <select
            className={`govplan-input ${error ? 'border-red-300' : ''} ${className}`}
            {...props}
        >
            {children}
        </select>
    );
}

// ── Textarea ──────────────────────────────────────────────────────────────────
export function Textarea({ error, className = '', ...props }) {
    return (
        <textarea
            rows={3}
            className={`govplan-input h-auto py-2.5 resize-none ${error ? 'border-red-300' : ''} ${className}`}
            {...props}
        />
    );
}

// ── Badge ─────────────────────────────────────────────────────────────────────
export function Badge({ variant = 'gray', children }) {
    const variants = {
        // Role (nilai DB)
        'Admin':         'bg-blue-50   text-blue-800   border-blue-100',
        'Kepala Badan':  'bg-purple-50 text-purple-800 border-purple-100',
        'Kepala Bidang': 'bg-teal-50   text-teal-800   border-teal-100',
        'Staf':          'bg-gray-100  text-gray-700   border-gray-200',
        // Alias lowercase
        admin:           'bg-blue-50   text-blue-800   border-blue-100',
        manajer:         'bg-teal-50   text-teal-800   border-teal-100',
        staf:            'bg-gray-100  text-gray-700   border-gray-200',
        // Status aktif
        aktif:           'bg-green-50  text-green-700  border-green-100',
        nonaktif:        'bg-red-50    text-red-600    border-red-100',
        // Status kegiatan (nilai DB)
        'Belum Dimulai': 'bg-gray-100  text-gray-600   border-gray-200',
        'Sedang Berjalan':'bg-blue-50   text-blue-700   border-blue-100',
        'Selesai':        'bg-green-50  text-green-700  border-green-100',
        'Tertunda':       'bg-orange-50 text-orange-700 border-orange-100',
        // Alias
        belum:           'bg-gray-100  text-gray-600   border-gray-200',
        berjalan:        'bg-blue-50   text-blue-700   border-blue-100',
        selesai:         'bg-green-50  text-green-700  border-green-100',
        tertunda:        'bg-orange-50 text-orange-700 border-orange-100',
        gray:            'bg-gray-100  text-gray-600   border-gray-200',
    };
    return (
        <span className={`inline-block text-[11px] px-2 py-0.5 rounded border font-medium ${variants[variant] || variants.gray}`}>
            {children}
        </span>
    );
}

// ── Alert ─────────────────────────────────────────────────────────────────────
export function Alert({ type = 'success', message, onDismiss }) {
    if (!message) return null;
    const styles = {
        success: 'bg-green-50 border-green-200 text-green-800',
        error:   'bg-red-50   border-red-200   text-red-800',
        warning: 'bg-amber-50 border-amber-200 text-amber-800',
        info:    'bg-blue-50  border-blue-200  text-blue-800',
    };
    return (
        <div className={`flex items-start gap-3 px-4 py-3 rounded-lg border mb-4 text-sm ${styles[type]}`}>
            <span className="flex-1">{message}</span>
            {onDismiss && (
                <button onClick={onDismiss} className="opacity-60 hover:opacity-100 ml-2 mt-0.5">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            )}
        </div>
    );
}

// ── Stat Card ─────────────────────────────────────────────────────────────────
export function StatCard({ label, value, icon, iconBg = 'bg-blue-50', iconColor = 'text-blue-600', badge, badgeVariant }) {
    return (
        <div className="govplan-card">
            <div className="flex items-start justify-between mb-3">
                <div className={`w-9 h-9 rounded-lg ${iconBg} flex items-center justify-center`}>
                    <svg className={`w-4.5 h-4.5 ${iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={icon} />
                    </svg>
                </div>
                {badge && <Badge variant={badgeVariant}>{badge}</Badge>}
            </div>
            <p className="text-2xl font-semibold text-gray-900">{value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{label}</p>
        </div>
    );
}

// ── Empty State ───────────────────────────────────────────────────────────────
export function EmptyState({ title, message, action }) {
    return (
        <div className="text-center py-14">
            <svg className="w-10 h-10 text-gray-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                    d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            {message && <p className="text-xs text-gray-400 mt-1">{message}</p>}
            {action && <div className="mt-4">{action}</div>}
        </div>
    );
}

// ── Search Input ──────────────────────────────────────────────────────────────
export function SearchInput({ value, onChange, placeholder = 'Cari...' }) {
    return (
        <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
                type="text"
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className="govplan-input pl-9 h-9 text-sm"
            />
        </div>
    );
}

// ── Pagination ─────────────────────────────────────────────────────────────────
export function Pagination({ links }) {
    if (!links || links.length <= 3) return null;
    return (
        <div className="flex items-center gap-1 justify-center mt-4">
            {links.map((link, i) => (
                <Link
                    key={i}
                    href={link.url || '#'}
                    preserveScroll
                    className={`
                        min-w-[32px] h-8 px-2 flex items-center justify-center rounded text-xs transition
                        ${!link.url ? 'opacity-30 cursor-default pointer-events-none' : 'hover:bg-gray-100'}
                        ${link.active ? 'bg-navy text-white hover:bg-navy' : 'text-gray-600'}
                    `}
                    dangerouslySetInnerHTML={{ __html: link.label }}
                />
            ))}
        </div>
    );
}

// ── Action Buttons ─────────────────────────────────────────────────────────────
export function ActionBtn({ onClick, variant = 'edit', title }) {
    const variants = {
        edit:   { cls: 'text-blue-600 hover:bg-blue-50',  d: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z' },
        delete: { cls: 'text-red-500  hover:bg-red-50',   d: 'M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16' },
        view:   { cls: 'text-gray-500 hover:bg-gray-100', d: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z' },
    };
    const v = variants[variant];
    return (
        <button
            onClick={onClick}
            title={title}
            className={`w-7 h-7 rounded flex items-center justify-center transition ${v.cls}`}
        >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={v.d} />
            </svg>
        </button>
    );
}
