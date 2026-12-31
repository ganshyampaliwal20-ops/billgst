import { NextResponse } from 'next/server';
import pool from '@/lib/db';
import { v4 as uuidv4 } from 'uuid';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const page = parseInt(searchParams.get('page') || '1');
        const limit = parseInt(searchParams.get('limit') || '500');
        const offset = (page - 1) * limit;

        const session: any = await getServerSession(authOptions as any);
        if (!session?.user?.id) {
            return NextResponse.json({ error: 'Please create an account or login to continue' }, { status: 401 });
        }

        const client = await pool.connect();
        const result = await client.query('SELECT * FROM customers WHERE created_by = $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3', [session.user.id, limit, offset]);
        client.release();
        return NextResponse.json(result.rows);
    } catch (error) {
        console.error('Error fetching customers:', error);
        return NextResponse.json({ error: 'Failed to fetch customers' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    const session: any = await getServerSession(authOptions as any);

    if (!session?.user?.id) {
        return NextResponse.json({ error: 'Please create an account or login to continue' }, { status: 401 });
    }

    const userId = session.user.id;

    try {
        const data = await request.json();
        const client = await pool.connect();

        if (!data.id) {
            data.id = uuidv4();
        }

        const openingBalance = Number(data.opening_balance ?? data.openingBalance ?? 0) || 0;
        const creditLimit = Number(data.credit_limit ?? data.creditLimit ?? 0) || 0;
        const partyType = data.type || data.partyType || null;
        const partyState = data.state || null;

        try {
            const result = await client.query(
                `INSERT INTO customers (id, name, email, phone, gstin, address, promise_date, opening_balance, credit_limit, type, state, created_by, created_at) 
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, NOW()) 
           RETURNING *`,
                [data.id, data.name, data.email || null, data.phone || null, data.gstin || null, data.address || null, data.promise_date || null, openingBalance, creditLimit, partyType, partyState, userId]
            );
            client.release();
            return NextResponse.json(result.rows[0]);
        } catch (dbError: any) {
            if (dbError?.code === '42703' || dbError?.code === '42P18') {
                await client.query(`
                    ALTER TABLE customers ADD COLUMN IF NOT EXISTS created_by UUID REFERENCES users(id);
                    ALTER TABLE customers ADD COLUMN IF NOT EXISTS promise_date DATE;
                    ALTER TABLE customers ADD COLUMN IF NOT EXISTS opening_balance DECIMAL(10,2) DEFAULT 0;
                    ALTER TABLE customers ADD COLUMN IF NOT EXISTS credit_limit DECIMAL(10,2) DEFAULT 0;
                    ALTER TABLE customers ADD COLUMN IF NOT EXISTS type VARCHAR(50);
                    ALTER TABLE customers ADD COLUMN IF NOT EXISTS state VARCHAR(100);
                `);
                const result = await client.query(
                    `INSERT INTO customers (id, name, email, phone, gstin, address, promise_date, opening_balance, credit_limit, type, state, created_by, created_at) 
               VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, NOW()) 
               RETURNING *`,
                    [data.id, data.name, data.email || null, data.phone || null, data.gstin || null, data.address || null, data.promise_date || null, openingBalance, creditLimit, partyType, partyState, userId]
                );
                client.release();
                return NextResponse.json(result.rows[0]);
            }
            client.release();
            throw dbError;
        }

    } catch (error) {
        console.error('API Error creating customer:', error);
        return NextResponse.json({ error: 'Failed to create customer' }, { status: 500 });
    }
}

export async function PUT(request: Request) {
    const session: any = await getServerSession(authOptions as any);
    if (!session?.user?.id) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const data = await request.json();
        const client = await pool.connect();

        const openingBalance = Number(data.opening_balance ?? data.openingBalance ?? 0) || 0;
        const creditLimit = Number(data.credit_limit ?? data.creditLimit ?? 0) || 0;
        const partyType = data.type || data.partyType || null;
        const partyState = data.state || null;

        try {
            const result = await client.query(
                `UPDATE customers 
                 SET name = $1, email = $2, phone = $3, gstin = $4, address = $5, promise_date = $6, opening_balance = $9, credit_limit = $10, type = $11, state = $12
                 WHERE id = $7 AND created_by = $8
                 RETURNING *`,
                [data.name, data.email || null, data.phone || null, data.gstin || null, data.address || null, data.promise_date || null, data.id, session.user.id, openingBalance, creditLimit, partyType, partyState]
            );
            client.release();
            return NextResponse.json({ success: true, data: result.rows[0] });
        } catch (dbError: any) {
            if (dbError?.code === '42703') {
                await client.query(`
                    ALTER TABLE customers ADD COLUMN IF NOT EXISTS promise_date DATE;
                    ALTER TABLE customers ADD COLUMN IF NOT EXISTS opening_balance DECIMAL(10,2) DEFAULT 0;
                    ALTER TABLE customers ADD COLUMN IF NOT EXISTS credit_limit DECIMAL(10,2) DEFAULT 0;
                    ALTER TABLE customers ADD COLUMN IF NOT EXISTS type VARCHAR(50);
                    ALTER TABLE customers ADD COLUMN IF NOT EXISTS state VARCHAR(100);
                `);
                const result = await client.query(
                    `UPDATE customers 
                     SET name = $1, email = $2, phone = $3, gstin = $4, address = $5, promise_date = $6, opening_balance = $9, credit_limit = $10, type = $11, state = $12
                     WHERE id = $7 AND created_by = $8
                     RETURNING *`,
                    [data.name, data.email || null, data.phone || null, data.gstin || null, data.address || null, data.promise_date || null, data.id, session.user.id, openingBalance, creditLimit, partyType, partyState]
                );
                client.release();
                return NextResponse.json({ success: true, data: result.rows[0] });
            }
            client.release();
            throw dbError;
        }
    } catch (error) {
        console.error('API Error updating customer:', error);
        return NextResponse.json({ error: 'Failed to update customer' }, { status: 500 });
    }
}

export async function DELETE(request: Request) {
    const session: any = await getServerSession(authOptions as any);
    if (!session?.user?.id) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');

        if (!id) {
            return NextResponse.json({ error: 'Customer ID is required' }, { status: 400 });
        }

        const client = await pool.connect();
        try {
            await client.query('DELETE FROM customers WHERE id = $1 AND created_by = $2', [id, session.user.id]);
            client.release();
            return NextResponse.json({ success: true });
        } catch (dbError: any) {
            client.release();
            // Code 23503 is foreign key violation (e.g. if invoices exist for this customer)
            if (dbError.code === '23503') {
                return NextResponse.json({ error: 'Cannot delete customer because they have existing invoices. Please delete their invoices first.' }, { status: 400 });
            }
            throw dbError;
        }
    } catch (error) {
        console.error('API Error deleting customer:', error);
        return NextResponse.json({ error: 'Failed to delete customer' }, { status: 500 });
    }
}
