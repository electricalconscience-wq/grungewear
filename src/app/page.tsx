import Link from 'next/link';
import { getFeaturedProducts, getAllProducts } from '../data/products';
import { grungeIcons } from '../data/icons';

export default function HomePage() {
  const featured = getFeaturedProducts();
  const all = getAllProducts();

  return (
    <div className="max-w-5xl mx-auto px-2">
      {/* ===== FIRE BAR TOP ===== */}
      <div className="fire-bar" />

      {/* ===== MARQUEE ===== */}
      <div className="bg-gc-darkbg border-b-2 border-gc-green overflow-hidden py-1">
        <div className="marquee-track animate-marquee">
          {[...Array(2)].map((_, i) => (
            <span key={i} className="inline-block whitespace-nowrap">
              <span className="font-pixel text-[10px] text-gc-yellow px-4">
                ★ WELCOME TO GRUNGEWEAR.NET ★ YOUR #1 SOURCE FOR GRUNGE FASHION ★ KURT COBAIN ★ LAYNE STALEY ★ EDDIE VEDDER ★ CHRIS CORNELL ★ BAND TEES ★ FLANNELS ★ DOC MARTENS ★ BEST VIEWED IN NETSCAPE NAVIGATOR 4.0 ★ 800x600 RESOLUTION ★
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* ===== HEADER / TITLE ===== */}
      <div className="text-center py-6 border-b-2 border-gc-green bg-gc-black relative">
        {/* Under construction banner */}
        <div className="under-construction inline-block mb-4">
          <div className="under-construction-inner">
            <span className="font-pixel text-[8px] text-gc-yellow animate-blink">⚠ UNDER CONSTRUCTION ⚠</span>
          </div>
        </div>

        <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl text-gc-green neon-green tracking-wider mb-2">
          GRUNGEWEAR.NET
        </h1>
        <p className="font-comic text-lg sm:text-xl text-gc-yellow mb-1">
          ~ Dress Like a 90s Icon ~
        </p>
        <p className="font-pixel text-[8px] text-gc-cyan">
          EST. 1996 (not really) &bull; SEATTLE, WA &bull; {all.length} ITEMS IN STOCK
        </p>

        {/* Star separator */}
        <div className="star-sep mt-4 text-lg">★ ☆ ★ ☆ ★ ☆ ★ ☆ ★</div>
      </div>

      {/* ===== NAVIGATION — old school link bar ===== */}
      <nav className="gc-border-yellow bg-gc-darkbg p-2 flex flex-wrap items-center justify-center gap-1 text-center">
        <Link href="/" className="font-pixel text-[9px] text-gc-green hover:text-gc-yellow px-3 py-1 border border-gc-green/30 hover:border-gc-yellow hover:bg-gc-yellow/10 transition-all">
          [HOME]
        </Link>
        <Link href="/shop" className="font-pixel text-[9px] text-gc-green hover:text-gc-yellow px-3 py-1 border border-gc-green/30 hover:border-gc-yellow hover:bg-gc-yellow/10 transition-all">
          [SHOP ALL]
        </Link>
        {grungeIcons.map(icon => (
          <Link key={icon.id} href={`/icons/${icon.id}`} className="font-pixel text-[9px] text-gc-hotpink hover:text-gc-yellow px-3 py-1 border border-gc-hotpink/30 hover:border-gc-yellow hover:bg-gc-yellow/10 transition-all uppercase">
            [{icon.name}]
          </Link>
        ))}
        <Link href="/about" className="font-pixel text-[9px] text-gc-cyan hover:text-gc-yellow px-3 py-1 border border-gc-cyan/30 hover:border-gc-yellow hover:bg-gc-yellow/10 transition-all">
          [ABOUT]
        </Link>
      </nav>

      {/* ===== RAINBOW HR ===== */}
      <div className="hr-90s" />

      {/* ===== GRUNGE ICONS GRID ===== */}
      <section className="gc-border bg-gc-black/80 p-4 my-4">
        <h2 className="font-display text-3xl text-gc-yellow neon-yellow text-center mb-1 tracking-wider">
          ~ GRUNGE ICONS ~
        </h2>
        <p className="font-comic text-sm text-gc-silver text-center mb-4">Click an icon to see their signature pieces!</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {grungeIcons.map(icon => (
            <Link key={icon.id} href={`/icons/${icon.id}`} className="block group">
              <div className="gc-card p-4 text-center h-full" style={{ borderColor: icon.colorHex }}>
                <div className="text-4xl mb-2">
                  {icon.id === 'kurt' && '🎸'}
                  {icon.id === 'layne' && '🖤'}
                  {icon.id === 'eddie' && '🌲'}
                  {icon.id === 'chris' && '🎤'}
                </div>
                <h3 className="font-display text-lg tracking-wider group-hover:animate-rainbow" style={{ color: icon.colorHex }}>
                  {icon.name.toUpperCase()}
                </h3>
                <p className="font-pixel text-[8px] text-gc-silver mt-1">{icon.band}</p>
                <p className="font-comic text-[11px] text-gc-green/60 mt-2 italic line-clamp-2">{icon.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ===== FIRE BAR ===== */}
      <div className="fire-bar" />

      {/* ===== FEATURED PRODUCTS ===== */}
      <section className="gc-border bg-gc-black/80 p-4 my-4">
        <h2 className="font-display text-3xl text-gc-green neon-green text-center mb-1 tracking-wider">
          ★ HOT ITEMS ★
        </h2>
        <p className="font-comic text-sm text-gc-hotpink text-center mb-4">
          ~*~ Our most popular grunge gear ~*~
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {featured.map(product => (
            <Link key={product.id} href={`/shop/${product.slug}`} className="block group">
              <div className="gc-card overflow-hidden">
                <div className="aspect-square relative bg-gc-darkbg overflow-hidden">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-contain p-2 group-hover:scale-110 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute top-1 left-1">
                    <span className="font-pixel text-[7px] px-1 py-0.5 bg-gc-hotpink text-white">
                      {product.iconName}
                    </span>
                  </div>
                </div>
                <div className="p-2 border-t border-gc-green/30">
                  <p className="font-comic text-xs text-gc-cyan group-hover:text-gc-yellow line-clamp-2">{product.name}</p>
                  <p className="font-pixel text-[10px] text-gc-green mt-1">${product.price}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-4">
          <Link href="/shop" className="font-pixel text-[10px] text-gc-black bg-gc-green hover:bg-gc-yellow px-6 py-2 inline-block transition-colors">
            &gt;&gt;&gt; VIEW ALL {all.length} ITEMS &lt;&lt;&lt;
          </Link>
        </div>
      </section>

      {/* ===== RAINBOW HR ===== */}
      <div className="hr-90s" />

      {/* ===== GUESTBOOK / INFO SECTION ===== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
        {/* Welcome message */}
        <div className="gc-border bg-gc-black/80 p-4">
          <h3 className="font-display text-xl text-gc-hotpink neon-pink tracking-wider mb-2">WELCOME!!</h3>
          <p className="font-comic text-sm text-gc-silver leading-relaxed">
            Welcome to <span className="text-gc-green">GrungeWear.net</span> — the internet&apos;s #1 source for grunge fashion!!
            We&apos;ve cataloged the signature looks of the four kings of Seattle grunge:
            <span className="text-gc-red"> Kurt Cobain</span>,
            <span className="text-gc-purple"> Layne Staley</span>,
            <span className="text-gc-green"> Eddie Vedder</span>, and
            <span className="text-gc-orange"> Chris Cornell</span>.
            Every item has a real purchase link. This site is best viewed at 800x600 resolution in Netscape Navigator.
          </p>
          <p className="font-comic text-xs text-gc-yellow mt-3">
            ★ All product links support this site through the Amazon Associates program ★
          </p>
        </div>

        {/* Visitor counter / webring */}
        <div className="flex flex-col gap-3">
          <div className="gc-border-pink bg-gc-black/80 p-4 text-center">
            <p className="font-pixel text-[8px] text-gc-silver mb-2">YOU ARE VISITOR NUMBER:</p>
            <div className="inline-flex gap-0.5">
              {['0','0','8','4','2','0'].map((d, i) => (
                <span key={i} className="font-mono text-xl bg-gc-darkgray text-gc-green border border-gc-green/40 w-7 h-8 flex items-center justify-center">
                  {d}
                </span>
              ))}
            </div>
            <p className="font-pixel text-[7px] text-gc-silver mt-2">SINCE MARCH 1996</p>
          </div>

          {/* Webring */}
          <div className="webring-box">
            <p className="font-pixel text-[7px] text-gc-cyan mb-1">SEATTLE GRUNGE WEBRING</p>
            <div className="flex items-center justify-center gap-2">
              <span className="font-comic text-xs text-gc-silver">&lt;&lt; Prev</span>
              <span className="font-pixel text-[8px] text-gc-yellow border border-gc-yellow/40 px-2 py-0.5">
                ★ Ring Hub ★
              </span>
              <span className="font-comic text-xs text-gc-silver">Next &gt;&gt;</span>
            </div>
            <p className="font-pixel text-[6px] text-gc-silver/50 mt-1">This site is part of the Seattle Grunge Webring</p>
          </div>

          {/* Best viewed badge */}
          <div className="gc-border bg-gc-black/80 p-2 text-center">
            <p className="font-pixel text-[7px] text-gc-silver">
              ★ BEST VIEWED WITH ★
            </p>
            <p className="font-comic text-xs text-gc-cyan">Netscape Navigator 4.0</p>
            <p className="font-pixel text-[7px] text-gc-silver">800 x 600 &bull; 256 Colors</p>
          </div>
        </div>
      </div>

      {/* ===== FIRE BAR BOTTOM ===== */}
      <div className="fire-bar" />

      {/* ===== FOOTER ===== */}
      <footer className="gc-border bg-gc-black/80 p-4 my-4 text-center">
        <div className="star-sep mb-3 text-sm">★ ☆ ★ ☆ ★ ☆ ★</div>
        <p className="font-comic text-sm text-gc-silver">
          &copy; 1996-{new Date().getFullYear()} GrungeWear.net &bull; All Rights Reserved
        </p>
        <p className="font-pixel text-[7px] text-gc-green mt-2">
          AFFILIATE DISCLOSURE: GRUNGEWEAR.NET IS A PARTICIPANT IN THE AMAZON ASSOCIATES PROGRAM
        </p>
        <p className="font-pixel text-[7px] text-gc-silver/50 mt-1">
          NOT AFFILIATED WITH ANY BAND OR RECORD LABEL &bull; FAN PROJECT
        </p>
        <div className="hr-90s mt-3" />
        <p className="font-comic text-xs text-gc-hotpink mt-2 italic">
          &quot;I&apos;d rather be hated for who I am than loved for who I&apos;m not.&quot; — Kurt Cobain
        </p>
        <p className="font-pixel text-[8px] text-gc-yellow mt-3 animate-blink">
          ★ SIGN OUR GUESTBOOK ★
        </p>
      </footer>

      <div className="fire-bar mb-4" />
    </div>
  );
}
