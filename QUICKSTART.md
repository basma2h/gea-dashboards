# دليل البدء السريع | Quick Start Guide

## النشر على Bitbucket في 5 دقائق
## Deploy to Bitbucket in 5 Minutes

---

### الخطوة 1: إنشاء مستودع Bitbucket
1. اذهب إلى https://bitbucket.org
2. Create > Repository
3. اسم المستودع: `gea-dashboards`
4. Private repository
5. Create repository

---

### الخطوة 2: دفع الكود إلى Bitbucket

افتح Terminal في مجلد المشروع:

```bash
# تهيئة Git
git init
git add .
git commit -m "Initial commit"

# ربط بـ Bitbucket (استبدل YOUR_USERNAME و YOUR_WORKSPACE)
git remote add origin https://YOUR_USERNAME@bitbucket.org/YOUR_WORKSPACE/gea-dashboards.git

# دفع الكود
git push -u origin main
```

> سيطلب منك Username و App Password
> أنشئ App Password من: Bitbucket Settings > App passwords

---

### الخطوة 3: إعداد Netlify (اختياري للنشر التلقائي)

#### الطريقة السريعة (بدون Pipelines):

```bash
# تثبيت Netlify CLI
npm install -g netlify-cli

# تسجيل الدخول
netlify login

# بناء المشروع
npm run build

# النشر
netlify deploy --prod --dir=dist
```

#### الطريقة التلقائية (مع Bitbucket Pipelines):

1. أنشئ حساب على https://netlify.com
2. Deploy موقع يدوياً أولاً (اسحب مجلد `dist`)
3. احصل على:
   - Site ID من: Site Settings > General
   - Access Token من: User Settings > Applications > Personal access tokens

4. في Bitbucket:
   - Repository Settings > Pipelines > Settings (فعّل)
   - Repository variables > أضف:
     - `NETLIFY_AUTH_TOKEN` = التوكن
     - `NETLIFY_SITE_ID` = معرف الموقع

5. Push أي تعديل:
```bash
git add .
git commit -m "Enable auto deployment"
git push
```

✅ النشر التلقائي جاهز!

---

### الخطوة 4: اختبار الموقع محلياً

```bash
# تثبيت
npm install

# تشغيل بيئة التطوير
npm run dev

# بناء للإنتاج
npm run build

# معاينة البناء
npm run preview
```

افتح المتصفح على: http://localhost:3000

---

## الأوامر المفيدة | Useful Commands

```bash
# تحديث التبعيات
npm update

# تنظيف المشروع
rm -rf node_modules dist
npm install

# اختبار البناء
npm run build && npm run preview

# إضافة تبعية جديدة
npm install package-name

# تحديث تبعية
npm install package-name@latest
```

---

## الروابط المهمة | Important Links

- 📦 Bitbucket: https://bitbucket.org
- 🚀 Netlify: https://netlify.com
- ⚡ Vite Docs: https://vitejs.dev
- ⚛️ React Docs: https://react.dev
- 🎨 Tailwind CSS: https://tailwindcss.com

---

## المساعدة | Need Help?

راجع الملفات التالية:
- `README.md` - دليل كامل للمشروع
- `DEPLOYMENT.md` - دليل النشر التفصيلي

---

**جاهز للبدء! 🚀**
