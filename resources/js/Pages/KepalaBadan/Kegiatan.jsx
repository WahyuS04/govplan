import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { Badge, SearchInput, EmptyState, Pagination } from '@/Components/UI';

const STATUS_LIST = ['Belum Dimulai', 'Sedang Berjalan', 'Selesai', 'Tertunda'];

export default function Kegiatan({ kegiatan, bidangList = [] }) {
    const [search, setSearch]         = useState('');
    const [filterStatus, setFilterStatus] = useState('');
    const [filterBidang, setFilterBidang] = useState('');

    const filtered = (kegiatan?.data || []).filter(k => {
        const matchSearch = k.judul.toLowerCase().includes(search.toLowerCase()) ||
            (k.pegawai?.nama || '').toLowerCase().includes(search.toLowerCase());
        const matchStatus = !filterStatus || k.status === filterStatus;
        const matchBidang = !filterBidang || (k.bidang?.nama || '') === filterBidang;
        return matchSearch && matchStatus && matchBidang;
    });

    return (
        <AppLayout title="Semua Kegiatan" breadcrumbs={[{ label: 'Kegiatan' }]}>
            <Head title="Semua Kegiatan" />

            <div className="flex items-center justify-between mb-4">
                <div>
                    <h2 className="text-sm font-medium text-gray-900">Monitoring Kegiatan</h2>
                    <p className="text-xs text-gray-500 mt-0.5">{kegiatan?.total || 0} kegiatan di seluruh bidang</p>
                </div>
            </div>

            <div className="govplan-card">
                <div className="flex flex-wrap gap-2 mb-4">
                    <div className="flex-1 min-w-48">
                        <SearchInput value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari kegiatan atau pegawai..." />
                    </div>
                    <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="govplan-input h-9 text-sm w-40">
                        <option value="">Semua Status</option>
                        {STATUS_LIST.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <select value={filterBidang} onChange={e => setFilterBidang(e.target.value)} className="govplan-input h-9 text-sm w-44">
                        <option value="">Semua Bidang</option>
                        {bidangList.map(b => <option key={b.id} value={b.nama}>{b.nama}</option>)}
                    </select>
                </div>

                {filtered.length === 0 ? (
                    <EmptyState title="Belum ada kegiatan" message="Tidak ada kegiatan yang sesuai filter." />
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-xs">
                            <thead>
                                <tr className="border-b border-gray-100">
                                    <th className="text-left text-gray-500 font-medium py-2.5 pr-4">Kegiatan</th>
                                    <th className="text-left text-gray-500 font-medium py-2.5 pr-4">Pegawai</th>
                                    <th className="text-left text-gray-500 font-medium py-2.5 pr-4">Bidang</th>
                                    <th className="text-left text-gray-500 font-medium py-2.5 pr-4">Mulai</th>
                                    <th className="text-left text-gray-500 font-medium py-2.5 pr-4">Tenggat</th>
                                    <th className="text-left text-gray-500 font-medium py-2.5 pr-4">Status</th>
                                    <th className="text-left text-gray-500 font-medium py-2.5">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map(k => (
                                    <tr key={k.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                                        <td className="py-3 pr-4 font-medium text-gray-800 max-w-[160px]">
                                            <Link href={route('kepala-badan.kegiatan.show', k.id)} className="hover:text-purple-600 truncate block">{k.judul}</Link>
                                        </td>
                                        <td className="py-3 pr-4 text-gray-600">{k.pegawai?.nama || '—'}</td>
                                        <td className="py-3 pr-4 text-gray-500">{k.bidang?.nama || '—'}</td>
                                        <td className="py-3 pr-4 text-gray-500">{k.tanggal_mulai}</td>
                                        <td className="py-3 pr-4 text-gray-500">{k.tenggat_waktu}</td>
                                        <td className="py-3 pr-4"><Badge variant={k.status}>{k.status}</Badge></td>
                                        <td className="py-3">
                                            <Link href={route('kepala-badan.kegiatan.show', k.id)}
                                                className="text-[10px] text-purple-600 hover:underline font-medium">Detail</Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                <Pagination links={kegiatan?.links} />
            </div>
        </AppLayout>
    );
}
