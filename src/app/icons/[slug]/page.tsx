import { notFound } from 'next/navigation';
import Link from 'next/link';
import { grungeIcons, getIconById } from '../../../data/icons';
import { getProductsByIcon } from '../../../data/products';

export function generateStaticParams() {
  return grungeIcons.map(i => ({ slug: i.id }));
}

export default function IconPage({ params }: { params: { slug: string } }) {
  const icon = getIconById(params.slug);
  if (!icon) return notFound();
  const products = getProductsByIcon(icon.id);

  return (
    <div className="max-w-5xl mx-auto px-2">
      <div className="fire-bar" />

      {/* Header */}
      <div className="gc-border bg-gc-black/80 p-6 text-center" style={{ borderColor: icon.colorHex }}>
        <div className="text-5xl mb-2">
          {icon.id === 'kurt' && '🎸'}
          {icon.id === 'layne' && '🖤'}
          {icon.id === 'eddie' && '🌲'}
          {icon.id === 'chris' && '🎤'}
        </div>
        <h1 className="font-display text-4xl sm:text-5xl tracking-wider mb-1" style={{ color: icon.colorHex, textShadow: `0 0 10px ${icon.colorHex}, 0 0 20px ${icon.colorHex}` }}>
          {icon.name.toUpperCase()}
        </h1>
        <p className="font-pixel text-[10px] text-gc-silver">{icon.band}</p>
        <p className="font-comic text-sm text-gc-yellow italic mt-2">{icon.tagline}</p>
        <div className="mt-3">
          <Link href="/" className="font-pixel text-[9px] text-gc-cyan hover:text-gc-yellow">&lt;&lt; BACK TO HOME</Link>
        </div>
      </div>

      <div className="hr-90s" />

      {/* Bio */}
      <div className="gc-border bg-gc-black/80 p-4 my-4">
        <h2 className="font-display text-2xl text-gc-green neon-green tracking-wider mb-2">THE LOOK</h2>
        <p className="font-comic text-sm text-gc-silver leading-relaxed">{icon.description}</p>
        <div className="mt-3 p-2 bg-gc-darkbg border border-gc-green/20">
          <p className="font-pixel text-[8px] text-gc-yellow">SIGNATURE PIECES:</p>
          <p className="font-comic text-xs text-gc-cyan mt-1">{icon.signaturePieces}</p>
        </div>
      </div>

      <div className="fire-bar" />

      {/* Products */}
      <div className="gc-border bg-gc-black/80 p-4 my-4">
        <h2 className="font-display text-2xl tracking-wider mb-3" style={{ color: icon.colorHex }}>
          ★ {icon.name.toUpperCase()}&apos;S CLOSET ({products.length} ITEMS) ★
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {products.map(product => (
            <Link key={product.id} href={`/shop/${product.slug}`} className="block group">
              <div className="gc-card overflow-hidden">
                <div className="aspect-square relative bg-gc-darkbg overflow-hidden">
                  <img src={product.imageUrl} alt={product.name}
                    className="w-full h-full object-contain p-2 group-hover:scale-110 transition-transform duration-300" loading="lazy" />
                </div>
                <div className="p-2 border-t border-gc-green/30">
                  <p className="font-comic text-xs text-gc-cyan group-hover:text-gc-yellow line-clamp-2">{product.name}</p>
                  <p className="font-pixel text-[10px] text-gc-green mt-1">${product.price}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="text-center my-4">
        <Link href="/shop" className="font-pixel text-[10px] text-gc-green hover:text-gc-yellow mr-4">
          &gt;&gt; SHOP ALL &lt;&lt;
        </Link>
        <Link href="/" className="font-pixel text-[10px] text-gc-cyan hover:text-gc-yellow">
          &gt;&gt; HOME &lt;&lt;
        </Link>
      </div>

      <div className="fire-bar mb-4" />
    </div>
  );
}
