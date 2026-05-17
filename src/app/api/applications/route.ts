

import { NextResponse } from 'next/server';

import { applicationSchema } from '@/lib/validation';

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const validatedData = applicationSchema.parse(body);

    const application = await prisma.application.create({
      data: {
        ...validatedData,
        applicantId: session.user.id,
      },
    });

    return NextResponse.json(application, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const applications = await prisma.application.findMany({
    where: { applicantId: session.user.id },
    include: {
      opportunity: {
        include: {
          employer: { select: { name: true } },
        },
      },
    },
  });

  return NextResponse.json(applications);
}
