import React, { useState, useEffect } from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { Modal, ConfirmDialog, FormField, Input, Select, Textarea, Badge, Alert, EmptyState, SearchInput, ActionBtn, Pagination } from '@/Components/UI';

const STATUS_LIST = ['Belum Dimulai', 'Sedang Berjalan', 'Selesai', 'Tertunda'];

export default function Kegiatan({ kegiatan, pegawaiList = [], flash = {} }) {
    const [showModal, setShowModal]   = useState(false);
    const [showDelete, setShowDelete] = useState(false);
    const [editData, setEditData]     = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [search, setSearch]         = useState('');
    const [filterStatus, setFilterStatus] = useState('');
    const [alert, setAlert] = useState(flash.success ? { type: 'success', message: flash.success } : null);

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        judul: '', deskripsi: '', id_pegawai: '', tanggal_mulai: '', tenggat_waktu: '', status: 'Belum Dimulai',
    });

    useEffect(() => {
        if (alert) { const t = setTimeout(() => setAlert(null), 4000); return () => clearTimeout(t); }
    }, [alert]);

    const openCreate = () => { reset(); clearErrors(); setEditData(null); setShowModal(true); };
    const openEdit = (k) => {
        setData({ judul: k.judul, deskripsi: k.deskripsi || '', id_pegawai: String(k.pegawai?.id || ''), tanggal_mulai: k.tanggal_mulai || '', tenggat_waktu: k.tenggat_waktu || '', status: k.status });
        clearErrors(); setEditData(k); setShowModal(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editData) {
            put(route('kepala-bidang.kegiatan.update', editData.id), {
                onSuccess: () => { setShowModal(false); setAlert({ type: 'success', message: 'Kegiatan diperbarui.' }); },
            });
        } else {
            post(route('kepala-bidang.kegiatan.store'), {
                onSuccess: () => { setShowModal(false); reset(); setAlert({ type: 'success', message: 'Kegiatan berhasil dibuat.' }); },
            });
        }
    };

    const handleDelete = () => {
        router.delete(route('kepala-bidang.kegiatan.destroy', deleteTarget.id), {
            onSuccess: () => { setShowDelete(false); setAlert({ type: 'success', message: 'Kegiatan dihapus.' }); },
        });
    };

    const filtered = (kegiatan?.data || []).filter(k => {
        const matchSearch = k.judul.toLowerCase().includes(search.toLowerCase()) ||
            (k.pegawai?.nama || '').toLowerCase().includes(search.toLowerCase());
        const matchStatus = !filterStatus || k.status === filterStatus;
        return matchSearch && matchStatus;
    });

    const sisBadge = (tgl) => {
        const d = Math.ceil((new Date(tgl) - new Date()) / 86400000);
        if (d < 0)  return <span className="text-[10px] text-red-500 font-medium">Lewat {Math.abs(d)}h</span>;
        if (d <= 3) return <span className="text-[10px] text-amber-600 font-medium">{d}h lagi</span>;
        return <span className="text-[10px] text-gray-400">{d}h lagi</span>;
    };

    return (
        <AppLayout title="Manajemen Kegiatan" breadcrumbs={[{ label: 'Kegiatan' }]}>
            <Head title="Kegiatan" />
            <Alert type={alert?.type} message={alert?.message} onDismiss={() => setAlert(null)} />

            <div className="flex items-center justify-between mb-4">
                <div>
                    <h2 className="text-sm font-medium text-gray-900">Kegiatan Bidang</h2>
                    <p className="text-xs text-gray-500 mt-0.5">{kegiatan?.total || 0} kegiatan terdaftar</p>
                </div>
                <button onClick={openCreate} className="btn-primary text-xs px-4 h-9 flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Buat Kegiatan
                </button>
            </div>

            <div className="govplan-card">
                <div className="flex flex-wrap gap-2 mb-4">
                    <div className="flex-1 min-w-48">
                        <SearchInput value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari kegiatan atau pegawai..." />
                    </div>
                    <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="govplan-input h-9 text-sm w-44">
                        <option value="">Semua Status</option>
                        {STATUS_LIST.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                </div>

                {filtered.length === 0 ? (
                    <EmptyState title="Belum ada kegiatan" message="Buat kegiatan baru dan tugaskan ke staf Anda."
                        action={<button onClick={openCreate} className="btn-primary text-xs px-4 h-9">Buat Kegiatan</button>} />
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-xs">
                            <thead>
                                <tr className="border-b border-gray-100">
                                    <th className="text-left text-xs text-gray-500 font-medium py-2.5 pr-4">Kegiatan</th>
                                    <th className="text-left text-xs text-gray-500 font-medium py-2.5 pr-4">Pegawai</th>
                                    <th className="text-left text-xs text-gray-500 font-medium py-2.5 pr-4">Mulai</th>
                                    <th className="text-left text-xs text-gray-500 font-medium py-2.5 pr-4">Tenggat</th>
                                    <th className="text-left text-xs text-gray-500 font-medium py-2.5 pr-4">Status</th>
                                    <th className="text-left text-xs text-gray-500 font-medium py-2.5">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map(k => (
                                    <tr key={k.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                                        <td className="py-3 pr-4 font-medium text-gray-800 max-w-[180px]">
                                            <Link href={route('kepala-bidang.kegiatan.show', k.id)} className="hover:text-teal-600 truncate block">{k.judul}</Link>
                                        </td>
                                        <td className="py-3 pr-4 text-gray-600">{k.pegawai?.nama || '—'}</td>
                                        <td className="py-3 pr-4 text-gray-500">{k.tanggal_mulai}</td>
                                        <td className="py-3 pr-4">
                                            <div>{k.tenggat_waktu}</div>
                                            {k.tenggat_waktu && sisBadge(k.tenggat_waktu)}
                                        </td>
                                        <td className="py-3 pr-4"><Badge variant={k.status}>{k.status}</Badge></td>
                                        <td className="py-3">
                                            <div className="flex items-center gap-1">
                                                <ActionBtn variant="view"   onClick={() => router.visit(route('kepala-bidang.kegiatan.show', k.id))} title="Detail" />
                                                <ActionBtn variant="edit"   onClick={() => openEdit(k)} title="Edit" />
                                                <ActionBtn variant="delete" onClick={() => { setDeleteTarget(k); setShowDelete(true); }} title="Hapus" />
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                <Pagination links={kegiatan?.links} />
            </div>

            <Modal show={showModal} onClose={() => setShowModal(false)}
                title={editData ? 'Edit Kegiatan' : 'Buat Kegiatan Baru'} size="lg">
                <form onSubmit={handleSubmit}>
                    <FormField label="Judul Kegiatan" required error={errors.judul}>
                        <Input value={data.judul} onChange={e => setData('judul', e.target.value)} placeholder="Judul kegiatan..." error={errors.judul} autoFocus />
                    </FormField>
                    <FormField label="Deskripsi" error={errors.deskripsi}>
                        <Textarea value={data.deskripsi} onChange={e => setData('deskripsi', e.target.value)} placeholder="Deskripsi kegiatan..." error={errors.deskripsi} rows={3} />
                    </FormField>
                    <FormField label="Ditugaskan ke" required error={errors.id_pegawai}>
                        <Select value={data.id_pegawai} onChange={e => setData('id_pegawai', e.target.value)} error={errors.id_pegawai}>
                            <option value="">— Pilih Pegawai —</option>
                            {pegawaiList.map(p => <option key={p.id} value={p.id}>{p.nama}</option>)}
                        </Select>
                    </FormField>
                    <div className="grid grid-cols-2 gap-x-4">
                        <FormField label="Tanggal Mulai" required error={errors.tanggal_mulai}>
                            <Input type="date" value={data.tanggal_mulai} onChange={e => setData('tanggal_mulai', e.target.value)} error={errors.tanggal_mulai} />
                        </FormField>
                        <FormField label="Tenggat Waktu" required error={errors.tenggat_waktu}>
                            <Input type="date" value={data.tenggat_waktu} onChange={e => setData('tenggat_waktu', e.target.value)} error={errors.tenggat_waktu} />
                        </FormField>
                    </div>
                    {editData && (
                        <FormField label="Status" required error={errors.status}>
                            <Select value={data.status} onChange={e => setData('status', e.target.value)} error={errors.status}>
                                {STATUS_LIST.map(s => <option key={s} value={s}>{s}</option>)}
                            </Select>
                        </FormField>
                    )}
                    <div className="flex gap-2 justify-end pt-2 border-t border-gray-100 mt-4">
                        <button type="button" onClick={() => setShowModal(false)} className="btn-secondary text-xs px-4 h-9">Batal</button>
                        <button type="submit" disabled={processing} className="btn-primary text-xs px-5 h-9">
                            {processing ? 'Menyimpan...' : editData ? 'Simpan' : 'Buat Kegiatan'}
                        </button>
                    </div>
                </form>
            </Modal>

            <ConfirmDialog show={showDelete} onClose={() => setShowDelete(false)} onConfirm={handleDelete}
                title="Hapus Kegiatan?" confirmLabel="Ya, Hapus"
                message={`Kegiatan "${deleteTarget?.judul}" akan dihapus beserta seluruh progresnya.`} />
        </AppLayout>
    );
}
