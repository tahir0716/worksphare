import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: Request, { params }: { params: { userId: string } }) {
  try {
    const reputation = await prisma.reputationScore.findUnique({
      where: { userId: params.userId },
    });

    if (!reputation) {
      return NextResponse.json({ error: 'Reputation not found' }, { status: 404 });
    }

    return NextResponse.json(reputation);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
