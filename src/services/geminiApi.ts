import { CompanionMessage, LibraryBook, ThothCard } from '../types/nous';

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const data = (await response.json().catch(() => ({}))) as { error?: string } & T;
  if (!response.ok) {
    throw new Error(data.error || `Request failed with status ${response.status}`);
  }
  return data;
}

export async function fetchCardInterpretation(card: ThothCard): Promise<string> {
  const result = await postJson<{ interpretation: string }>('/api/oracle/interpret', { card });
  return result.interpretation;
}

export async function fetchDailyConnection(
  card: ThothCard,
  book: LibraryBook
): Promise<string> {
  const result = await postJson<{ reflection: string }>('/api/oracle/connection', {
    card,
    book,
  });
  return result.reflection;
}

export async function sendCompanionInquiry(params: {
  message: string;
  history: CompanionMessage[];
  card?: ThothCard;
  book?: LibraryBook;
}): Promise<string> {
  const result = await postJson<{ reply: string }>('/api/companion/chat', {
    message: params.message,
    history: params.history.map((m) => ({ role: m.role, content: m.content })),
    card: params.card,
    book: params.book,
  });
  return result.reply;
}
