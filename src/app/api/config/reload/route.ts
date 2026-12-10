import { NextResponse } from 'next/server';
import { trident, TridentError } from '@/lib/trident';
import { reloadAnswer } from '@/lib/panel/reload-answer';

export async function POST() {
  try {
    const { status, body } = reloadAnswer(await trident.reload());
    return NextResponse.json(body, { status });
  } catch (err) {
    if (err instanceof TridentError) {
      return NextResponse.json({ error: err.message }, { status: err.statusCode || 502 });
    }
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}
