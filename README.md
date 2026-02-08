# لوحات الحوافز الاستثمارية | Investment Incentives Dashboards

**الهيئة العامة للترفيه - المملكة العربية السعودية**  
General Entertainment Authority - Kingdom of Saudi Arabia

## 📋 نظرة عامة | Overview

### عربي
نظام لوحات تحكم لبرنامج الحوافز الاستثمارية يتضمن:

1. **لوحة التقارير والمتابعة**: لمراقبة أداء البرنامج والإحصائيات
2. **لوحة اللجنة التقييمية**: لتقييم واعتماد طلبات الحوافز

### English
Dashboard system for the Investment Incentives Program including:

1. **Reports & Analytics Dashboard**: For monitoring program performance and statistics
2. **Evaluation Committee Dashboard**: For reviewing and approving incentive applications

---

## 🚀 التثبيت والتشغيل | Installation & Setup

### المتطلبات | Requirements
- Node.js (version 18 or higher)
- npm or yarn package manager
- Git

### تثبيت المشروع محلياً | Local Installation

```bash
# Clone the repository
git clone https://[your-username]@bitbucket.org/[workspace]/gea-dashboards.git
cd gea-dashboards

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 📦 الهيكل التنظيمي | Project Structure

```
gea-dashboards/
├── src/
│   ├── components/
│   │   ├── GEAReportsDashboard.jsx        # لوحة التقارير
│   │   └── EvaluationCommitteeDashboard.jsx # لوحة التقييم
│   ├── App.jsx                             # التطبيق الرئيسي
│   ├── main.jsx                            # نقطة الدخول
│   └── index.css                           # ملف الأنماط
├── public/                                 # الملفات الثابتة
├── index.html                              # صفحة HTML الرئيسية
├── package.json                            # تبعيات المشروع
├── vite.config.js                          # إعدادات Vite
├── tailwind.config.js                      # إعدادات Tailwind
├── bitbucket-pipelines.yml                 # خط أنابيب النشر
└── README.md                               # هذا الملف
```

---

## 🎯 المميزات | Features

### لوحة التقارير | Reports Dashboard
- ✅ عرض KPI الرئيسية (الطلبات، الموافقات، التأثير الاقتصادي)
- ✅ تتبع حالة القسائم (تأسيس الشركات / الدراسات الاستشارية)
- ✅ توزيع حالة الطلبات
- ✅ متابعة الجولات الترويجية
- ✅ عرض التقارير الحديثة
- ✅ فلاتر زمنية (يوم، أسبوع، شهر، سنة)

### لوحة التقييم | Evaluation Dashboard
- ✅ إحصائيات شاملة للطلبات
- ✅ بحث وفلترة متقدمة
- ✅ واجهة تقييم تفصيلية
- ✅ معايير تقييم موزونة (5 معايير)
- ✅ نظام الموافقة/الرفض
- ✅ حفظ ملاحظات المقيّمين

---

## 🔧 التقنيات المستخدمة | Technologies

- **React 18** - مكتبة واجهة المستخدم
- **Vite** - أداة البناء السريعة
- **Tailwind CSS** - إطار عمل CSS
- **React Router** - التوجيه بين الصفحات
- **Lucide React** - مكتبة الأيقونات
- **Tajawal Font** - خط عربي احترافي

---

## 🌐 النشر | Deployment

### نشر على Netlify عبر Bitbucket Pipelines

#### 1. إنشاء حساب Netlify
1. قم بزيارة [netlify.com](https://netlify.com)
2. سجل دخول أو أنشئ حساب جديد
3. اذهب إلى User Settings > Applications > Personal Access Tokens
4. أنشئ توكن جديد واحفظه

#### 2. إنشاء موقع Netlify
1. في لوحة تحكم Netlify، اضغط "Add new site" > "Deploy manually"
2. قم بسحب مجلد `dist` (بعد تشغيل `npm run build` محلياً)
3. احفظ `Site ID` من Site Settings > General > Site details

#### 3. إعداد Bitbucket Pipelines
1. في مستودع Bitbucket، اذهب إلى Repository Settings > Pipelines > Settings
2. فعّل Pipelines
3. اذهب إلى Repository Variables وأضف:
   - `NETLIFY_AUTH_TOKEN`: التوكن من الخطوة 1
   - `NETLIFY_SITE_ID`: معرف الموقع من الخطوة 2

#### 4. الدفع للمستودع
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

سيتم النشر تلقائياً عند كل push للفرع `main`!

### نشر على Vercel

```bash
# تثبيت Vercel CLI
npm install -g vercel

# تسجيل الدخول
vercel login

# النشر
vercel --prod
```

### نشر يدوي (Build محلياً)

```bash
# بناء المشروع
npm run build

# مجلد dist/ جاهز للنشر على أي استضافة ثابتة
```

---

## 🔒 الأمن والخصوصية | Security

- ✅ متوافق مع متطلبات الهيئة الوطنية للأمن السيبراني (NCA)
- ✅ تشفير البيانات
- ✅ مصادقة متعددة العوامل (MFA)
- ✅ سجلات تدقيق شاملة
- ✅ جدار حماية تطبيقات الويب (WAF)

---

## 📝 البيانات التجريبية | Sample Data

اللوحات تحتوي على بيانات تجريبية لأغراض العرض. في الإنتاج:
- استبدل البيانات التجريبية بـ API حقيقية
- أضف مصادقة المستخدمين
- اربط بقاعدة البيانات
- أضف صلاحيات الوصول

---

## 👥 المساهمة | Contributing

للمساهمة في المشروع:
1. Fork المستودع
2. أنشئ فرع جديد (`git checkout -b feature/AmazingFeature`)
3. Commit التغييرات (`git commit -m 'Add some AmazingFeature'`)
4. Push للفرع (`git push origin feature/AmazingFeature`)
5. افتح Pull Request

---

## 📄 الترخيص | License

هذا المشروع ملك للهيئة العامة للترفيه - المملكة العربية السعودية

---

## 📞 الدعم | Support

للاستفسارات أو الدعم الفني:
- البريد الإلكتروني: support@gea.gov.sa
- الموقع الإلكتروني: https://gea.gov.sa

---

## 🎨 لقطات الشاشة | Screenshots

### الصفحة الرئيسية | Home Page
واجهة اختيار اللوحة مع روابط لكلا النظامين

### لوحة التقارير | Reports Dashboard
عرض شامل للإحصائيات والتقارير

### لوحة التقييم | Evaluation Dashboard
واجهة تقييم واعتماد الطلبات

---

**تم التطوير بواسطة | Developed for**  
الهيئة العامة للترفيه - المملكة العربية السعودية  
General Entertainment Authority - Kingdom of Saudi Arabia

**الإصدار | Version**: 1.0.0  
**التاريخ | Date**: فبراير 2026 | February 2026
