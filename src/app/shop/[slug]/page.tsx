import { notFound } from 'next/navigation';
import Link from 'next/link';
import { products, getProductBySlug } from '../../../data/products';

export function generateStaticParams() {
  return products.map(p => ({ slug: p.slug }));
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) return notFound();

  return (
    <div className="max-w-5xl mx-auto px-2">
      <div className="fire-bar" />

      {/* Breadcrumb */}
      <div className="gc-border bg-gc-black/80 p-2">
        <span className="font-pixel text-[8px] text-gc-silver">
          <Link href="/" className="text-gc-cyan hover:text-gc-yellow">HOME</Link>
          {' > '}
          <Link href="/shop" className="text-gc-cyan hover:text-gc-yellow">SHOP</Link>
          {' > '}
          <span className="text-gc-green">{product.name.toUpperCase()}</span>
        </span>
      </div>

      <div className="hr-90s" />

      {/* Product detail */}
      <div className="gc-border bg-gc-black/80 p-4 my-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Image */}
          <div className="gc-card p-4">
            <div className="aspect-square relative bg-gc-darkbg">
              <img src={product.imageUrl} alt={product.name}
                className="w-full h-full object-contain p-4" />
            </div>
          </div>

          {/* Info */}
          <div>
            <span className="font-pixel text-[8px] text-gc-hotpink">{product.iconName.toUpperCase()}</span>
            <h1 className="font-display text-3xl text-gc-green neon-green tracking-wider mt-1">{product.name.toUpperCase()}</h1>
            <p className="font-comic text-sm text-gc-silver mt-1">{product.brand}</p>

            <div className="my-4 p-3 bg-gc-darkbg border-2 border-gc-green/30">
              <span className="font-display text-4xl text-gc-yellow neon-yellow">${product.price}</span>
            </div>

            <p className="font-comic text-sm text-gc-silver leading-relaxed mb-4">
              {product.description}
            </p>

            <div className="flex flex-wrap gap-1 mb-4">
              {product.tags.map(tag => (
                <span key={tag} className="font-pixel text-[7px] text-gc-cyan border border-gc-cyan/30 px-2 py-0.5">
                  {tag}
                </span>
              ))}
            </div>

            {/* Buy button */}
            <a href={product.affiliateUrl} target="_blank" rel="noopener noreferrer"
              className="block w-full text-center font-pixel text-sm bg-gc-green text-gc-black py-3 hover:bg-gc-yellow transition-colors tracking-wider">
              &gt;&gt;&gt; BUY ON AMAZON &lt;&lt;&lt;
            </a>

            <p className="font-pixel text-[7px] text-gc-silver/50 mt-2 text-center">
              Affiliate link — supports GrungeWear.net at no extra cost to you
            </p>
          </div>
        </div>
      </div>

      <div className="text-center my-4">
        <Link href="/shop" className="font-pixel text-[10px] text-gc-cyan hover:text-gc-yellow">
          &lt;&lt; BACK TO SHOP
        </Link>
      </div>

      <div className="fire-bar mb-4" />
    </div>
  );
}
