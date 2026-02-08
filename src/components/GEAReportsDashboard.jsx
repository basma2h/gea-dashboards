import React, { useState } from 'react';
import { BarChart3, TrendingUp, FileText, Users, Award, Globe, CheckCircle, XCircle, Clock } from 'lucide-react';

export default function GEAReportsDashboard() {
  const [timeFilter, setTimeFilter] = useState('month');
  
  // Sample data based on RFP requirements
  const stats = {
    totalApplications: 127,
    approved: 89,
    pending: 23,
    rejected: 15,
    vouchers: {
      company: { issued: 18, used: 12, total: 25 },
      consulting: { issued: 52, used: 38, total: 70 }
    },
    tours: { completed: 3, upcoming: 3, total: 6 },
    economicImpact: '12.5M'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100" dir="rtl">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">لوحة التقارير والمتابعة</h1>
                <p className="text-sm text-slate-600">برنامج الحوافز الاستثمارية</p>
              </div>
            </div>
            <div className="flex gap-2">
              {['يوم', 'أسبوع', 'شهر', 'سنة'].map((period) => (
                <button
                  key={period}
                  onClick={() => setTimeFilter(period)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    timeFilter === period
                      ? 'bg-purple-600 text-white shadow-lg shadow-purple-200'
                      : 'bg-white text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <KPICard
            title="إجمالي الطلبات"
            value={stats.totalApplications}
            change="+12%"
            icon={<FileText className="w-5 h-5" />}
            color="blue"
          />
          <KPICard
            title="الطلبات المعتمدة"
            value={stats.approved}
            change="+8%"
            icon={<CheckCircle className="w-5 h-5" />}
            color="green"
          />
          <KPICard
            title="قيد المراجعة"
            value={stats.pending}
            change="-3%"
            icon={<Clock className="w-5 h-5" />}
            color="yellow"
          />
          <KPICard
            title="الأثر الاقتصادي"
            value={`${stats.economicImpact} ريال`}
            change="+24%"
            icon={<TrendingUp className="w-5 h-5" />}
            color="purple"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Vouchers Status */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
            <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Award className="w-5 h-5 text-purple-600" />
              حالة القسائم
            </h2>
            <div className="space-y-6">
              <VoucherProgress
                title="قسائم دعم تأسيس الشركات"
                issued={stats.vouchers.company.issued}
                used={stats.vouchers.company.used}
                total={stats.vouchers.company.total}
                color="purple"
              />
              <VoucherProgress
                title="قسائم الدراسات الاستشارية"
                issued={stats.vouchers.consulting.issued}
                used={stats.vouchers.consulting.used}
                total={stats.vouchers.consulting.total}
                color="blue"
              />
            </div>
          </div>

          {/* Application Status */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
            <h2 className="text-lg font-bold text-slate-900 mb-6">توزيع الطلبات</h2>
            <div className="space-y-4">
              <StatusItem
                label="معتمد"
                count={stats.approved}
                total={stats.totalApplications}
                color="bg-green-500"
              />
              <StatusItem
                label="قيد المراجعة"
                count={stats.pending}
                total={stats.totalApplications}
                color="bg-yellow-500"
              />
              <StatusItem
                label="مرفوض"
                count={stats.rejected}
                total={stats.totalApplications}
                color="bg-red-500"
              />
            </div>
          </div>
        </div>

        {/* Promotional Tours & Reports */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Tours */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
            <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Globe className="w-5 h-5 text-blue-600" />
              الجولات الترويجية
            </h2>
            <div className="space-y-4">
              <TourCard title="جولة الولايات المتحدة" status="مكتملة" date="يناير 2026" type="عالمية" />
              <TourCard title="جولة الرياض" status="مكتملة" date="ديسمبر 2025" type="محلية" />
              <TourCard title="جولة أوروبا" status="قادمة" date="مارس 2026" type="عالمية" />
            </div>
          </div>

          {/* Recent Reports */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
            <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              <FileText className="w-5 h-5 text-purple-600" />
              التقارير الأخيرة
            </h2>
            <div className="space-y-4">
              <ReportCard
                title="تقرير الربع الأول - 2026"
                date="31 مارس 2026"
                type="ربعي"
              />
              <ReportCard
                title="تقرير الأثر الاقتصادي"
                date="15 فبراير 2026"
                type="أثر"
              />
              <ReportCard
                title="تقرير سهولة ممارسة الأعمال"
                date="28 يناير 2026"
                type="تحليلي"
              />
            </div>
          </div>
        </div>
      </main>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap');
        
        * {
          font-family: 'Tajawal', sans-serif;
        }
      `}</style>
    </div>
  );
}

function KPICard({ title, value, change, icon, color }) {
  const colors = {
    blue: 'from-blue-500 to-blue-600',
    green: 'from-green-500 to-green-600',
    yellow: 'from-yellow-500 to-yellow-600',
    purple: 'from-purple-500 to-purple-600'
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200 hover:shadow-xl transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-xl bg-gradient-to-br ${colors[color]} text-white`}>
          {icon}
        </div>
        <span className={`text-sm font-semibold px-2 py-1 rounded-lg ${
          change.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}>
          {change}
        </span>
      </div>
      <p className="text-sm text-slate-600 mb-1">{title}</p>
      <p className="text-3xl font-bold text-slate-900">{value}</p>
    </div>
  );
}

function VoucherProgress({ title, issued, used, total, color }) {
  const percentage = (issued / total) * 100;
  const usedPercentage = (used / issued) * 100 || 0;
  
  const colors = {
    purple: 'bg-purple-600',
    blue: 'bg-blue-600'
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-semibold text-slate-700">{title}</span>
        <span className="text-sm text-slate-600">{issued} من {total}</span>
      </div>
      <div className="w-full bg-slate-200 rounded-full h-3 mb-3">
        <div className={`h-3 rounded-full ${colors[color]} transition-all`} style={{ width: `${percentage}%` }}></div>
      </div>
      <div className="grid grid-cols-3 gap-4 text-center">
        <div>
          <p className="text-xs text-slate-500">المصدرة</p>
          <p className="text-lg font-bold text-slate-900">{issued}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">المستخدمة</p>
          <p className="text-lg font-bold text-green-600">{used}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">المتبقية</p>
          <p className="text-lg font-bold text-slate-600">{total - issued}</p>
        </div>
      </div>
    </div>
  );
}

function StatusItem({ label, count, total, color }) {
  const percentage = ((count / total) * 100).toFixed(0);
  
  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${color}`}></div>
          <span className="text-sm font-medium text-slate-700">{label}</span>
        </div>
        <span className="text-sm font-bold text-slate-900">{count}</span>
      </div>
      <div className="w-full bg-slate-200 rounded-full h-2">
        <div className={`h-2 rounded-full ${color} transition-all`} style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  );
}

function TourCard({ title, status, date, type }) {
  const statusColors = {
    'مكتملة': 'bg-green-100 text-green-700',
    'قادمة': 'bg-blue-100 text-blue-700',
    'جارية': 'bg-yellow-100 text-yellow-700'
  };

  return (
    <div className="p-4 rounded-xl border border-slate-200 hover:border-purple-300 hover:shadow-md transition-all">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-slate-900">{title}</h3>
        <span className={`text-xs px-2 py-1 rounded-lg font-medium ${statusColors[status]}`}>
          {status}
        </span>
      </div>
      <div className="flex gap-4 text-sm text-slate-600">
        <span>{date}</span>
        <span className="text-purple-600 font-medium">{type}</span>
      </div>
    </div>
  );
}

function ReportCard({ title, date, type }) {
  const typeColors = {
    'ربعي': 'bg-purple-100 text-purple-700',
    'أثر': 'bg-blue-100 text-blue-700',
    'تحليلي': 'bg-green-100 text-green-700'
  };

  return (
    <div className="p-4 rounded-xl border border-slate-200 hover:border-purple-300 hover:shadow-md transition-all cursor-pointer">
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-semibold text-slate-900 flex-1">{title}</h3>
        <span className={`text-xs px-2 py-1 rounded-lg font-medium ${typeColors[type]}`}>
          {type}
        </span>
      </div>
      <p className="text-sm text-slate-600">{date}</p>
    </div>
  );
}
