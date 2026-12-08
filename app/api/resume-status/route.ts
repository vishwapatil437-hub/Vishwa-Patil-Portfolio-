import { NextResponse } from 'next/server';
import fs from 'node:fs';
import path from 'node:path';

export async function GET() {
  const resumePath = path.join(process.cwd(), 'public', 'resume.pdf');
  const available = fs.existsSync(resumePath);
  return NextResponse.json({ available }, { status: 200 });
}
