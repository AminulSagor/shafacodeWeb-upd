import { NextResponse } from 'next/server';

/**
 * Unknown /api paths answer with a small JSON 404 instead of falling through
 * to the marketing catch-all page.
 */
const notFound = () => NextResponse.json({ error: 'Not found' }, { status: 404 });

export {
  notFound as GET,
  notFound as POST,
  notFound as PUT,
  notFound as PATCH,
  notFound as DELETE,
};
