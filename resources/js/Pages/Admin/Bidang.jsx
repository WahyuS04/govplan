import React, { useState, useEffect } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Modal, ConfirmDialog, FormField, Input, Alert, EmptyState, SearchInput, ActionBtn, Pagination } from '@/Components/UI';

export default function Bidang({ bidang, flash = {} }) {
    const [showModal, setShowModal]   = useState(false);
    const [showDelete, setShowDelete] = useState(false);
    const [editData, setEditData]     = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [search, setSearch]         = useState('');
    const [alert, setAlert]           = useState(flash.success ? { type: 'success', message: flash.success } : null);

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        nama_bidang: '',
    });

    useEffect(() => {
        if (alert) { const t = setTimeout(() => setAlert(null), 4000); return () => clearTimeout(t); }
    }, [alert]);

    const openCreate = () => {
        reset(); clearErrors();
        setEditData(null);
        setShowModal(true);
    };

    const openEdit = (bidang) => {
        setData({ nama_bidang: bidang.nama_bidang });
        clearErrors();
        setEditData(bidang);
        setShowModal(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editData) {
            console.log(editData);
            console.log(editData?.id_bidang);
            
            put(route('admin.bidang.update', editData.id_bidang), {
                onSuccess: () => { setShowModal(false); setAlert({ type: 'success', message: 'Bidang berhasil diperbarui.' }); },
            });
        } else {
            post(route('admin.bidang.store'), {
                onSuccess: () => { setShowModal(false); reset(); setAlert({ type: 'success', message: 'Bidang berhasil ditambahkan.' }); },
            });
        }
    };

    const handleDelete = () => {
        router.delete(route('admin.bidang.destroy', deleteTarget.id_bidang), {
            onSuccess: () => { setShowDelete(false); setAlert({ type: 'success', message: 'Bidang berhasil dihapus.' }); },
            onError:   () => { setShowDelete(false); setAlert({ type: 'error', message: 'Gagal menghapus. Bidang masih memiliki pegawai.' }); },
        });
    };

    const filtered = (bidang?.data || []).filter(b =>
        b.nama_bidang.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <AdminLayout title="Manajemen Bidang" breadcrumbs={[{ label: 'Bidang' }]}>
            <Head title="Manajemen Bidang" />
            <Alert type={alert?.type} message={alert?.message} onDismiss={() => setAlert(null)} />

            <div className="flex items-center justify-between mb-4">
                <div>
                    <h2 className="text-sm font-medium text-gray-900">Daftar Bidang</h2>
                    <p className="text-xs text-gray-500 mt-0.5">{bidang?.total || 0} bidang terdaftar</p>
                </div>
                <button onClick={openCreate} className="btn-primary text-xs px-4 h-9 flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Tambah Bidang
                </button>
            </div>

            <div className="govplan-card">
                <div className="flex items-center justify-between mb-4">
                    <SearchInput value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari nama bidang..." />
                    <span className="text-xs text-gray-400">{filtered.length} hasil</span>
                </div>

                {filtered.length === 0 ? (
                    <EmptyState
                        title="Belum ada bidang"
                        message="Tambahkan bidang pertama untuk memulai."
                        action={<button onClick={openCreate} className="btn-primary text-xs px-4 h-9">Tambah Bidang</button>}
                    />
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-gray-100">
                                    <th className="text-left text-xs text-gray-500 font-medium py-2.5 pr-4 w-8">#</th>
                                    <th className="text-left text-xs text-gray-500 font-medium py-2.5 pr-4">Nama Bidang</th>
                                    <th className="text-left text-xs text-gray-500 font-medium py-2.5 pr-4">Jumlah Pegawai</th>
                                    <th className="text-left text-xs text-gray-500 font-medium py-2.5">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map((bidang, i) => (
                                    <tr key={bidang.id_bidang} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                                        <td className="py-3 pr-4 text-xs text-gray-400">{i + 1}</td>
                                        <td className="py-3 pr-4">
                                            <div className="flex items-center gap-2.5">
                                                <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                                                    <svg className="w-3.5 h-3.5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                                                            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                                    </svg>
                                                </div>
                                                <span className="font-medium text-gray-800 text-xs">{bidang.nama_bidang}</span>
                                            </div>
                                        </td>
                                        <td className="py-3 pr-4">
                                            <span className="text-xs text-gray-600">{bidang.pegawai_count ?? 0} orang</span>
                                        </td>
                                        <td className="py-3">
                                            <div className="flex items-center gap-1">
                                                <ActionBtn variant="edit"   onClick={() => openEdit(bidang)}                             title="Edit" />
                                                <ActionBtn variant="delete" onClick={() => { setDeleteTarget(bidang); setShowDelete(true); }} title="Hapus" />
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                <Pagination links={bidang?.links} />
            </div>

            {/* Modal Form */}
            <Modal show={showModal} onClose={() => setShowModal(false)} title={editData ? 'Edit Bidang' : 'Tambah Bidang Baru'}>
                <form onSubmit={handleSubmit}>
                    <FormField label="Nama Bidang" required error={errors.nama_bidang}>
                        <Input
                            value={data.nama_bidang}
                            onChange={e => setData('nama_bidang', e.target.value)}
                            placeholder="cth: Bidang Perencanaan"
                            error={errors.nama_bidang}
                            autoFocus
                        />
                    </FormField>
                    <div className="flex gap-2 justify-end pt-2 border-t border-gray-100 mt-4">
                        <button type="button" onClick={() => setShowModal(false)} className="btn-secondary text-xs px-4 h-9">Batal</button>
                        <button type="submit" disabled={processing} className="btn-primary text-xs px-5 h-9">
                            {processing ? 'Menyimpan...' : editData ? 'Simpan Perubahan' : 'Tambah Bidang'}
                        </button>
                    </div>
                </form>
            </Modal>

            <ConfirmDialog
                show={showDelete}
                onClose={() => setShowDelete(false)}
                onConfirm={handleDelete}
                title="Hapus Bidang?"
                message={`Bidang "${deleteTarget?.nama_bidang}" akan dihapus secara permanen.`}
                confirmLabel="Ya, Hapus"
            />
        </AdminLayout>
    );
}
