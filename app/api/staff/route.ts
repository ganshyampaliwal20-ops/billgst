import { NextResponse } from 'next/server';
import pool from '@/lib/db';
import { v4 as uuidv4 } from 'uuid';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

let staffSchemaReady = false;
async function ensureStaffSchema(client: any) {
    if (staffSchemaReady) return;
    await client.query(`
        CREATE TABLE IF NOT EXISTS staff (
            id UUID PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            email VARCHAR(255),
            phone VARCHAR(20),
            role VARCHAR(100),
            daily_wage NUMERIC DEFAULT 0,
            created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
        )
    `);
    await client.query(`
        ALTER TABLE staff
            ADD COLUMN IF NOT EXISTS email VARCHAR(255),
            ADD COLUMN IF NOT EXISTS created_by VARCHAR(255),
            ADD COLUMN IF NOT EXISTS advance NUMERIC DEFAULT 0,
            ADD COLUMN IF NOT EXISTS advance_history JSONB DEFAULT '[]'::jsonb,
            ADD COLUMN IF NOT EXISTS salary_type VARCHAR(20) DEFAULT 'daily',
            ADD COLUMN IF NOT EXISTS monthly_salary NUMERIC DEFAULT 0,
            ADD COLUMN IF NOT EXISTS photo TEXT,
            ADD COLUMN IF NOT EXISTS is_deleted BOOLEAN DEFAULT FALSE
    `);
    staffSchemaReady = true;
}

export async function GET(request: Request) {
    let client: any;
    try {
        const { searchParams } = new URL(request.url);
        const page = parseInt(searchParams.get('page') || '1');
        const limit = parseInt(searchParams.get('limit') || '500');
        const offset = (page - 1) * limit;

        const session: any = await getServerSession(authOptions as any);
        if (!session?.user?.id) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }
        const userId = session.user.id;

        client = await pool.connect();
        await ensureStaffSchema(client);

        const result = await client.query('SELECT * FROM staff WHERE created_by = $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3', [userId, limit, offset]);
        return NextResponse.json(result.rows);
    } catch (error) {
        console.error('Error fetching staff:', error);
        return NextResponse.json({ error: 'Failed to fetch staff' }, { status: 500 });
    } finally {
        if (client) client.release();
    }
}

export async function POST(req: Request) {
    let client: any;
    try {
        const session: any = await getServerSession(authOptions as any);
        if (!session?.user?.id) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }
        const userId = session.user.id;

        const body = await req.json();
        const { id, name, phone, role, daily_wage, advance, advance_history, salary_type, monthly_salary, photo } = body;
        
        if (!name) {
            return NextResponse.json({ error: 'Name is required' }, { status: 400 });
        }

        const staffId = id || uuidv4();
        const advNum = Number(advance) || 0;
        const safeHistory = Array.isArray(advance_history)
            ? advance_history
            : advNum > 0
                ? [{ id: uuidv4(), date: new Date().toISOString().split('T')[0], amount: advNum, note: 'Advance', created_at: new Date().toISOString() }]
                : [];
        
        client = await pool.connect();
        await ensureStaffSchema(client);

        await client.query(
            `INSERT INTO staff (id, name, email, phone, role, daily_wage, advance, advance_history, created_by, salary_type, monthly_salary, photo) 
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8::jsonb, $9, $10, $11, $12)`,
            [staffId, name, body.email?.trim() || '', phone || '', role || 'Worker', daily_wage || 0, advNum, JSON.stringify(safeHistory), userId, salary_type || 'daily', monthly_salary || 0, photo || null]
        );
        
        return NextResponse.json({ success: true, id: staffId });
    } catch (error) {
        console.error('Error creating staff:', error);
        return NextResponse.json({ error: 'Failed to create staff' }, { status: 500 });
    } finally {
        if (client) client.release();
    }
}

export async function PUT(req: Request) {
    try {
        const session: any = await getServerSession(authOptions as any);
        if (!session?.user?.id) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }
        const userId = session.user.id;

        const body = await req.json();
        const { id, name, phone, role, daily_wage, advance, advance_history, salary_type, monthly_salary, photo } = body;
        
        if (!id || !name) {
            return NextResponse.json({ error: 'ID and Name are required' }, { status: 400 });
        }

        const client = await pool.connect();
        await client.query('ALTER TABLE staff ADD COLUMN IF NOT EXISTS advance NUMERIC DEFAULT 0');
        await client.query(`ALTER TABLE staff ADD COLUMN IF NOT EXISTS advance_history JSONB DEFAULT '[]'::jsonb`);
        await client.query('ALTER TABLE staff ADD COLUMN IF NOT EXISTS salary_type VARCHAR(20) DEFAULT \'daily\'');
        await client.query('ALTER TABLE staff ADD COLUMN IF NOT EXISTS monthly_salary NUMERIC DEFAULT 0');
        await client.query('ALTER TABLE staff ADD COLUMN IF NOT EXISTS photo TEXT');
        await client.query('ALTER TABLE staff ADD COLUMN IF NOT EXISTS is_deleted BOOLEAN DEFAULT FALSE');
        
        const historyJson = Array.isArray(advance_history) ? JSON.stringify(advance_history) : null;
        await client.query(
            `UPDATE staff SET name = $1, email = $2, phone = $3, role = $4, daily_wage = $5, advance = $6, advance_history = COALESCE($7::jsonb, advance_history), salary_type = $8, monthly_salary = $9, photo = $10 WHERE id = $11 AND created_by = $12`,
            [name, body.email?.trim() || '', phone || '', role || 'Worker', daily_wage || 0, Number(advance) || 0, historyJson, salary_type || 'daily', monthly_salary || 0, photo || null, id, userId]
        );
        
        client.release();
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Error updating staff:', error);
        return NextResponse.json({ error: 'Failed to update staff' }, { status: 500 });
    }
}

export async function DELETE(req: Request) {
    try {
        const session: any = await getServerSession(authOptions as any);
        if (!session?.user?.id) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }
        const userId = session.user.id;

        const { searchParams } = new URL(req.url);
        const id = searchParams.get('id');
        
        if (!id) {
            return NextResponse.json({ error: 'Staff ID is required' }, { status: 400 });
        }

        const client = await pool.connect();
        await client.query(`UPDATE staff SET is_deleted = TRUE WHERE id = $1 AND created_by = $2`, [id, userId]);
        
        client.release();
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Error deleting staff:', error);
        return NextResponse.json({ error: 'Failed to delete staff' }, { status: 500 });
    }
}
