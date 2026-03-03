'use client'; // บังคับให้หน้านี้ทำงานฝั่ง Client เพราะมีการจัดการ State และเปลี่ยนหน้า

import { useState } from 'react';
import { useRouter } from 'next/navigation'; // ใช้สำหรับการเปลี่ยนหน้าใน App Router

export default function LoginPage() {
  // สร้าง State สำหรับเก็บค่าที่พิมพ์ในช่องกรอกข้อมูล
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const router = useRouter();

  // ฟังก์ชันจัดการเมื่อกดปุ่ม "เข้าสู่ระบบ"
  const handleLogin = (e) => {
    e.preventDefault(); // ป้องกันหน้าเว็บรีเฟรช
    setError(''); // เคลียร์ข้อความ error เก่า

    // ตรวจสอบ Username และ Password ตามที่คุณกำหนด
    if (username === 'admin' && password === '1234') {
      // ถ้ารหัสถูกต้อง ให้เปลี่ยนหน้าไปที่ Dashboard
      router.push('/index');
    } else {
      // ถ้ารหัสผิด ให้แสดงข้อความแจ้งเตือน
      setError('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
    }
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-6 font-sans">
      
      <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl w-full max-w-md border border-gray-700">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">เข้าสู่ระบบ</h2>
          <p className="text-gray-400">ระบบติดตามเด็กนอกระบบการศึกษา</p>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-6">
          {/* ช่องกรอก Username */}
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-2">
              ชื่อผู้ใช้งาน
            </label>
            <input 
              type="text" 
              id="username" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required 
              placeholder="กรอกชื่อผู้ใช้งาน (admin)"
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400 transition"
            />
          </div>
          
          {/* ช่องกรอก Password */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
              รหัสผ่าน
            </label>
            <input 
              type="password" 
              id="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
              placeholder="กรอกรหัสผ่าน (1234)"
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400 transition"
            />
          </div>

          {/* แสดงข้อความ Error ถ้ารหัสผิด */}
          {error && (
            <div className="text-red-400 text-sm text-center bg-red-900/30 py-2 rounded-lg border border-red-500/50">
              {error}
            </div>
          )}

          {/* ปุ่ม Submit */}
          <button 
            type="submit" 
            className="w-full py-3 bg-blue-600 rounded-full hover:bg-blue-500 transition shadow-lg shadow-blue-500/50 font-semibold mt-4"
          >
            เข้าสู่ระบบ
          </button>
        </form>

        {/* ปุ่มกลับหน้าแรก */}
        <div className="mt-6 text-center">
          <button 
            onClick={() => router.push('/')}
            className="text-gray-400 hover:text-white transition text-sm"
          >
            &larr; กลับหน้าแรก
          </button>
        </div>
      </div>

    </main>
  );
}