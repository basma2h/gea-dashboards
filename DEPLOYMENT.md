# دليل النشر على Bitbucket وNetlify
## Bitbucket & Netlify Deployment Guide

---

## الجزء الأول: إعداد مستودع Bitbucket
## Part 1: Setting up Bitbucket Repository

### الخطوة 1: إنشاء مستودع على Bitbucket

1. سجل دخول على [bitbucket.org](https://bitbucket.org)
2. اضغط على "Create" > "Repository"
3. املأ البيانات:
   - **Repository name**: `gea-dashboards`
   - **Access level**: Private (خاص)
   - **Include a README?**: No (لديك README بالفعل)
   - **Include .gitignore?**: No (لديك .gitignore بالفعل)
4. اضغط "Create repository"

### الخطوة 2: ربط المشروع المحلي بـ Bitbucket

افتح Terminal في مجلد المشروع وقم بتنفيذ:

```bash
cd gea-dashboards

# تهيئة Git
git init

# إضافة جميع الملفات
git add .

# أول commit
git commit -m "Initial commit: GEA Investment Incentives Dashboards"

# ربط بمستودع Bitbucket (استبدل USERNAME و WORKSPACE)
git remote add origin https://USERNAME@bitbucket.org/WORKSPACE/gea-dashboards.git

# دفع الكود
git push -u origin main
```

> **ملاحظة**: إذا طلب منك إنشاء app password:
> 1. اذهب إلى Bitbucket Settings > App passwords
> 2. أنشئ app password جديدة مع صلاحيات Repository (write)
> 3. استخدمها بدلاً من كلمة المرور العادية

---

## الجزء الثاني: إعداد النشر على Netlify
## Part 2: Setting up Netlify Deployment

### الخطوة 1: إنشاء حساب Netlify

1. اذهب إلى [netlify.com](https://netlify.com)
2. سجل دخول باستخدام GitHub/GitLab أو بريد إلكتروني
3. قم بتأكيد البريد الإلكتروني

### الخطوة 2: إنشاء موقع Netlify جديد

#### الطريقة الأولى: النشر اليدوي الأولي (موصى بها)

1. بناء المشروع محلياً:
```bash
npm install
npm run build
```

2. في لوحة تحكم Netlify:
   - اضغط "Add new site" > "Deploy manually"
   - اسحب مجلد `dist` إلى المنطقة المخصصة
   - انتظر حتى يكتمل النشر

3. احصل على معلومات الموقع:
   - اذهب إلى Site Settings > General
   - احفظ **Site ID** (مثل: `a1b2c3d4-e5f6-7890-abcd-ef1234567890`)
   - اختر اسم مميز للموقع (Site name)

#### الطريقة الثانية: الربط مع Git مباشرة

1. في Netlify: "Add new site" > "Import an existing project"
2. اختر "Bitbucket"
3. صرّح لـ Netlify بالوصول لحسابك
4. اختر مستودع `gea-dashboards`
5. أعدادات البناء:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Base directory**: (اتركه فارغاً)
6. اضغط "Deploy site"

### الخطوة 3: الحصول على Access Token

1. في Netlify، اذهب إلى:
   - User Settings (أعلى يمين) > Applications
   - قسم "Personal access tokens"
2. اضغط "New access token"
3. اكتب اسم مميز مثل: `Bitbucket Pipelines - GEA Dashboards`
4. اضغط "Generate token"
5. **احفظ التوكن فوراً** (لن يظهر مرة أخرى!)

---

## الجزء الثالث: إعداد Bitbucket Pipelines
## Part 3: Setting up Bitbucket Pipelines

### الخطوة 1: تفعيل Pipelines

1. في مستودع Bitbucket، اذهب إلى:
   - Repository Settings > Pipelines > Settings
2. فعّل Pipelines بتحريك المفتاح

### الخطوة 2: إضافة المتغيرات السرية

1. اذهب إلى Repository Settings > Pipelines > Repository variables
2. أضف المتغيرات التالية:

| Variable Name | Value | Secured? |
|--------------|-------|----------|
| `NETLIFY_AUTH_TOKEN` | التوكن من الخطوة 3 أعلاه | ✅ Yes |
| `NETLIFY_SITE_ID` | معرف الموقع من الخطوة 2 | ✅ Yes |

> **مهم**: تأكد من تفعيل خيار "Secured" لكلا المتغيرين!

### الخطوة 3: التأكد من ملف bitbucket-pipelines.yml

الملف موجود بالفعل في المشروع. تأكد من محتواه:

```yaml
image: node:18

pipelines:
  branches:
    main:
      - step:
          name: Build
          caches:
            - node
          script:
            - npm install
            - npm run build
          artifacts:
            - dist/**
      
      - step:
          name: Deploy to Netlify
          deployment: production
          script:
            - pipe: netlify/netlify-deploy:1.0.0
              variables:
                NETLIFY_AUTH_TOKEN: $NETLIFY_AUTH_TOKEN
                NETLIFY_SITE_ID: $NETLIFY_SITE_ID
                PRODUCTION: 'true'
                BUILD_DIR: 'dist'
```

---

## الجزء الرابع: النشر التلقائي
## Part 4: Automatic Deployment

### اختبار النشر التلقائي

1. قم بأي تعديل بسيط في المشروع، مثل:
```bash
# تعديل README
echo "Test deployment" >> README.md

# Commit و Push
git add .
git commit -m "Test automatic deployment"
git push origin main
```

2. راقب التقدم:
   - اذهب إلى Bitbucket > Repository > Pipelines
   - شاهد خطوات البناء والنشر
   - انتظر حتى تكتمل جميع الخطوات بنجاح ✅

3. تحقق من الموقع:
   - افتح رابط موقع Netlify
   - تأكد من ظهور التحديثات

### سير العمل التلقائي

بعد الإعداد، كل ما عليك فعله:

```bash
# إجراء تعديلات
# ...

# Commit التعديلات
git add .
git commit -m "وصف التعديلات"

# Push للمستودع
git push origin main
```

سيتم تلقائياً:
1. ✅ تشغيل Bitbucket Pipeline
2. ✅ بناء المشروع (npm install & npm run build)
3. ✅ النشر على Netlify
4. ✅ تحديث الموقع المباشر

---

## الجزء الخامس: النشر على بيئات مختلفة
## Part 5: Multi-Environment Deployment

### إنشاء بيئة Staging (اختياري)

1. أنشئ موقع Netlify منفصل للـ Staging
2. احصل على Site ID الخاص به
3. أضف متغير جديد في Bitbucket:
   - `NETLIFY_STAGING_SITE_ID`

4. أنشئ فرع `develop`:
```bash
git checkout -b develop
git push origin develop
```

الآن:
- Push إلى `main` = نشر للإنتاج (Production)
- Push إلى `develop` = نشر للتجريب (Staging)

---

## الجزء السادس: إعدادات Netlify المتقدمة
## Part 6: Advanced Netlify Settings

### إعداد Domain مخصص

1. في Netlify: Site Settings > Domain management
2. اضغط "Add custom domain"
3. أدخل النطاق (مثل: `dashboards.gea.gov.sa`)
4. اتبع التعليمات لإعداد DNS

### تفعيل HTTPS

- Netlify يوفر HTTPS تلقائياً
- للنطاقات المخصصة، سيتم إصدار شهادة SSL مجاناً

### إعدادات الأداء

في `netlify.toml` (أنشئ الملف في جذر المشروع):

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[build.environment]
  NODE_VERSION = "18"

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
```

---

## استكشاف الأخطاء
## Troubleshooting

### مشكلة: Pipeline فشل في Build

**الحل**:
```bash
# اختبر البناء محلياً
npm install
npm run build

# إذا نجح محلياً، تحقق من:
# 1. إصدار Node.js في bitbucket-pipelines.yml
# 2. أن جميع dependencies في package.json
```

### مشكلة: Pipeline نجح لكن الموقع لم يتحدث

**الحل**:
1. تحقق من Netlify Deploys log
2. تأكد من `NETLIFY_SITE_ID` صحيح
3. تأكد من `BUILD_DIR: 'dist'` في pipelines

### مشكلة: 404 على Routes

**الحل**: أضف ملف `public/_redirects`:
```
/*    /index.html   200
```

أو في `netlify.toml`:
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

## الخلاصة
## Summary

بعد إكمال جميع الخطوات:

✅ المشروع على Bitbucket  
✅ Pipelines مفعّل وجاهز  
✅ النشر التلقائي على Netlify يعمل  
✅ كل push إلى `main` ينشر الموقع تلقائياً  
✅ الموقع متاح على: `https://your-site-name.netlify.app`

**الخطوة التالية**: شارك الرابط مع فريقك واستمتع بالنشر التلقائي! 🎉

---

**آخر تحديث**: فبراير 2026  
**الإصدار**: 1.0
