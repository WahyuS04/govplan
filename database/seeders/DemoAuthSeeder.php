<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

/**
 * Seeder ini memperbaiki password user demo agar bisa login.
 * Jalankan: php artisan db:seed --class=DemoAuthSeeder
 *
 * Kredensial login:
 *   admin@instansi.go.id   / admin123
 *   kabid@instansi.go.id   / kabid123
 *   kabadan@instansi.go.id / kabadan123
 *   staf@instansi.go.id    / staf123
 */
class DemoAuthSeeder extends Seeder
{
    public function run(): void
    {
        $users = [
            ['email' => 'admin@instansi.go.id',   'password' => 'admin123'],
            ['email' => 'kabid@instansi.go.id',   'password' => 'kabid123'],
            ['email' => 'kabadan@instansi.go.id', 'password' => 'kabadan123'],
            ['email' => 'staf@instansi.go.id',    'password' => 'staf123'],
        ];

        foreach ($users as $u) {
            DB::table('users')
                ->where('email', $u['email'])
                ->update(['password' => Hash::make($u['password'])]);
        }

        $this->command->info('Password demo berhasil diperbarui.');
    }
}
