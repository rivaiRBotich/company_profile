# Binary Tech Nusantara — Company Profile (Nuxt 3 + Laravel API)

## 1. Backend (Laravel 11/12)
```bash
composer create-project laravel/laravel backend-api
cd backend-api
php artisan install:api            # aktifkan routes/api.php
```
Salin isi folder `backend/` ke project Laravel (timpa `routes/api.php`), lalu:
```bash
# atur DB_* di .env, kemudian:
php artisan migrate
php artisan db:seed --class=ProjectSeeder
php artisan config:publish cors    # edit config/cors.php: 'allowed_origins' => ['http://localhost:3000']
php artisan serve                  # http://localhost:8000
```
Endpoint: `GET /api/projects`, `GET /api/projects/{slug}`, `POST /api/contact`

## 2. Frontend (Nuxt 3)
```bash
cd frontend
cp .env.example .env
npm install
npm run dev                        # http://localhost:3000
```
Jika API Laravel belum aktif, web tetap tampil memakai data cadangan di `data/projects.ts`.

## Yang perlu diganti
- Angka statistik, email, WhatsApp, alamat di `pages/index.vue`
- Warna brand di `tailwind.config.ts`
- Tambah/ubah project di seeder (atau buat panel admin, mis. Filament)
