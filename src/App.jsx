import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import GEAReportsDashboard from './components/GEAReportsDashboard';
import EvaluationCommitteeDashboard from './components/EvaluationCommitteeDashboard';
import { LayoutDashboard, ClipboardCheck } from 'lucide-react';

function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 flex items-center justify-center p-6" dir="rtl">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl mb-6 shadow-2xl">
            <LayoutDashboard className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl font-bold text-slate-900 mb-4">
            برنامج الحوافز الاستثمارية
          </h1>
          <p className="text-xl text-slate-600">
            الهيئة العامة للترفيه - المملكة العربية السعودية
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <DashboardCard
            title="لوحة التقارير والمتابعة"
            description="مراقبة وتحليل أداء البرنامج والقسائم المصدرة"
            icon={<LayoutDashboard className="w-8 h-8" />}
            link="/reports"
            gradient="from-purple-500 to-purple-700"
            features={[
              'إحصائيات الطلبات',
              'متابعة القسائم',
              'الجولات الترويجية',
              'التقارير الدورية'
            ]}
          />
          
          <DashboardCard
            title="لوحة اللجنة التقييمية"
            description="تقييم واعتماد طلبات الحوافز الاستثمارية"
            icon={<ClipboardCheck className="w-8 h-8" />}
            link="/evaluation"
            gradient="from-indigo-500 to-purple-700"
            features={[
              'مراجعة الطلبات',
              'معايير التقييم',
              'الاعتماد والرفض',
              'إدارة القسائم'
            ]}
          />
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-slate-500">
            © 2026 الهيئة العامة للترفيه - جميع الحقوق محفوظة
          </p>
        </div>
      </div>
    </div>
  );
}

function DashboardCard({ title, description, icon, link, gradient, features }) {
  return (
    <Link to={link} className="block group">
      <div className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border border-slate-200 group-hover:scale-105">
        <div className={`bg-gradient-to-br ${gradient} p-8 text-white`}>
          <div className="flex items-center justify-between mb-4">
            <div className="p-4 bg-white/20 backdrop-blur-sm rounded-2xl">
              {icon}
            </div>
            <svg className="w-6 h-6 opacity-70 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold mb-2">{title}</h2>
          <p className="text-white/90 text-sm">{description}</p>
        </div>
        
        <div className="p-6">
          <ul className="space-y-2">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center gap-2 text-sm text-slate-600">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Link>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/reports" element={<GEAReportsDashboard />} />
        <Route path="/evaluation" element={<EvaluationCommitteeDashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
