import React, { useState } from 'react';
import { ClipboardCheck, Search, Filter, ChevronDown, FileText, Building2, User, Calendar, CheckCircle, XCircle, Clock, Eye } from 'lucide-react';

export default function EvaluationCommitteeDashboard() {
  const [selectedTab, setSelectedTab] = useState('pending');
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Sample applications data
  const applications = [
    {
      id: 'APP-2026-001',
      companyName: 'شركة الترفيه المتطورة',
      applicantName: 'محمد أحمد السعيد',
      type: 'تأسيس شركة',
      submittedDate: '2026-02-01',
      status: 'pending',
      score: null,
      description: 'مشروع مدينة ترفيهية متكاملة في منطقة الرياض',
      requestedAmount: '150,000'
    },
    {
      id: 'APP-2026-002',
      companyName: 'مجموعة الفعاليات الكبرى',
      applicantName: 'سارة خالد المطيري',
      type: 'دراسة استشارية',
      submittedDate: '2026-02-03',
      status: 'pending',
      score: null,
      description: 'دراسة جدوى لمشروع مهرجان ترفيهي سنوي',
      requestedAmount: '75,000'
    },
    {
      id: 'APP-2026-003',
      companyName: 'شركة الإبداع الترفيهي',
      applicantName: 'عبدالله محمد القحطاني',
      type: 'تأسيس شركة',
      submittedDate: '2026-01-28',
      status: 'approved',
      score: 92,
      description: 'مركز ترفيهي عائلي متخصص بالألعاب التعليمية',
      requestedAmount: '200,000'
    },
    {
      id: 'APP-2026-004',
      companyName: 'بوابة المستقبل للترفيه',
      applicantName: 'نورة سعد العتيبي',
      type: 'دراسة استشارية',
      submittedDate: '2026-01-25',
      status: 'rejected',
      score: 58,
      description: 'دراسة لمشروع ترفيهي رقمي',
      requestedAmount: '50,000',
      rejectionReason: 'عدم استيفاء معايير التأثير الاقتصادي'
    }
  ];

  const filteredApplications = applications.filter(app => 
    app.status === selectedTab &&
    (app.companyName.includes(searchQuery) || app.id.includes(searchQuery))
  );

  const stats = {
    pending: applications.filter(a => a.status === 'pending').length,
    approved: applications.filter(a => a.status === 'approved').length,
    rejected: applications.filter(a => a.status === 'rejected').length,
    total: applications.length
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50" dir="rtl">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                <ClipboardCheck className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">لوحة اللجنة التقييمية</h1>
                <p className="text-sm text-slate-600">تقييم طلبات الحوافز الاستثمارية</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-left">
                <p className="text-sm text-slate-600">عضو اللجنة</p>
                <p className="text-sm font-semibold text-slate-900">د. فهد العمري</p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white font-bold">
                ف
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <StatCard
            label="إجمالي الطلبات"
            value={stats.total}
            icon={<FileText className="w-5 h-5" />}
            color="from-blue-500 to-blue-600"
          />
          <StatCard
            label="قيد المراجعة"
            value={stats.pending}
            icon={<Clock className="w-5 h-5" />}
            color="from-yellow-500 to-orange-500"
          />
          <StatCard
            label="المعتمدة"
            value={stats.approved}
            icon={<CheckCircle className="w-5 h-5" />}
            color="from-green-500 to-emerald-600"
          />
          <StatCard
            label="المرفوضة"
            value={stats.rejected}
            icon={<XCircle className="w-5 h-5" />}
            color="from-red-500 to-rose-600"
          />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Applications List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200">
              {/* Search & Filters */}
              <div className="p-6 border-b border-slate-200">
                <div className="flex gap-4 mb-4">
                  <div className="flex-1 relative">
                    <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="البحث برقم الطلب أو اسم الشركة..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pr-10 pl-4 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <button className="px-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 transition-colors flex items-center gap-2">
                    <Filter className="w-5 h-5" />
                    <span>تصفية</span>
                  </button>
                </div>

                {/* Tabs */}
                <div className="flex gap-2">
                  {[
                    { key: 'pending', label: 'قيد المراجعة', count: stats.pending },
                    { key: 'approved', label: 'معتمد', count: stats.approved },
                    { key: 'rejected', label: 'مرفوض', count: stats.rejected }
                  ].map(tab => (
                    <button
                      key={tab.key}
                      onClick={() => setSelectedTab(tab.key)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        selectedTab === tab.key
                          ? 'bg-purple-600 text-white shadow-lg shadow-purple-200'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {tab.label} ({tab.count})
                    </button>
                  ))}
                </div>
              </div>

              {/* Applications */}
              <div className="divide-y divide-slate-200">
                {filteredApplications.map(app => (
                  <ApplicationCard
                    key={app.id}
                    application={app}
                    onClick={() => setSelectedApplication(app)}
                    isSelected={selectedApplication?.id === app.id}
                  />
                ))}
                {filteredApplications.length === 0 && (
                  <div className="p-12 text-center text-slate-500">
                    <FileText className="w-12 h-12 mx-auto mb-3 text-slate-300" />
                    <p>لا توجد طلبات في هذه الفئة</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Application Details */}
          <div className="lg:col-span-1">
            {selectedApplication ? (
              <ApplicationDetails
                application={selectedApplication}
                onApprove={() => {
                  alert('تم اعتماد الطلب');
                  setSelectedApplication(null);
                }}
                onReject={() => {
                  alert('تم رفض الطلب');
                  setSelectedApplication(null);
                }}
              />
            ) : (
              <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 text-center">
                <Eye className="w-16 h-16 mx-auto mb-4 text-slate-300" />
                <p className="text-slate-500">اختر طلباً لعرض التفاصيل</p>
              </div>
            )}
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

function StatCard({ label, value, icon, color }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-5 border border-slate-200 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-600 mb-1">{label}</p>
          <p className="text-2xl font-bold text-slate-900">{value}</p>
        </div>
        <div className={`p-3 rounded-xl bg-gradient-to-br ${color} text-white`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

function ApplicationCard({ application, onClick, isSelected }) {
  const statusConfig = {
    pending: { color: 'bg-yellow-100 text-yellow-700', label: 'قيد المراجعة' },
    approved: { color: 'bg-green-100 text-green-700', label: 'معتمد' },
    rejected: { color: 'bg-red-100 text-red-700', label: 'مرفوض' }
  };

  const typeConfig = {
    'تأسيس شركة': { icon: <Building2 className="w-4 h-4" />, color: 'text-purple-600' },
    'دراسة استشارية': { icon: <FileText className="w-4 h-4" />, color: 'text-blue-600' }
  };

  return (
    <div
      onClick={onClick}
      className={`p-4 hover:bg-slate-50 cursor-pointer transition-colors ${
        isSelected ? 'bg-purple-50 border-r-4 border-purple-600' : ''
      }`}
    >
      <div className="flex justify-between items-start mb-2">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono text-slate-500">{application.id}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusConfig[application.status].color}`}>
              {statusConfig[application.status].label}
            </span>
          </div>
          <h3 className="font-bold text-slate-900">{application.companyName}</h3>
        </div>
      </div>
      
      <div className="flex items-center gap-4 text-sm text-slate-600 mb-2">
        <div className="flex items-center gap-1">
          <User className="w-4 h-4" />
          <span>{application.applicantName}</span>
        </div>
        <div className={`flex items-center gap-1 ${typeConfig[application.type].color} font-medium`}>
          {typeConfig[application.type].icon}
          <span>{application.type}</span>
        </div>
      </div>
      
      <div className="flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-1">
          <Calendar className="w-3 h-3" />
          <span>{application.submittedDate}</span>
        </div>
        <span className="font-semibold text-slate-700">{application.requestedAmount} ريال</span>
      </div>
    </div>
  );
}

function ApplicationDetails({ application, onApprove, onReject }) {
  const [score, setScore] = useState(application.score || 0);
  const [notes, setNotes] = useState('');

  const criteria = [
    { name: 'التأثير الاقتصادي', weight: 30, score: 0 },
    { name: 'الجدوى المالية', weight: 25, score: 0 },
    { name: 'الخبرة السابقة', weight: 20, score: 0 },
    { name: 'الابتكار والتميز', weight: 15, score: 0 },
    { name: 'الالتزام بالمتطلبات', weight: 10, score: 0 }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 text-white">
        <h2 className="text-xl font-bold mb-2">{application.companyName}</h2>
        <p className="text-sm opacity-90">{application.id}</p>
      </div>

      <div className="p-6 space-y-6">
        {/* Details */}
        <div>
          <h3 className="text-sm font-semibold text-slate-700 mb-3">تفاصيل الطلب</h3>
          <div className="space-y-2 text-sm">
            <DetailRow label="نوع القسيمة" value={application.type} />
            <DetailRow label="اسم المتقدم" value={application.applicantName} />
            <DetailRow label="تاريخ التقديم" value={application.submittedDate} />
            <DetailRow label="المبلغ المطلوب" value={`${application.requestedAmount} ريال`} />
          </div>
        </div>

        {/* Description */}
        <div>
          <h3 className="text-sm font-semibold text-slate-700 mb-2">وصف المشروع</h3>
          <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg">
            {application.description}
          </p>
        </div>

        {/* Evaluation (for pending applications) */}
        {application.status === 'pending' && (
          <>
            <div>
              <h3 className="text-sm font-semibold text-slate-700 mb-3">معايير التقييم</h3>
              <div className="space-y-3">
                {criteria.map((criterion, index) => (
                  <div key={index}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-600">{criterion.name}</span>
                      <span className="text-slate-500">{criterion.weight}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-700 mb-2">ملاحظات التقييم</h3>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows="4"
                placeholder="أضف ملاحظاتك هنا..."
                className="w-full p-3 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <button
                onClick={onApprove}
                className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-5 h-5" />
                اعتماد
              </button>
              <button
                onClick={onReject}
                className="flex-1 bg-gradient-to-r from-red-500 to-rose-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all flex items-center justify-center gap-2"
              >
                <XCircle className="w-5 h-5" />
                رفض
              </button>
            </div>
          </>
        )}

        {/* Score (for evaluated applications) */}
        {application.status !== 'pending' && (
          <div className="text-center py-6">
            <p className="text-sm text-slate-600 mb-2">النتيجة النهائية</p>
            <div className={`text-5xl font-bold ${
              application.score >= 70 ? 'text-green-600' : 'text-red-600'
            }`}>
              {application.score}
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2 mt-3">
              <div
                className={`h-2 rounded-full ${
                  application.score >= 70 ? 'bg-green-600' : 'bg-red-600'
                }`}
                style={{ width: `${application.score}%` }}
              ></div>
            </div>
            {application.rejectionReason && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-700">
                  <span className="font-semibold">سبب الرفض:</span> {application.rejectionReason}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="flex justify-between py-1">
      <span className="text-slate-600">{label}:</span>
      <span className="font-semibold text-slate-900">{value}</span>
    </div>
  );
}
