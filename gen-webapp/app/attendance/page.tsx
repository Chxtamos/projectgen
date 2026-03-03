'use client';

import { useState, useEffect } from 'react';
import { Check, X, Clock, Save, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function AttendancePage() {
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState<any>({}); // เก็บสถานะ { id: status }
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/students')
      .then(res => res.json())
      .then(data => {
        setStudents(data);
        // ถ้ามีข้อมูลที่เช็คไปแล้ว ให้เอามาแสดงในปุ่มด้วย
        const initialAttendance: any = {};
        data.forEach((s: any) => {
          if (s.attendance !== 'unmarked') initialAttendance[s.id] = s.attendance;
        });
        setAttendance(initialAttendance);
        setLoading(false);
      });
  }, []);

  const handleSelect = (id: number, status: string) => {
    setAttendance((prev: any) => ({ ...prev, [id]: status }));
  };

  const saveAll = async () => {
    const res = await fetch('/api/attendance/submit', {
      method: 'POST',
      body: JSON.stringify({ records: attendance }),
    });
    if (res.ok) alert('บันทึกข้อมูลเรียบร้อยแล้ว!');
  };

  return (
    <main className="min-h-screen bg-[#0f172a] text-white p-8">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <Link href="/index" className="text-slate-400 hover:text-white flex items-center gap-2">
            <ArrowLeft size={20} /> กลับไป Dashboard
          </Link>
          <h1 className="text-2xl font-bold">เช็คชื่อวันนี้ ({new Date().toLocaleDateString('th-TH')})</h1>
        </div>

        <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-900/50 text-slate-400 text-sm">
              <tr>
                <th className="p-4 font-medium">รายชื่อนักเรียน</th>
                <th className="p-4 text-center font-medium">สถานะ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {students.map((s: any) => (
                <tr key={s.id} className="hover:bg-slate-700/20">
                  <td className="p-4 font-medium">{s.name}</td>
                  <td className="p-4">
                    <div className="flex justify-center gap-2">
                      <Btn active={attendance[s.id] === 'present'} color="green" onClick={() => handleSelect(s.id, 'present')} icon={<Check size={14}/>} />
                      <Btn active={attendance[s.id] === 'absent'} color="red" onClick={() => handleSelect(s.id, 'absent')} icon={<X size={14}/>} />
                      <Btn active={attendance[s.id] === 'late'} color="yellow" onClick={() => handleSelect(s.id, 'late')} icon={<Clock size={14}/>} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button 
          onClick={saveAll}
          className="w-full mt-6 py-4 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-600/20"
        >
          <Save size={20} /> บันทึกการเช็คชื่อทั้งหมด
        </button>
      </div>
    </main>
  );
}

function Btn({ active, color, onClick, icon }: any) {
  const styles: any = {
    green: active ? "bg-green-500 text-white shadow-lg shadow-green-500/20" : "bg-green-500/10 text-green-500 border-green-500/20",
    red: active ? "bg-red-500 text-white shadow-lg shadow-red-500/20" : "bg-red-500/10 text-red-500 border-red-500/20",
    yellow: active ? "bg-yellow-500 text-white shadow-lg shadow-yellow-500/20" : "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
  };
  return (
    <button onClick={onClick} className={`p-2 rounded-lg border transition-all ${styles[color]}`}>
      {icon}
    </button>
  );
}