'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { UserPlus, ArrowLeft, Save } from 'lucide-react';
import Link from 'next/link';

export default function AddStudentPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ name: '', grade: '', risk: 'Low' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/students/add', {
      method: 'POST',
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      alert('เพิ่มรายชื่อนักเรียนสำเร็จ!');
      router.push('/index'); // กลับไปหน้า Dashboard
    }
  };

  return (
    <main className="min-h-screen bg-[#0f172a] text-white p-8">
      <div className="max-w-md mx-auto">
        <Link href="/index" className="text-slate-400 hover:text-white flex items-center gap-2 mb-6">
          <ArrowLeft size={20} /> กลับไป Dashboard
        </Link>

        <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 shadow-xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 bg-blue-600/20 rounded-lg text-blue-400">
              <UserPlus size={24} />
            </div>
            <h1 className="text-2xl font-bold">เพิ่มนักเรียนใหม่</h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">ชื่อ-นามสกุล</label>
              <input 
                type="text" required
                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">ชั้นเรียน</label>
              <input 
                type="text" required placeholder="เช่น ป.5/1"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                onChange={(e) => setFormData({...formData, grade: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">ระดับความเสี่ยง</label>
              <select 
                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 outline-none"
                onChange={(e) => setFormData({...formData, risk: e.target.value})}
              >
                <option value="Low">ปกติ (Low)</option>
                <option value="Medium">เฝ้าระวัง (Medium)</option>
                <option value="High">เสี่ยงสูง (High)</option>
              </select>
            </div>

            <button type="submit" className="w-full py-4 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold flex items-center justify-center gap-2 transition-all">
              <Save size={20} /> บันทึกข้อมูล
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}