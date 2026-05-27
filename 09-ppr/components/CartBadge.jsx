import { cookies } from 'next/headers';

// This component reads cookies — a DYNAMIC API. Anything that reads cookies(),
// headers(), or searchParams in Next App Router forces the component into
// dynamic rendering. Wrapped in <Suspense> on the product page, this becomes
// the "dynamic hole" that PPR streams in AFTER the static shell.
export async function CartBadge() {
  const cookieStore = await cookies();
  const count = Number(cookieStore.get('cart_count')?.value || 0);
  return (
    <span className="badge" style={{ marginLeft: '0.5rem' }}>
      Cart: {count}
    </span>
  );
}
