import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: Request, { params }: { params: { username: string } }) {
  try {
    const user = await prisma.user.findFirst({
      where: {
        OR: [
          { id: params.username },
          { name: { contains: params.username, mode: 'insensitive' } }
        ]
      },
      select: {
        id: true,
        name: true,
        headline: true,
        bio: true,
        location: true,
        profilePhoto: true,
        role: true,
        isVerified: true,
        skills: { include: { skill: true } },
        workHistory: true,
        portfolioItems: true,
        reputationScore: true,
      }
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json(user);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
