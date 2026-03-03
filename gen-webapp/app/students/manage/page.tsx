'use client';

import { useState, useEffect } from 'react';
import { Search, Trash2, ArrowLeft, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function ManageStudentsPage() {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  useEffect(() => {
    fetch('/api/students').then(res => res.json()).then(data => setStudents(data));
  }, []);

  // ฟังก์ชันกรองรายชื่อตามคำค้นหา
  const filteredStudents = students.filter((s: any) =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleSelect = (id: number) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleDelete = async () => {
    if (selectedIds.length === 0) return;
    
    if (confirm(`ยืนยันการลบนักเรียน ${selectedIds.length} คน?`)) {
      try {
        // 🎯 เช็ค Path ให้ดี: /api/students/delete
        const res = await fetch('/api/students/delete', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ ids: selectedIds }),
        });

        if (res.ok) {
          alert('ลบข้อมูลสำเร็จ!');
          // 🌟 สเต็ปสำคัญ: ลบออกจาก State ทันทีเพื่อให้ชื่อหายไปจากหน้าจอ
          setStudents((prev) => prev.filter((s: any) => !selectedIds.includes(s.id)));
          setSelectedIds([]); // ล้างค่าที่เลือกไว้
        } else {
          const err = await res.json();
          alert('เกิดข้อผิดพลาด: ' + err.error);
        }
      } catch (error) {
        console.error('Fetch Error:', error);
        alert('ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้');
      }
    }
  };

  return (
    <main className="min-h-screen bg-[#0f172a] text-white p-8">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <Link href="/index" className="text-slate-400 hover:text-white flex items-center gap-2">
            <ArrowLeft size={20} /> กลับไป Dashboard
          </Link>
          <h1 className="text-2xl font-bold">จัดการรายชื่อนักเรียน</h1>
        </header>

        {/* ส่วน Search และปุ่มลบ */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 text-slate-500" size={20} />
            <input 
              type="text"
              placeholder="ค้นหาชื่อนักเรียน..."
              className="w-full bg-slate-800 border border-slate-700 rounded-xl py-2.5 pl-10 pr-4 outline-none focus:ring-2 focus:ring-blue-500"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <button 
            onClick={handleDelete}
            disabled={selectedIds.length === 0}
            className={`flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-bold transition-all ${
              selectedIds.length > 0 ? 'bg-red-600 hover:bg-red-500 shadow-lg shadow-red-600/20' : 'bg-slate-700 text-slate-500 cursor-not-allowed'
            }`}
          >
            <Trash2 size={18} /> ลบที่เลือก ({selectedIds.length})
          </button>
        </div>

        {/* รายการนักเรียน */}
        <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden shadow-xl">
          <table className="w-full text-left">
            <thead className="bg-slate-900/50 text-slate-400 text-sm">
              <tr>
                <th className="p-4 w-12">
                   <input 
                    type="checkbox" 
                    onChange={(e) => {
                      if(e.target.checked) setSelectedIds(filteredStudents.map((s:any) => s.id));
                      else setSelectedIds([]);
                    }}
                   />
                </th>
                <th className="p-4 font-medium">รายชื่อนักเรียน</th>
                <th className="p-4 font-medium">ชั้นเรียน</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {filteredStudents.length > 0 ? (
                filteredStudents.map((s: any) => (
                  <tr key={s.id} className={`hover:bg-slate-700/30 transition-colors ${selectedIds.includes(s.id) ? 'bg-red-500/5' : ''}`}>
                    <td className="p-4 text-center">
                      <input 
                        type="checkbox" 
                        checked={selectedIds.includes(s.id)}
                        onChange={() => toggleSelect(s.id)}
                        className="w-4 h-4 accent-red-500"
                      />
                    </td>
                    <td className="p-4 font-medium">{s.name}</td>
                    <td className="p-4 text-slate-400">{s.grade}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} className="p-10 text-center text-slate-500 italic">ไม่พบรายชื่อนักเรียนที่ค้นหา</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}