# е-Үнэлгээ — Вебсайт

AI-д тулгуурласан машины ослын гэмтэл үнэлгээний систем.

## Технологи
- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Axios** — Backend API холболт

## Локал ажиллуулах

```bash
# .env.local файл үүсгэх
cp .env.example .env.local
# NEXT_PUBLIC_API_URL-г тохируулна (backend URL)

npm install
npm run dev
```

## Vercel-д deploy хийх

### 1. GitHub-д push хийх
```bash
git init
git add .
git commit -m "initial commit"
git remote add origin https://github.com/YOUR_USER/e-unelgee-web.git
git push -u origin main
```

### 2. Vercel дээр import хийх
1. https://vercel.com/new хаягаар орно
2. GitHub repo-г сонгоно
3. **Environment Variables** хэсэгт нэмнэ:
   - `NEXT_PUBLIC_API_URL` = `https://YOUR_BACKEND_URL/api/v1`
4. **Deploy** дарна

### 3. Backend CORS тохиргоо
Backend `.env` файлд:
```
CORS_ORIGINS=https://your-vercel-domain.vercel.app
```

## Хуудасны бүтэц
- `/` — Landing page
- `/login` — Нэвтрэх хуудас
- `/dashboard` — Үндсэн dashboard
- `/dashboard/claims` — Claim жагсаалт
- `/dashboard/vehicles` — Тээвэр хэрэгсэл
- `/dashboard/admin` — Admin panel (зөвхөн admin/adjuster)

## Backend API
Backend `/api/v1` дээрх endpoint-уудтай холбогдоно:
- `POST /auth/login` — Нэвтрэх
- `GET /claims` — Claim жагсаалт
- `GET /vehicles` — Машин жагсаалт
- `GET /admin/stats` — Admin статистик
- болон бусад...
