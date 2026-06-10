import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { Badge, SearchInput, EmptyState, Pagination } from '@/Components/UI';

export default function Pegawai({ pegawai, bidangList = [] }) {
    const [search, setSearch]         = useState('');
    const [filterBidang, setFilterBidang] = useState('');

    const filtered = (pegawai?.data || []).filter(p => {
        const matchSearch = p.nama.toLowerCase().includes(search.toLowerCase()) ||
            (p.nip || '').includes(search) || (p.email || '').includes(search.toLowerCase());
        const matchBidang = !filterBidang || String(p.bidang?.nama || '') === filterBidang;
        return matchSearch && matchBidang;
    });

    return (
        <AppLayout title="Data Pegawai" breadcrumbs={[{ label: 'Pegawai' }]}>
            <Head title="Data Pegawai" />

            <div className="flex items-center justify-between mb-4">
                <div>
                    <h2 className="text-sm font-medium text-gray-900">Seluruh Pegawai</h2>
                    <p className="text-xs text-gray-500 mt-0.5">{pegawai?.total || 0} pegawai terdaftar</p>
                </div>
            </div>

            <div className="govplan-card">
                <div className="flex flex-wrap gap-2 mb-4">
                    <div className="flex-1 min-w-48">
                        <SearchInput value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari nama, NIP, email..." />
                    </div>
                    <select value={filterBidang} onChange={e => setFilterBidang(e.target.value)} className="govplan-input h-9 text-sm w-44">
                        <option value="">Semua Bidang</option>
                        {bidangList.map(b => <option key={b.id} value={b.nama}>{b.nama}</option>)}
                    </select>
                </div>

                {filtered.length === 0 ? (
                    <EmptyState title="Tidak ada pegawai" message="Tidak ada hasil yang sesuai filter." />
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-xs">
                            <thead>
                                <tr className="border-b border-gray-100">
                                    <th className="text-left text-gray-500 font-medium py-2.5 pr-4">Pegawai</th>
                                    <th className="text-left text-gray-500 font-medium py-2.5 pr-4">NIP</th>
                                    <th className="text-left text-gray-500 font-medium py-2.5 pr-4">Jabatan</th>
                                    <th className="text-left text-gray-500 font-medium py-2.5 pr-4">Bidang</th>
                                    <th className="text-center text-gray-500 font-medium py-2.5 pr-4">Total Tugas</th>
                                    <th className="text-center text-gray-500 font-medium py-2.5">Selesai</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map(p => {
                                    const inits = p.nama.split(' ').slice(0,2).map(w=>w[0]).join('').toUpperCase();
                                    return (
                                        <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                                            <td className="py-3 pr-4">
                                                <div className="flex items-center gap-2.5">
                                                    <div className="w-7 h-7 rounded-full bg-purple-100 text-purple-700 text-[10px] font-medium flex items-center justify-center flex-shrink-0">{inits}</div>
                                                    <div>
                                                        <p className="font-medium text-gray-800">{p.nama}</p>
                                                        <p className="text-gray-400">{p.email}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-3 pr-4"><code className="text-[11px] bg-gray-100 px-1.5 py-0.5 rounded">{p.nip || '—'}</code></td>
                                            <td className="py-3 pr-4">
                                                <p className="text-gray-700">{p.jabatan?.nama || '—'}</p>
                                                {p.jabatan && <Badge variant={p.jabatan.level_akses}>{p.jabatan.level_akses}</Badge>}
                                            </td>
                                            <td className="py-3 pr-4 text-gray-600">{p.bidang?.nama || '—'}</td>
                                            <td className="py-3 pr-4 text-center text-gray-700 font-medium">{p.totalKegiatan}</td>
                                            <td className="py-3 text-center text-green-600 font-medium">{p.kegiatanSelesai}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
                <Pagination links={pegawai?.links} />
            </div>
        </AppLayout>
    );
}
