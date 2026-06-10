import React, { useState, useEffect } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Modal, ConfirmDialog, FormField, Input, Select, Textarea, Badge, Alert, EmptyState, SearchInput, ActionBtn, Pagination } from '@/Components/UI';

function AvatarInitials({ nama, id }) {
    const inits = (nama || '?').split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
    const palettes = [
        'bg-blue-100 text-blue-700','bg-teal-100 text-teal-700',
        'bg-amber-100 text-amber-700','bg-purple-100 text-purple-700',
        'bg-rose-100 text-rose-700','bg-indigo-100 text-indigo-700',
    ];
    return (
        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-medium flex-shrink-0 ${palettes[id % 6]}`}>
            {inits}
        </div>
    );
}

export default function Pegawai({ pegawai, bidangList = [], jabatanList = [], pegawaiList = [], flash = {} }) {
    const [showModal, setShowModal]     = useState(false);
    const [showDelete, setShowDelete]   = useState(false);
    const [showDetail, setShowDetail]   = useState(false);
    const [editData, setEditData]       = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [detailData, setDetailData]   = useState(null);
    const [search, setSearch]           = useState('');
    const [filterDept, setFilterDept]   = useState('');
    const [alert, setAlert]             = useState(flash.success ? { type: 'success', message: flash.success } : null);

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        nip: '', nama: '', email: '', password: '',
        tempat_lahir: '', tanggal_lahir: '', alamat: '',
        id_bidang: '', id_jabatan: '', id_pimpinan: '',
    });

    useEffect(() => {
        if (alert) { const t = setTimeout(() => setAlert(null), 4000); return () => clearTimeout(t); }
    }, [alert]);

    const openCreate = () => { reset(); clearErrors(); setEditData(null); setShowModal(true); };

    const openEdit = (p) => {
        setData({
            nip: p.nip || '', nama: p.nama, email: p.email,
            password: '',
            tempat_lahir: p.tempat_lahir || '', tanggal_lahir: p.tanggal_lahir || '', alamat: p.alamat || '',
            id_bidang: p.id_bidang ? String(p.id_bidang) : '',
            id_jabatan: p.id_jabatan ? String(p.id_jabatan) : '',
            id_pimpinan: p.id_pimpinan ? String(p.id_pimpinan) : '',
        });
        clearErrors(); setEditData(p); setShowModal(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editData) {
            put(route('admin.pegawai.update', editData.id), {
                onSuccess: () => { setShowModal(false); setAlert({ type: 'success', message: 'Data pegawai berhasil diperbarui.' }); },
            });
        } else {
            post(route('admin.pegawai.store'), {
                onSuccess: () => { setShowModal(false); reset(); setAlert({ type: 'success', message: 'Pegawai berhasil didaftarkan.' }); },
            });
        }
    };

    const handleDelete = () => {
        router.delete(route('admin.pegawai.destroy', deleteTarget.id), {
            onSuccess: () => { setShowDelete(false); setAlert({ type: 'success', message: 'Pegawai berhasil dihapus.' }); },
        });
    };

    const filtered = (pegawai?.data || []).filter(p => {
        const matchSearch = p.nama.toLowerCase().includes(search.toLowerCase()) ||
            (p.nip || '').includes(search) || (p.email || '').toLowerCase().includes(search.toLowerCase());
        const matchDept = !filterDept || String(p.id_bidang) === filterDept;
        return matchSearch && matchDept;
    });

    return (
        <AdminLayout title="Manajemen Pegawai" breadcrumbs={[{ label: 'Pegawai' }]}>
            <Head title="Manajemen Pegawai" />
            <Alert type={alert?.type} message={alert?.message} onDismiss={() => setAlert(null)} />

            <div className="flex items-center justify-between mb-4">
                <div>
                    <h2 className="text-sm font-medium text-gray-900">Daftar Pegawai</h2>
                    <p className="text-xs text-gray-500 mt-0.5">{pegawai?.total || 0} pegawai terdaftar</p>
                </div>
                <button onClick={openCreate} className="btn-primary text-xs px-4 h-9 flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Tambah Pegawai
                </button>
            </div>

            <div className="govplan-card">
                <div className="flex flex-wrap gap-2 mb-4">
                    <div className="flex-1 min-w-48">
                        <SearchInput value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari nama, NIP, email..." />
                    </div>
                    <select value={filterDept} onChange={e => setFilterDept(e.target.value)} className="govplan-input h-9 text-sm w-44">
                        <option value="">Semua Bidang</option>
                        {bidangList.map(d => <option key={d.id} value={d.id}>{d.nama}</option>)}
                    </select>
                    <span className="text-xs text-gray-400 self-center">{filtered.length} hasil</span>
                </div>

                {filtered.length === 0 ? (
                    <EmptyState title="Belum ada pegawai" message="Daftarkan pegawai pertama untuk memulai."
                        action={<button onClick={openCreate} className="btn-primary text-xs px-4 h-9">Tambah Pegawai</button>} />
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-gray-100">
                                    <th className="text-left text-xs text-gray-500 font-medium py-2.5 pr-4">Pegawai</th>
                                    <th className="text-left text-xs text-gray-500 font-medium py-2.5 pr-4">NIP</th>
                                    <th className="text-left text-xs text-gray-500 font-medium py-2.5 pr-4">Bidang</th>
                                    <th className="text-left text-xs text-gray-500 font-medium py-2.5 pr-4">Jabatan</th>
                                    <th className="text-left text-xs text-gray-500 font-medium py-2.5 pr-4">Atasan</th>
                                    <th className="text-left text-xs text-gray-500 font-medium py-2.5 pr-4">Status</th>
                                    <th className="text-left text-xs text-gray-500 font-medium py-2.5">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map(p => (
                                    <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                                        <td className="py-3 pr-4">
                                            <div className="flex items-center gap-2.5">
                                                <AvatarInitials nama={p.nama} id={p.id} />
                                                <div>
                                                    <p className="text-xs font-medium text-gray-800">{p.nama}</p>
                                                    <p className="text-[10px] text-gray-400">{p.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-3 pr-4">
                                            <code className="text-[11px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">{p.nip || '—'}</code>
                                        </td>
                                        <td className="py-3 pr-4 text-xs text-gray-600">{p.bidang?.nama || '—'}</td>
                                        <td className="py-3 pr-4">
                                            <p className="text-xs text-gray-700">{p.jabatan?.nama || '—'}</p>
                                            {p.jabatan && <Badge variant={p.jabatan.level_akses}>{p.jabatan.level_akses}</Badge>}
                                        </td>
                                        <td className="py-3 pr-4 text-xs text-gray-500">{p.atasan?.nama || '—'}</td>
                                        <td className="py-3 pr-4">
                                            <Badge variant={p.status_aktif ? 'aktif' : 'nonaktif'}>{p.status_aktif ? 'Aktif' : 'Nonaktif'}</Badge>
                                        </td>
                                        <td className="py-3">
                                            <div className="flex items-center gap-1">
                                                <ActionBtn variant="view"   onClick={() => { setDetailData(p); setShowDetail(true); }} title="Detail" />
                                                <ActionBtn variant="edit"   onClick={() => openEdit(p)} title="Edit" />
                                                <ActionBtn variant="delete" onClick={() => { setDeleteTarget(p); setShowDelete(true); }} title="Hapus" />
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                <Pagination links={pegawai?.links} />
            </div>

            {/* Modal Form */}
            <Modal show={showModal} onClose={() => setShowModal(false)}
                title={editData ? `Edit Pegawai: ${editData.nama}` : 'Tambah Pegawai Baru'} size="lg">
                <form onSubmit={handleSubmit}>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-3">Data Pribadi</p>
                    <div className="grid grid-cols-2 gap-x-4">
                        <FormField label="Nama Lengkap" required error={errors.nama}>
                            <Input value={data.nama} onChange={e => setData('nama', e.target.value)} placeholder="Nama sesuai KTP" error={errors.nama} autoFocus />
                        </FormField>
                        <FormField label="NIP" error={errors.nip} hint="Nomor Induk Pegawai (opsional)">
                            <Input value={data.nip} onChange={e => setData('nip', e.target.value)} placeholder="198801012010011001" error={errors.nip} />
                        </FormField>
                        <FormField label="Tempat Lahir" error={errors.tempat_lahir}>
                            <Input value={data.tempat_lahir} onChange={e => setData('tempat_lahir', e.target.value)} placeholder="Jakarta" error={errors.tempat_lahir} />
                        </FormField>
                        <FormField label="Tanggal Lahir" error={errors.tanggal_lahir}>
                            <Input type="date" value={data.tanggal_lahir} onChange={e => setData('tanggal_lahir', e.target.value)} error={errors.tanggal_lahir} />
                        </FormField>
                    </div>
                    <FormField label="Alamat" error={errors.alamat}>
                        <Textarea value={data.alamat} onChange={e => setData('alamat', e.target.value)} placeholder="Alamat lengkap..." error={errors.alamat} rows={2} />
                    </FormField>

                    <div className="border-t border-gray-100 pt-4 mt-2">
                        <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-3">Akun & Akses</p>
                        <div className="grid grid-cols-2 gap-x-4">
                            <FormField label="Email" required error={errors.email}>
                                <Input type="email" value={data.email} onChange={e => setData('email', e.target.value)} placeholder="pegawai@instansi.go.id" error={errors.email} />
                            </FormField>
                            <FormField label={editData ? 'Password Baru (kosongkan jika tidak diubah)' : 'Password'} required={!editData} error={errors.password}>
                                <Input type="password" value={data.password} onChange={e => setData('password', e.target.value)} placeholder="••••••••" error={errors.password} />
                            </FormField>
                        </div>
                    </div>

                    <div className="border-t border-gray-100 pt-4 mt-2">
                        <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-3">Struktur Organisasi</p>
                        <div className="grid grid-cols-2 gap-x-4">
                            <FormField label="Bidang" error={errors.id_bidang}>
                                <Select value={data.id_bidang} onChange={e => setData('id_bidang', e.target.value)} error={errors.id_bidang}>
                                    <option value="">— Pilih Bidang —</option>
                                    {bidangList.map(d => <option key={d.id} value={d.id}>{d.nama}</option>)}
                                </Select>
                            </FormField>
                            <FormField label="Jabatan" required error={errors.id_jabatan}>
                                <Select value={data.id_jabatan} onChange={e => setData('id_jabatan', e.target.value)} error={errors.id_jabatan}>
                                    <option value="">— Pilih Jabatan —</option>
                                    {jabatanList.map(j => <option key={j.id} value={j.id}>{j.nama} ({j.level_akses})</option>)}
                                </Select>
                            </FormField>
                            <FormField label="Atasan Langsung (Pimpinan)" error={errors.id_pimpinan}>
                                <Select value={data.id_pimpinan} onChange={e => setData('id_pimpinan', e.target.value)} error={errors.id_pimpinan}>
                                    <option value="">— Tanpa Atasan —</option>
                                    {pegawaiList
                                        .filter(p => p.id !== editData?.id)
                                        .map(p => <option key={p.id} value={p.id}>{p.nama} ({p.jabatan?.nama || '-'})</option>)}
                                </Select>
                            </FormField>
                        </div>
                    </div>

                    <div className="flex gap-2 justify-end pt-3 border-t border-gray-100 mt-4">
                        <button type="button" onClick={() => setShowModal(false)} className="btn-secondary text-xs px-4 h-9">Batal</button>
                        <button type="submit" disabled={processing} className="btn-primary text-xs px-5 h-9">
                            {processing ? 'Menyimpan...' : editData ? 'Simpan Perubahan' : 'Daftarkan Pegawai'}
                        </button>
                    </div>
                </form>
            </Modal>

            {/* Modal Detail */}
            <Modal show={showDetail} onClose={() => setShowDetail(false)} title="Detail Pegawai" size="md">
                {detailData && (
                    <div className="space-y-3">
                        <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
                            <AvatarInitials nama={detailData.nama} id={detailData.id} />
                            <div>
                                <p className="font-medium text-gray-900 text-sm">{detailData.nama}</p>
                                <p className="text-xs text-gray-500">{detailData.email}</p>
                            </div>
                            <Badge variant={detailData.status_aktif ? 'aktif' : 'nonaktif'} className="ml-auto">
                                {detailData.status_aktif ? 'Aktif' : 'Nonaktif'}
                            </Badge>
                        </div>
                        {[
                            ['NIP', detailData.nip || '—'],
                            ['Tempat Lahir', detailData.tempat_lahir || '—'],
                            ['Tanggal Lahir', detailData.tanggal_lahir || '—'],
                            ['Alamat', detailData.alamat || '—'],
                            ['Bidang', detailData.bidang?.nama || '—'],
                            ['Jabatan', detailData.jabatan?.nama || '—'],
                            ['Level Akses', detailData.jabatan?.level_akses || '—'],
                            ['Atasan', detailData.atasan?.nama || '—'],
                        ].map(([k, v]) => (
                            <div key={k} className="flex justify-between text-sm">
                                <span className="text-gray-400 text-xs">{k}</span>
                                <span className="text-gray-800 text-xs font-medium text-right max-w-xs">{v}</span>
                            </div>
                        ))}
                        <div className="flex gap-2 justify-end pt-3 border-t border-gray-100">
                            <button onClick={() => { setShowDetail(false); openEdit(detailData); }} className="btn-primary text-xs px-4 h-9">Edit</button>
                            <button onClick={() => setShowDetail(false)} className="btn-secondary text-xs px-4 h-9">Tutup</button>
                        </div>
                    </div>
                )}
            </Modal>

            <ConfirmDialog show={showDelete} onClose={() => setShowDelete(false)} onConfirm={handleDelete}
                title="Hapus Pegawai?" confirmLabel="Ya, Hapus"
                message={`Data pegawai "${deleteTarget?.nama}" akan dihapus secara permanen.`} />
        </AdminLayout>
    );
}
