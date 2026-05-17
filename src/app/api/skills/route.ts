import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json([
    { id: '1', name: 'UI Design' },
    { id: '2', name: 'Next.js' },
    { id: '3', name: 'TypeScript' }
  ]);
}
