import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import pool from '@/lib/db';

async function ensureReviewColumn() {
    await pool.query(
        'ALTER TABLE users ADD COLUMN IF NOT EXISTS play_store_reviewed BOOLEAN DEFAULT FALSE'
    );
}

export async function GET() {
    try {
        const session: any = await getServerSession(authOptions as any);
        if (!session?.user?.id) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const userId = session.user.id;
        try {
            const result = await pool.query(
                'SELECT play_store_reviewed FROM users WHERE id = $1',
                [userId]
            );
            return NextResponse.json({
                reviewed: Boolean(result.rows[0]?.play_store_reviewed),
            });
        } catch (dbError: any) {
            if (dbError?.code === '42703') {
                await ensureReviewColumn();
                const retry = await pool.query(
                    'SELECT play_store_reviewed FROM users WHERE id = $1',
                    [userId]
                );
                return NextResponse.json({
                    reviewed: Boolean(retry.rows[0]?.play_store_reviewed),
                });
            }
            throw dbError;
        }
    } catch (error) {
        console.error('Review prompt GET error:', error);
        return NextResponse.json({ error: 'Failed to check review status' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const session: any = await getServerSession(authOptions as any);
        if (!session?.user?.id) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await req.json().catch(() => ({}));
        const reviewed = body?.reviewed !== false;
        const userId = session.user.id;

        try {
            await pool.query(
                'UPDATE users SET play_store_reviewed = $1 WHERE id = $2',
                [reviewed, userId]
            );
        } catch (dbError: any) {
            if (dbError?.code === '42703') {
                await ensureReviewColumn();
                await pool.query(
                    'UPDATE users SET play_store_reviewed = $1 WHERE id = $2',
                    [reviewed, userId]
                );
            } else {
                throw dbError;
            }
        }

        return NextResponse.json({ success: true, reviewed });
    } catch (error) {
        console.error('Review prompt POST error:', error);
        return NextResponse.json({ error: 'Failed to update review status' }, { status: 500 });
    }
}
