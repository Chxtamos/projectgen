import pool from '@/lib/db';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { ids } = await req.json(); // รับ [1, 2, 3]

    // 1. ลบข้อมูลในตาราง attendance_logs ที่เชื่อมกับเด็กกลุ่มนี้ก่อน
    await pool.query('DELETE FROM attendance_logs WHERE student_id = ANY($1)', [ids]);
    
    // 2. ลบรายชื่อเด็กออกจากตาราง students
    const result = await pool.query('DELETE FROM students WHERE id = ANY($1)', [ids]);

    return NextResponse.json({ success: true, deletedCount: result.rowCount });
  } catch (error: any) {
    console.error('Delete API Error:', error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}