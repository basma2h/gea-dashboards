# هيكل المشروع | Project Structure

```
gea-dashboards/
│
├── 📁 public/                          # ملفات ثابتة | Static files
│   └── _redirects                      # إعادة توجيه Netlify | Netlify redirects
│
├── 📁 src/                             # الكود المصدري | Source code
│   ├── 📁 components/                  # مكونات React | React components
│   │   ├── GEAReportsDashboard.jsx    # لوحة التقارير | Reports dashboard
│   │   └── EvaluationCommitteeDashboard.jsx # لوحة التقييم | Evaluation dashboard
│   │
│   ├── App.jsx                         # المكون الرئيسي | Main component
│   ├── main.jsx                        # نقطة الدخول | Entry point
│   └── index.css                       # الأنماط الرئيسية | Main styles
│
├── 📄 index.html                       # HTML الرئيسي | Main HTML
│
├── 📄 package.json                     # التبعيات والسكريبتات | Dependencies & scripts
├── 📄 package-lock.json                # قفل التبعيات | Dependencies lock
│
├── ⚙️ vite.config.js                  # إعدادات Vite | Vite configuration
├── ⚙️ tailwind.config.js              # إعدادات Tailwind | Tailwind config
├── ⚙️ postcss.config.js               # إعدادات PostCSS | PostCSS config
├── ⚙️ netlify.toml                    # إعدادات Netlify | Netlify config
│
├── 🔧 bitbucket-pipelines.yml         # خط أنابيب Bitbucket | Bitbucket CI/CD
│
├── 📝 README.md                        # الدليل الشامل | Comprehensive guide
├── 📝 DEPLOYMENT.md                    # دليل النشر التفصيلي | Detailed deployment
├── 📝 QUICKSTART.md                    # البدء السريع | Quick start
├── 📝 CHANGELOG.md                     # سجل التغييرات | Changelog
├── 📝 PROJECT-STRUCTURE.md             # هذا الملف | This file
│
├── 📜 LICENSE                          # الترخيص | License
├── 🚫 .gitignore                       # ملفات Git المستبعدة | Git ignore
├── 📋 .env.example                     # قالب المتغيرات | Environment template
│
└── 🔨 setup.sh                         # سكريبت الإعداد | Setup script

📂 Generated during build:
├── node_modules/                       # تبعيات NPM (مستبعد من Git)
└── dist/                               # ملفات الإنتاج (مستبعد من Git)
```

---

## شرح المجلدات والملفات | Files & Folders Explanation

### 📁 public/
ملفات ثابتة يتم نسخها مباشرة إلى مجلد البناء بدون معالجة.
- `_redirects`: قواعد إعادة التوجيه لـ SPA routing على Netlify

### 📁 src/
الكود المصدري للتطبيق.

#### 📁 src/components/
مكونات React القابلة لإعادة الاستخدام:
- **GEAReportsDashboard.jsx**: لوحة التقارير والمتابعة
  - عرض KPIs والإحصائيات
  - تتبع القسائم والجولات
  - التقارير الدورية
  
- **EvaluationCommitteeDashboard.jsx**: لوحة اللجنة التقييمية
  - مراجعة الطلبات
  - نظام التقييم
  - الموافقة/الرفض

#### src/ (Root files)
- **App.jsx**: المكون الرئيسي مع React Router
- **main.jsx**: نقطة دخول التطبيق
- **index.css**: ملف Tailwind CSS الرئيسي

### ⚙️ Configuration Files

#### vite.config.js
إعدادات أداة البناء Vite:
- إعداد React plugin
- إعدادات Build
- إعدادات خادم التطوير

#### tailwind.config.js
إعدادات Tailwind CSS:
- خط Tajawal المخصص
- تكامل مع الملفات

#### postcss.config.js
معالج CSS:
- Tailwind CSS
- Autoprefixer للتوافق

#### netlify.toml
إعدادات استضافة Netlify:
- أوامر البناء
- Headers الأمان
- إعادة التوجيه

### 🔧 CI/CD

#### bitbucket-pipelines.yml
خط أنابيب البناء والنشر التلقائي:
- بناء المشروع
- النشر على Netlify
- بيئات مختلفة (production/staging)

### 📝 Documentation

#### README.md
دليل شامل يحتوي على:
- نظرة عامة
- تعليمات التثبيت
- الميزات
- التقنيات المستخدمة
- خطوات النشر الأساسية

#### DEPLOYMENT.md
دليل تفصيلي خطوة بخطوة:
- إعداد Bitbucket
- إعداد Netlify
- تفعيل Pipelines
- استكشاف الأخطاء

#### QUICKSTART.md
دليل البدء السريع:
- خطوات مختصرة
- أوامر أساسية
- روابط مهمة

#### CHANGELOG.md
سجل التغييرات:
- تاريخ الإصدارات
- الميزات المضافة
- خطط مستقبلية

### 📜 LICENSE
ملف الترخيص:
- حقوق النشر للهيئة العامة للترفيه
- شروط الاستخدام

### 🚫 .gitignore
ملفات ومجلدات مستبعدة من Git:
- node_modules/
- dist/
- .env
- ملفات IDE

### 📋 .env.example
قالب متغيرات البيئة:
- إعدادات API
- إعدادات المصادقة
- Feature flags

### 🔨 setup.sh
سكريبت الإعداد الآلي:
- فحص Node.js
- تثبيت التبعيات
- إنشاء ملف .env

---

## مسار البناء | Build Process

```
1. npm install
   ↓
   تثبيت جميع التبعيات من package.json
   
2. npm run dev
   ↓
   Vite يبدأ خادم التطوير على localhost:3000
   Hot Module Replacement مفعّل
   
3. npm run build
   ↓
   Vite يبني المشروع للإنتاج
   ↓
   - يحول JSX إلى JavaScript
   - يدمج ويضغط الملفات
   - ينشئ مجلد dist/
   
4. dist/ folder ready for deployment
   ↓
   محتويات جاهزة للنشر على أي خادم ثابت
```

---

## مسار النشر التلقائي | Auto-Deployment Flow

```
Git Push to Bitbucket
↓
Bitbucket Pipelines تكتشف Push جديد
↓
Step 1: Build
  - npm install
  - npm run build
  - حفظ dist/ كـ artifact
↓
Step 2: Deploy
  - استخدام Netlify pipe
  - رفع محتويات dist/
  - نشر على Netlify
↓
✅ الموقع محدّث تلقائياً!
```

---

## التطوير المستقبلي | Future Development

عند إضافة ميزات جديدة:

```
src/
├── components/
│   ├── common/           # مكونات مشتركة
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   └── Input.jsx
│   │
│   ├── layout/           # مكونات التخطيط
│   │   ├── Header.jsx
│   │   ├── Sidebar.jsx
│   │   └── Footer.jsx
│   │
│   └── dashboards/       # اللوحات
│       ├── GEAReportsDashboard.jsx
│       └── EvaluationCommitteeDashboard.jsx
│
├── hooks/                # React Hooks مخصصة
├── utils/                # دوال مساعدة
├── services/             # API services
├── context/              # React Context
└── constants/            # ثوابت التطبيق
```

---

## الأمان | Security

### Headers (من netlify.toml)
```
X-Frame-Options: DENY              # منع Clickjacking
X-XSS-Protection: 1; mode=block   # حماية XSS
X-Content-Type-Options: nosniff   # منع MIME sniffing
Referrer-Policy: strict-origin    # حماية الخصوصية
```

### Environment Variables
- لا تقم أبداً برفع `.env` إلى Git
- استخدم `.env.example` كقالب
- المتغيرات الحساسة في Bitbucket Variables فقط

---

**آخر تحديث**: 2026-02-08  
**الإصدار**: 1.0.0
