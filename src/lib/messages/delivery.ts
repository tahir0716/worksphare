export function parseDeliveryDeadlineMs(terms: string): number {
  const lower = terms.toLowerCase();

  const weekMatch = lower.match(/(\d+)\s*[-]?\s*weeks?/);
  if (weekMatch) {
    return parseInt(weekMatch[1], 10) * 7 * 24 * 60 * 60 * 1000;
  }

  const dayMatch = lower.match(/(\d+)\s*[-]?\s*days?/);
  if (dayMatch) {
    return parseInt(dayMatch[1], 10) * 24 * 60 * 60 * 1000;
  }

  return 14 * 24 * 60 * 60 * 1000;
}

type ThreadFileMessage = {
  id: string;
  type?: string;
  sender: 'me' | 'them' | 'system';
  fileData?: { name: string; size: string };
};

export function getOfferDeliverables(
  offerMsgId: string,
  messages: ThreadFileMessage[],
  storedDeliverables: Record<string, Array<{ name: string; size: string }>> = {}
): Array<{ name: string; size: string }> {
  if (storedDeliverables[offerMsgId]?.length) {
    return storedDeliverables[offerMsgId];
  }

  const offerIdx = messages.findIndex((m) => m.id === offerMsgId);
  if (offerIdx < 0) return [];

  return messages
    .slice(offerIdx + 1)
    .filter((m) => m.type === 'file' && m.fileData && m.sender === 'them')
    .map((m) => ({ name: m.fileData!.name, size: m.fileData!.size }));
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}
