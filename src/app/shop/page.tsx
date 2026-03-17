'use client';
import Link from 'next/link';
import { useState, useMemo } from 'react';
import { getAllProducts } from '../../data/products';
import { Category, Icon } from '../../types';

const categories: { label: string; value: Category | 'all' }[] = [
  { label: 'ALL', value: 'all' },
  { label: 'BAND TEES', value: 'band-tees' },
  { label: 'FLANNELS', value: 'flannels' },
  { label: 'BOTTOMS', value: 'bottoms' },
  { label: 'FOOTWEAR', value: 'footwear' },
  { label: 'OUTERWEAR', value: 'outerwear' },
  { label: 'ACCESSORIES', value: 'accessories' },
];

const icons: { label: string; value: Icon | 'all' }[] = [
  { label: 'ALL ICONS', value: 'all' },
  { label: 'KURT', value: 'kurt' },
  { label: 'LAYNE', value: 'layne' },
  { label: 'EDDIE', value: 'eddie' },
  { label: 'CHRIS', value: 'chris' },
  { label: 'ESSENTIALS', value: 'general' },
];

export default function ShopPage() {
  const all = getAllProducts();
  const [cat, setCat] = useState<Category | 'all'>('all');
  const [icon, setIcon] = useState<Icon | 'all'>('all');

  const filtered = useMemo(() => {
    return all.filter(p => {
      if (cat !== 'all' && p.category !== cat) return false;
      if (icon !== 'all' && p.icon !== icon) return false;
      return true;
    });
  }, [all, cat, icon]);

  return (
    <div className="max-w-5xl mx-auto px-2">
      <div className="fire-bar" />

      {/* Header */}
      <div className="gc-border bg-gc-black/80 p-4 text-center">
        <h1 className="font-display text-4xl text-gc-green neon-green tracking-wider mb-1">★ THE SHOP ★</h1>
        <p className="font-comic text-sm text-gc-yellow">{all.length} grunge items &bull; All with real purchase links</p>
        <div className="mt-3">
          <Link href="/" className="font-pixel text-[9px] text-gc-cyan hover:text-gc-yellow">&lt;&lt; BACK TO HOME</Link>
        </div>
      </div>

      <div className="hr-90s" />

      {/* Filters */}
      <div className="gc-border bg-gc-black/80 p-3">
        <p className="font-pixel text-[8px] text-gc-yellow mb-2">FILTER BY CATEGORY:</p>
        <div className="flex flex-wrap gap-1 mb-3">
          {categories.map(c => (
            <button key={c.value} onClick={() => setCat(c.value)}
              className={`font-pixel text-[8px] px-2 py-1 border transition-all ${cat === c.value ? 'bg-gc-green text-gc-black border-gc-green' : 'text-gc-green border-gc-green/30 hover:border-gc-green'}`}>
              {c.label}
            </button>
          ))}
        </div>
        <p className="font-pixel text-[8px] text-gc-hotpink mb-2">FILTER BY ICON:</p>
        <div className="flex flex-wrap gap-1">
          {icons.map(ic => (
            <button key={ic.value} onClick={() => setIcon(ic.value)}
              className={`font-pixel text-[8px] px-2 py-1 border transition-all ${icon === ic.value ? 'bg-gc-hotpink text-gc-black border-gc-hotpink' : 'text-gc-hotpink border-gc-hotpink/30 hover:border-gc-hotpink'}`}>
              {ic.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="gc-border bg-gc-black/80 p-3 my-4">
        <p className="font-pixel text-[8px] text-gc-silver mb-3">SHOWING {filtered.length} ITEMS</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {filtered.map(product => (
            <Link key={product.id} href={`/shop/${product.slug}`} className="block group">
              <div className="gc-card overflow-hidden">
                <div className="aspect-square relative bg-gc-darkbg overflow-hidden">
                  <img src={product.imageUrl} alt={product.name}
                    className="w-full h-full object-contain p-2 group-hover:scale-110 transition-transform duration-300" loading="lazy" />
                  <div className="absolute top-1 left-1">
                    <span className="font-pixel text-[7px] px-1 py-0.5 bg-gc-hotpink text-white">{product.iconName}</span>
                  </div>
                </div>
                <div className="p-2 border-t border-gc-green/30">
                  <p className="font-comic text-xs text-gc-cyan group-hover:text-gc-yellow line-clamp-2">{product.name}</p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="font-pixel text-[10px] text-gc-green">${product.price}</span>
                    <span className="font-pixel text-[7px] text-gc-silver uppercase">{product.category}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="fire-bar mb-4" />
    </div>
  );
}
