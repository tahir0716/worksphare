

import { NextResponse } from 'next/server';

import { uploadToCloudinary } from '@/lib/cloudinary';

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;
    const documentType = formData.get('documentType') as string;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const fileBase64 = `data:${file.type};base64,${buffer.toString('base64')}`;

    const uploadResult = await uploadToCloudinary(fileBase64, 'verifications');

    const verificationDoc = await prisma.verificationDocument.create({
      data: {
        userId: session.user.id,
        documentType,
        fileUrl: uploadResult.url,
        fileKey: uploadResult.public_id,
        status: 'PENDING',
      },
    });

    return NextResponse.json(verificationDoc, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
