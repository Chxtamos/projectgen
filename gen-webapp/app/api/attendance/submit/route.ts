import pool from '@/lib/db';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { records } = await req.json(); 
    const client = await pool.connect();

    try {
      await client.query('BEGIN'); 
      
      // วนลูปบันทึกทีละคน
      for (const [studentId, status] of Object.entries(records)) {
        await client.query(`
          INSERT INTO attendance_logs (student_id, status, check_date)
          VALUES ($1, $2, CURRENT_DATE)
          ON CONFLICT (student_id, check_date) 
          DO UPDATE SET status = EXCLUDED.status
        `, [studentId, status]);
      }
      
      await client.query('COMMIT');
      return NextResponse.json({ success: true });
    } catch (e: any) {
      await client.query('ROLLBACK');
      throw e;
    } finally {
      client.release();
    }
  } catch (error: any) {
    console.error('Attendance Submit Error:', error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}