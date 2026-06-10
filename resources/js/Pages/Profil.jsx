import React, { useState } from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import AppLayout from '@/Layouts/AppLayout';
import { FormField, Input, Textarea, Alert, Badge } from '@/Components/UI';

function ProfilContent({ flash = {} }) {
    const { auth } = usePage().props;
    const user = auth.user;
    const [tab, setTab]   = useState('profil');
    const [alert, setAlert] = useState(flash.success ? { type: 'success', message: flash.success } : null);

    const pegawai = user || {};

    const profileForm = useForm({
        nama:          pegawai.nama || '',
        nip:           pegawai.nip  || '',
        tempat_lahir:  pegawai.tempat_lahir  || '',
        tanggal_lahir: pegawai.tanggal_lahir || '',
        alamat:        pegawai.alamat || '',
    });

    const passwordForm = useForm({
        current_password:      '',
        password:              '',
        password_confirmation: '',
    });

    const handleProfileSubmit = (e) => {
        e.preventDefault();
        profileForm.put(route('profil.update'), {
            onSuccess: () => setAlert({ type: 'success', message: 'Profil berhasil diperbarui.' }),
        });
    };

    const handlePasswordSubmit = (e) => {
        e.preventDefault();
        passwordForm.put(route('profil.password'), {
            onSuccess: () => { passwordForm.reset(); setAlert({ type: 'success', message: 'Password berhasil diubah.' }); },
        });
    };

    const initials = (pegawai.nama || 'U').split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();

    return (
        <div className="max-w-2xl mx-auto">
            <Alert type={alert?.type} message={alert?.message} onDismiss={() => setAlert(null)} />

            {/* Profile card */}
            <div className="govplan-card mb-4 flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-navy/10 flex items-center justify-center text-navy text-xl font-semibold flex-shrink-0">
                    {initials}
                </div>
                <div>
                    <h2 className="font-semibold text-gray-900">{pegawai.nama}</h2>
                    <p className="text-xs text-gray-500">{pegawai.email}</p>
                    <div className="flex items-center gap-2 mt-1">
                        {pegawai.jabatan && <Badge variant={pegawai.level_akses}>{pegawai.jabatan.nama}</Badge>}
                        {pegawai.bidang  && <span className="text-xs text-gray-400">· {pegawai.bidang.nama}</span>}
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 mb-4 bg-gray-100 p-1 rounded-lg w-fit">
                {[['profil','Data Profil'],['password','Ganti Password']].map(([t, label]) => (
                    <button key={t} onClick={() => setTab(t)}
                        className={`text-xs px-4 h-8 rounded-md font-medium transition ${tab === t ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}>
                        {label}
                    </button>
                ))}
            </div>

            {tab === 'profil' ? (
                <div className="govplan-card">
                    <h3 className="text-sm font-medium text-gray-900 mb-4">Data Diri</h3>
                    <form onSubmit={handleProfileSubmit}>
                        <div className="grid grid-cols-2 gap-x-4">
                            <FormField label="Nama Lengkap" required error={profileForm.errors.nama}>
                                <Input value={profileForm.data.nama} onChange={e => profileForm.setData('nama', e.target.value)} error={profileForm.errors.nama} />
                            </FormField>
                            <FormField label="NIP" error={profileForm.errors.nip}>
                                <Input value={profileForm.data.nip} onChange={e => profileForm.setData('nip', e.target.value)} error={profileForm.errors.nip} />
                            </FormField>
                            <FormField label="Tempat Lahir" error={profileForm.errors.tempat_lahir}>
                                <Input value={profileForm.data.tempat_lahir} onChange={e => profileForm.setData('tempat_lahir', e.target.value)} error={profileForm.errors.tempat_lahir} />
                            </FormField>
                            <FormField label="Tanggal Lahir" error={profileForm.errors.tanggal_lahir}>
                                <Input type="date" value={profileForm.data.tanggal_lahir} onChange={e => profileForm.setData('tanggal_lahir', e.target.value)} error={profileForm.errors.tanggal_lahir} />
                            </FormField>
                        </div>
                        <FormField label="Alamat" error={profileForm.errors.alamat}>
                            <Textarea value={profileForm.data.alamat} onChange={e => profileForm.setData('alamat', e.target.value)} rows={3} error={profileForm.errors.alamat} />
                        </FormField>

                        <div className="pt-2 border-t border-gray-100 mt-2 flex justify-end">
                            <button type="submit" disabled={profileForm.processing} className="btn-primary text-xs px-5 h-9">
                                {profileForm.processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                            </button>
                        </div>
                    </form>
                </div>
            ) : (
                <div className="govplan-card">
                    <h3 className="text-sm font-medium text-gray-900 mb-4">Ubah Password</h3>
                    <form onSubmit={handlePasswordSubmit}>
                        <FormField label="Password Saat Ini" required error={passwordForm.errors.current_password}>
                            <Input type="password" value={passwordForm.data.current_password}
                                onChange={e => passwordForm.setData('current_password', e.target.value)}
                                placeholder="••••••••" error={passwordForm.errors.current_password} />
                        </FormField>
                        <FormField label="Password Baru" required error={passwordForm.errors.password}>
                            <Input type="password" value={passwordForm.data.password}
                                onChange={e => passwordForm.setData('password', e.target.value)}
                                placeholder="Minimal 8 karakter" error={passwordForm.errors.password} />
                        </FormField>
                        <FormField label="Konfirmasi Password Baru" required error={passwordForm.errors.password_confirmation}>
                            <Input type="password" value={passwordForm.data.password_confirmation}
                                onChange={e => passwordForm.setData('password_confirmation', e.target.value)}
                                placeholder="Ulangi password baru" error={passwordForm.errors.password_confirmation} />
                        </FormField>
                        <div className="pt-2 border-t border-gray-100 mt-2 flex justify-end">
                            <button type="submit" disabled={passwordForm.processing} className="btn-primary text-xs px-5 h-9">
                                {passwordForm.processing ? 'Memproses...' : 'Ubah Password'}
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}

export default function Profil({ flash = {} }) {
    const { auth } = usePage().props;
    const level = auth?.user?.level_akses || 'Staf';

    const Layout = level === 'Admin' ? AdminLayout : AppLayout;

    return (
        <Layout title="Profil Saya" breadcrumbs={[{ label: 'Profil Saya' }]}>
            <Head title="Profil Saya" />
            <ProfilContent flash={flash} />
        </Layout>
    );
}
