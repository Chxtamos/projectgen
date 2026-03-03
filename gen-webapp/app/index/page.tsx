'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { Users, AlertTriangle, CheckCircle, LogOut, Home, UserPlus, Settings, ClipboardCheck } from 'lucide-react';

export default function DashboardPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await fetch('/api/students');
        const data = await response.json();
        if (Array.isArray(data)) setStudents(data);
        setLoading(false);
      } catch (error) {
        console.error('Fetch error:', error);
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  // คำนวณสรุปข้อมูลจาก Data จริง
  const stats = {
    total: students.length,
    highRisk: students.filter((s: any) => s.risk === 'High').length,
    // นับเฉพาะคนที่สถานะเป็น 'present' จริงๆ จาก DB
    presentToday: students.filter((s: any) => s.attendance === 'present').length,
  };

  // ข้อมูลสมมติสำหรับกราฟแนวโน้ม (สามารถขยายทำ API ดึงข้อมูลย้อนหลังได้ในอนาคต)
  const attendanceTrend = [
    { day: 'Mon', count: 12 }, { day: 'Tue', count: 15 }, { day: 'Wed', count: 10 },
    { day: 'Thu', count: 18 }, { day: 'Fri', count: 14 }, { day: 'Sat', count: 8 }, { day: 'Sun', count: 5 }
  ];

  return (
    <main className="min-h-screen bg-[#0f172a] text-slate-200 font-sans p-4 md:p-8">
      {/* Header Section พร้อมปุ่มจัดการ */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">ระบบติดตามนักเรียน</h1>
          <p className="text-slate-400 text-sm">ภาพรวมสถานะประจำวันที่ {new Date().toLocaleDateString('th-TH')}</p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <Link href="/attendance" className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition shadow-lg shadow-blue-600/20 font-bold text-sm">
            <ClipboardCheck size={18} /> เช็คชื่อรายวัน
          </Link>

          <Link href="/students/add" className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl transition shadow-lg shadow-emerald-600/20 font-bold text-sm">
            เพิ่มนักเรียน
          </Link>

          <Link href="/students/manage" className="flex items-center gap-2 px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl transition shadow-lg shadow-rose-600/20 font-bold text-sm">
            <Settings size={18} /> จัดการ / ลบ
          </Link>

          <Link href="/login" className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-slate-400 hover:bg-red-600 hover:text-white rounded-xl transition border border-slate-700 text-sm">
            <LogOut size={18} />
          </Link>
        </div>
      </header>

      {loading ? (
        <div className="flex justify-center items-center h-64 text-slate-500 animate-pulse text-lg">
          กำลังดึงข้อมูลล่าสุด... ⏳
        </div>
      ) : (
        <div className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard title="นักเรียนทั้งหมด" value={stats.total} icon={<Users className="text-blue-400" />} />
            <StatCard title="กลุ่มเสี่ยงสูง" value={stats.highRisk} icon={<AlertTriangle className="text-red-400" />} />
            <StatCard title="มาเรียนวันนี้" value={stats.presentToday} icon={<CheckCircle className="text-green-400" />} />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-slate-800/50 p-6 rounded-2xl border border-slate-700 shadow-xl">
              <h3 className="text-lg font-semibold mb-6">สถิติการเข้าเรียนย้อนหลัง (7 วัน)</h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={attendanceTrend}>
                    <defs>
                      <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                    <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
                    <Area type="monotone" dataKey="count" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorCount)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 shadow-xl">
              <h3 className="text-lg font-semibold mb-6">สัดส่วนความเสี่ยง</h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={[
                    {n:'ต่ำ', v: students.filter((s:any)=>s.risk==='Low').length},
                    {n:'กลาง', v: students.filter((s:any)=>s.risk==='Medium').length},
                    {n:'สูง', v: stats.highRisk}
                  ]}>
                    <XAxis dataKey="n" stroke="#94a3b8" fontSize={12} axisLine={false} tickLine={false} />
                    <Tooltip cursor={{fill: 'transparent'}} />
                    <Bar dataKey="v" radius={[6, 6, 0, 0]}>
                      <Cell fill="#22c55e" /><Cell fill="#eab308" /><Cell fill="#ef4444" />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Student Table */}
          <div className="bg-slate-800/50 rounded-2xl border border-slate-700 shadow-xl overflow-hidden">
            <div className="p-6 border-b border-slate-700 bg-slate-800/80">
              <h2 className="text-xl font-bold text-white">📋 สถานะการเช็คชื่อวันนี้</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-900/50 text-slate-400 text-xs uppercase tracking-wider">
                  <tr>
                    <th className="p-4 font-semibold">ชื่อนักเรียน</th>
                    <th className="p-4 font-semibold">ชั้นเรียน</th>
                    <th className="p-4 font-semibold text-center">สถานะวันนี้</th>
                    <th className="p-4 font-semibold text-center">ความเสี่ยง</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700">
                  {students.map((student: any) => (
                    <tr key={student.id} className="hover:bg-slate-700/20 transition-colors">
                      <td className="p-4 font-medium text-white">{student.name}</td>
                      <td className="p-4 text-slate-400">{student.grade}</td>
                      <td className="p-4 text-center">
                        <StatusBadge type={student.attendance} />
                      </td>
                      <td className="p-4 text-center">
                        <RiskBadge risk={student.risk} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function StatCard({ title, value, icon }: any) {
  return (
    <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 shadow-lg hover:border-slate-400 transition-all group">
      <div className="flex justify-between items-center mb-4">
        <span className="text-slate-400 font-medium uppercase text-xs tracking-widest">{title}</span>
        <div className="p-2 rounded-lg bg-slate-900 group-hover:scale-110 transition-transform">{icon}</div>
      </div>
      <div className="text-3xl font-bold text-white">{value}</div>
    </div>
  );
}

function StatusBadge({ type }: any) {
  const styles: any = {
    present: "text-green-400 bg-green-400/10 border-green-500/20",
    absent: "text-red-400 bg-red-400/10 border-red-500/20",
    late: "text-yellow-400 bg-yellow-400/10 border-yellow-500/20",
    unmarked: "text-slate-500 bg-slate-500/10 border-slate-500/20" // สำหรับหลังเที่ยงคืน
  };
  const label: any = { 
    present: "🟢 มาเรียน", 
    absent: "🔴 ขาดเรียน", 
    late: "🟡 มาสาย", 
    unmarked: "⚪ ยังไม่เช็ค" 
  };
  return (
    <span className={`px-3 py-1 rounded-full text-[11px] font-bold border ${styles[type] || styles.unmarked}`}>
      {label[type] || label.unmarked}
    </span>
  );
}

function RiskBadge({ risk }: any) {
  const styles: any = {
    High: "bg-red-500", Medium: "bg-yellow-500", Low: "bg-green-500"
  };
  return (
    <div className="flex justify-center items-center gap-2">
      <div className={`w-2 h-2 rounded-full ${styles[risk] || "bg-slate-500"}`} />
      <span className="text-xs">{risk === 'High' ? 'เสี่ยงสูง' : risk === 'Medium' ? 'เฝ้าระวัง' : 'ปกติ'}</span>
    </div>
  );
}