# 🚀 Deploy заавар — е-Үнэлгээ Вебсайт

## 1. Environment Variables тайлбар

### Яг юу гэсэн үг вэ?

| Variable | Заавал эсэх | Тайлбар |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | ✅ Заавал | Backend-ийн бүрэн URL + `/api/v1` |
| `NEXT_PUBLIC_BACKEND_BASE_URL` | ⬜ Нэмэлт | Зураг, файлын суурь URL. Тохируулаагүй бол API_URL-с автоматаар гаргана |
| `NEXT_PUBLIC_APP_NAME` | ⬜ Нэмэлт | Хэрэглэгчид харагдах апп нэр |
| `NEXT_PUBLIC_APP_VERSION` | ⬜ Нэмэлт | Апп-ийн хувилбар |
| `NEXT_PUBLIC_API_TIMEOUT` | ⬜ Нэмэлт | API хүсэлтийн timeout (ms). Default: 30000 |
| `NEXT_PUBLIC_ENABLE_ADMIN_PANEL` | ⬜ Нэмэлт | Admin panel идэвхтэй эсэх. Default: true |
| `NEXT_PUBLIC_ENABLE_FRAUD_DETECTION` | ⬜ Нэмэлт | Fraud detection. Default: true |

> **Анхаарал:** `NEXT_PUBLIC_` угтвартай variables нь browser дотор харагддаг.
> Нууц мэдээлэл (API key, database password гэх мэт) **огт** оруулж болохгүй!

---

## 2. Орчин тус бүрийн тохиргоо

### 📍 Локал хөгжүүлэлт

```bash
# .env.local файл үүсгэх
cp .env.example .env.local
```

`.env.local` дотор:
```env
# Backend дээрх IP хаягийг өөрийнхөөр солино
# Mac/Linux: ifconfig | grep "inet "
# Windows:   ipconfig | findstr IPv4
NEXT_PUBLIC_API_URL=http://192.168.1.100:3000/api/v1
NEXT_PUBLIC_BACKEND_BASE_URL=http://192.168.1.100:3000
```

```bash
npm run dev
# http://localhost:3000 дээр ажиллана
```

### 🐳 Docker Compose (локал)

Backend docker-compose.yml дотор frontend нэмэх бол:
```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api/v1
NEXT_PUBLIC_BACKEND_BASE_URL=http://localhost:3000
```

### ☁️ Vercel + Railway/Render backend

**Крок 1:** Backend-г Railway/Render/VPS дээр deploy хийнэ

**Крок 2:** Backend `.env` дотор CORS нэмнэ:
```env
CORS_ORIGINS=https://e-unelgee.vercel.app,https://www.e-unelgee.mn
```

**Крок 3:** Vercel дээр Environment Variables тохируулна:
```
NEXT_PUBLIC_API_URL           = https://api.e-unelgee.mn/api/v1
NEXT_PUBLIC_BACKEND_BASE_URL  = https://api.e-unelgee.mn
```

---

## 3. Vercel дээр deploy хийх алхамууд

### GitHub-д push хийх
```bash
git init
git add .
git commit -m "е-Үнэлгээ вебсайт"
git branch -M main
git remote add origin https://github.com/ТАНЫ_USERNAME/e-unelgee-web.git
git push -u origin main
```

### Vercel дээр import хийх
1. **https://vercel.com/new** → "Import Git Repository"
2. GitHub account холбоно
3. `e-unelgee-web` repo сонгоно
4. **Environment Variables** хэсэгт:
   ```
   NEXT_PUBLIC_API_URL          → https://ТАНЫ-BACKEND.railway.app/api/v1
   NEXT_PUBLIC_BACKEND_BASE_URL → https://ТАНЫ-BACKEND.railway.app
   ```
5. **Deploy** дарна
6. Автоматаар `https://e-unelgee-web.vercel.app` URL үүснэ

### Custom domain тохируулах (сонголтоор)
Vercel → Project → Settings → Domains → `e-unelgee.mn` нэмнэ

---

## 4. Backend CORS тохиргоо (чухал!)

Backend дээр `CORS_ORIGINS` дотор вебсайтынхаа domain-г нэмэхгүй бол
API дуудлага **бүгд хаагдана**.

Backend `.env`:
```env
# Таслалаар тусгаарлаж олон domain нэмж болно
CORS_ORIGINS=https://e-unelgee-web.vercel.app,https://e-unelgee.mn
```

Backend `accident-assessment-backend/src/main.ts` дотор:
```typescript
const rawOrigins = configService.get<string>('CORS_ORIGINS', '');
const allowedOrigins = rawOrigins.split(',').map(o => o.trim()).filter(Boolean);
app.enableCors({ origin: allowedOrigins, credentials: true });
```

---

## 5. Шалгах checklist

Deploy хийсний дараа доорх зүйлсийг шалгана:

- [ ] `https://ТАНЫ-SITE.vercel.app` хуудас нээгддэг үү?
- [ ] `/login` дээр нэвтэрч чадаж байна уу?
- [ ] `/dashboard` дээр claim-үүд харагддаг уу?
- [ ] Browser DevTools → Network tab → API хүсэлтүүд 200 буцааж байна уу?
- [ ] Browser DevTools → Console → CORS алдаа байна уу?

### Нийтлэг алдаа

**CORS error:** Backend `CORS_ORIGINS` дотор вебсайтын URL нэмэгдсэн эсэхийг шалгана  
**401 Unauthorized:** Token хадгалагдаагүй, дахин нэвтэрнэ  
**net::ERR_CONNECTION_REFUSED:** Backend ажиллахгүй байна, URL шалгана  
**404 /api/v1/...:** `NEXT_PUBLIC_API_URL` буруу тохируулсан байна  
