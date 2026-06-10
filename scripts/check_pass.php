<?php

require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\User;

$u = User::where('email', 'admin@instansi.go.id')->first();
if (! $u) {
    echo "NO_USER\n";
    exit(0);
}

echo password_verify('admin123', $u->password_hash) ? "PASS\n" : "FAIL\n";
