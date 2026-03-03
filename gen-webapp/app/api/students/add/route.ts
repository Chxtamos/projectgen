import pool from '@/lib/db';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { name, grade, risk } = await req.json();
    
    // บันทึกลงตาราง students (ค่าเริ่มต้น attendance จะเป็น unmarked ตาม Logic ที่เราวางไว้)
    const result = await pool.query(
      'INSERT INTO students (name, grade, risk) VALUES ($1, $2, $3) RETURNING *',
      [name, grade, risk]
    );

    return NextResponse.json(result.rows[0]);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}