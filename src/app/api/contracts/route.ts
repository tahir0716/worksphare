

import { NextResponse } from 'next/server';


export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const { opportunityId, professionalId, agreedAmount } = await req.json();
    
    const platformFee = agreedAmount * 0.10; // 10% commission

    const contract = await prisma.contract.create({
      data: {
        opportunityId,
        employerId: session.user.id,
        professionalId,
        agreedAmount,
        platformFee,
        status: 'ACTIVE',
        escrowStatus: 'HELD',
      },
    });

    return NextResponse.json(contract, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const contracts = await prisma.contract.findMany({
    where: {
      OR: [
        { employerId: session.user.id },
        { professionalId: session.user.id }
      ]
    },
    include: {
      opportunity: true,
      employer: { select: { name: true } },
      professional: { select: { name: true } },
    }
  });

  return NextResponse.json(contracts);
}
