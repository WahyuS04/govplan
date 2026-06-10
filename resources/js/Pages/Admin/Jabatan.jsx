import React, { useState, useEffect } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Modal, ConfirmDialog, FormField, Input, Badge, Alert, EmptyState, SearchInput, ActionBtn, Pagination } from '@/Components/UI';

// Level akses harus sesuai dengan enum DB: Admin, Kepala Badan, Kepala Bidang, Staf
const LEVEL_OPTIONS = [
    { value: 'Admin',         label: 'Administrator',  desc: 'Kelola master data: bidang, jabatan, pegawai' },
    { value: 'Kepala Badan',  label: 'Kepala Badan',   desc: 'Kelola & monitor seluruh kegiatan instansi' },
    { value: 'Kepala Bidang', label: 'Kepala Bidang',  desc: 'Buat & tugaskan kegiatan kepada staf bidang' },
    { value: 'Staf',          label: 'Staf',           desc: 'Lihat tugas & lapor progres harian' },
];

const LEVEL_COLORS = {
    'Admin':         'border-blue-300  bg-blue-50  text-blue-800',
    'Kepala Badan':  'border-purple-300 bg-purple-50 text-purple-800',
    'Kepala Bidang': 'border-teal-300  bg-teal-50  text-teal-800',
    'Staf':          'border-gray-300  bg-gray-50  text-gray-700',
};

function LevelCard({ value, selected, onSelect }) {
    const opt = LEVEL_OPTIONS.find(o => o.value === value);
    return (
        <button type="button" onClick={() => onSelect(value)}
            className={`w-full text-left p-3 rounded-lg border-2 transition-all ${selected === value ? LEVEL_COLORS[value] : 'border-gray-100 hover:border-gray-200'}`}>
            <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{opt.label}</span>
                {selected === value && <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
            </div>
            <p className="text-xs opacity-70 mt-0.5">{opt.desc}</p>
        </button>
    );
}

export default function Jabatan({ jabatan, flash = {} }) {
    const [showModal, setShowModal]   = useState(false);
    const [showDelete, setShowDelete] = useState(false);
    const [editData, setEditData]     = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [search, setSearch]         = useState('');
    const [alert, setAlert]           = useState(flash.success ? { type: 'success', message: flash.success } : null);

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        nama_jabatan:        '',
        level_akses: 'Staf',
    });

    useEffect(() => {
        if (alert) { const t = setTimeout(() => setAlert(null), 4000); return () => clearTimeout(t); }
    }, [alert]);

    const openCreate = () => { reset(); clearErrors(); setEditData(null); setShowModal(true); };
    const openEdit = (jab) => {
        setData({ nama_jabatan: jab.nama_jabatan, level_akses: jab.level_akses });
        clearErrors(); setEditData(jab); setShowModal(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editData) {
            put(route('admin.jabatan.update', editData.id_jabatan), {
                onSuccess: () => { setShowModal(false); setAlert({ type: 'success', message: 'Jabatan berhasil diperbarui.' }); },
            });
        } else {
            post(route('admin.jabatan.store'), {
                onSuccess: () => { setShowModal(false); reset(); setAlert({ type: 'success', message: 'Jabatan berhasil ditambahkan.' }); },
            });
        }
    };

    const handleDelete = () => {
        router.delete(route('admin.jabatan.destroy', deleteTarget.id_jabatan), {
            onSuccess: () => { setShowDelete(false); setAlert({ type: 'success', message: 'Jabatan berhasil dihapus.' }); },
            onError:   () => { setShowDelete(false); setAlert({ type: 'error', message: 'Gagal menghapus. Jabatan masih digunakan.' }); },
        });
    };

    const filtered = (jabatan?.data || []).filter(j =>
        (j.nama_jabatan || '').toLowerCase().includes(search.toLowerCase()) ||
        (j.level_akses || '').toLowerCase().includes(search.toLowerCase())
    );

    return (
        <AdminLayout title="Manajemen Jabatan" breadcrumbs={[{ label: 'Jabatan' }]}>
            <Head title="Manajemen Jabatan" />
            <Alert type={alert?.type} message={alert?.message} onDismiss={() => setAlert(null)} />

            <div className="flex items-center justify-between mb-4">
                <div>
                    <h2 className="text-sm font-medium text-gray-900">Daftar Jabatan</h2>
                    <p className="text-xs text-gray-500 mt-0.5">{jabatan?.total || 0} jabatan terdaftar</p>
                </div>
                <button onClick={openCreate} className="btn-primary text-xs px-4 h-9 flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Tambah Jabatan
                </button>
            </div>

            <div className="govplan-card">
                <div className="flex items-center justify-between mb-4">
                    <SearchInput value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari jabatan..." />
                    <span className="text-xs text-gray-400">{filtered.length} hasil</span>
                </div>

                {filtered.length === 0 ? (
                    <EmptyState title="Belum ada jabatan" message="Tambahkan jabatan untuk menentukan level akses pegawai."
                        action={<button onClick={openCreate} className="btn-primary text-xs px-4 h-9">Tambah Jabatan</button>} />
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-gray-100">
                                    <th className="text-left text-xs text-gray-500 font-medium py-2.5 pr-4 w-8">#</th>
                                    <th className="text-left text-xs text-gray-500 font-medium py-2.5 pr-4">Nama Jabatan</th>
                                    <th className="text-left text-xs text-gray-500 font-medium py-2.5 pr-4">Level Akses</th>
                                    <th className="text-left text-xs text-gray-500 font-medium py-2.5 pr-4">Jumlah Pegawai</th>
                                    <th className="text-left text-xs text-gray-500 font-medium py-2.5">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map((jab, i) => (
                                    <tr key={jab.id_jabatan} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                                        <td className="py-3 pr-4 text-xs text-gray-400">{i + 1}</td>
                                        <td className="py-3 pr-4 font-medium text-xs text-gray-800">{jab.nama_jabatan}</td>
                                        <td className="py-3 pr-4">
                                            <Badge variant={jab.level_akses}>{jab.level_akses}</Badge>
                                        </td>
                                        <td className="py-3 pr-4 text-xs text-gray-600">{jab.pegawai_count ?? 0} orang</td>
                                        <td className="py-3">
                                            <div className="flex items-center gap-1">
                                                <ActionBtn variant="edit"   onClick={() => openEdit(jab)} title="Edit" />
                                                <ActionBtn variant="delete" onClick={() => { setDeleteTarget(jab); setShowDelete(true); }} title="Hapus" />
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                <Pagination links={jabatan?.links} />
            </div>

            <Modal show={showModal} onClose={() => setShowModal(false)} title={editData ? 'Edit Jabatan' : 'Tambah Jabatan Baru'} size="md">
                <form onSubmit={handleSubmit}>
                    <FormField label="Nama Jabatan" required error={errors.nama_jabatan}>
                        <Input value={data.nama_jabatan} onChange={e => setData('nama_jabatan', e.target.value)}
                            placeholder="cth: Kepala Bidang Perencanaan" error={errors.nama_jabatan} autoFocus />
                    </FormField>
                    <FormField label="Level Akses" required error={errors.level_akses}>
                        <div className="space-y-2 mt-1">
                            {LEVEL_OPTIONS.map(opt => (
                                <LevelCard key={opt.value} value={opt.value} selected={data.level_akses} onSelect={v => setData('level_akses', v)} />
                            ))}
                        </div>
                    </FormField>
                    <div className="flex gap-2 justify-end pt-2 border-t border-gray-100 mt-4">
                        <button type="button" onClick={() => setShowModal(false)} className="btn-secondary text-xs px-4 h-9">Batal</button>
                        <button type="submit" disabled={processing} className="btn-primary text-xs px-5 h-9">
                            {processing ? 'Menyimpan...' : editData ? 'Simpan Perubahan' : 'Tambah Jabatan'}
                        </button>
                    </div>
                </form>
            </Modal>

            <ConfirmDialog show={showDelete} onClose={() => setShowDelete(false)} onConfirm={handleDelete}
                title="Hapus Jabatan?" confirmLabel="Ya, Hapus"
                message={`Jabatan "${deleteTarget?.nama_jabatan}" akan dihapus. Pastikan tidak ada pegawai dengan jabatan ini.`} />
        </AdminLayout>
    );
}
