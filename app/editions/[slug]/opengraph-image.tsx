/**
 * Per-edition OG card. Next.js wires this into the edition page's og:image
 * automatically, so shared edition links (LinkedIn, Telegram, Kit) get the
 * branded card instead of a 404. Same card renderer as articles.
 */
import { renderOgCard } from '../../../lib/og-card';
import { getEdition } from '../../../lib/editions';

export const runtime = 'nodejs';

export const alt = 'MonoKromatik Edition';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const edition = getEdition(slug);

  if (!edition) {
    return renderOgCard({ title: 'MonoKromatik Edition', category: 'Digital issue' });
  }

  return renderOgCard({
    title: edition.title,
    category: `Edition ${edition.number}`,
  });
}
