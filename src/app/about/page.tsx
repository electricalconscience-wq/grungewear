import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-2">
      <div className="fire-bar" />

      <div className="gc-border bg-gc-black/80 p-6 my-4">
        <h1 className="font-display text-4xl text-gc-green neon-green tracking-wider text-center mb-4">ABOUT GRUNGEWEAR.NET</h1>
        <div className="hr-90s" />

        <div className="font-comic text-sm text-gc-silver leading-relaxed space-y-4 mt-4">
          <p>
            Welcome to <span className="text-gc-green">GrungeWear.net</span> — a love letter to the fashion of 90s Seattle grunge.
          </p>
          <p>
            We&apos;ve cataloged the signature clothing of four grunge legends:
            <span className="text-gc-red"> Kurt Cobain</span> (Nirvana),
            <span className="text-gc-purple"> Layne Staley</span> (Alice in Chains),
            <span className="text-gc-green"> Eddie Vedder</span> (Pearl Jam), and
            <span className="text-gc-orange"> Chris Cornell</span> (Soundgarden).
          </p>
          <p>
            Every item on this site has a <span className="text-gc-yellow">real purchase link</span> — mostly through Amazon.
            The clothes these guys wore weren&apos;t expensive designer pieces. They were flannels from thrift stores,
            beat-up Converse, Levi&apos;s 501s with holes in the knees. That&apos;s the whole point of grunge fashion —
            you can actually afford to dress like your heroes.
          </p>
          <p className="text-gc-yellow">
            This site is part of the Amazon Associates affiliate program. When you buy through our links,
            we earn a small commission at no extra cost to you.
          </p>
        </div>

        <div className="hr-90s" />

        <div className="text-center mt-4">
          <Link href="/" className="font-pixel text-[10px] text-gc-cyan hover:text-gc-yellow mr-4">&lt;&lt; HOME</Link>
          <Link href="/shop" className="font-pixel text-[10px] text-gc-green hover:text-gc-yellow">SHOP &gt;&gt;</Link>
        </div>
      </div>

      <div className="fire-bar mb-4" />
    </div>
  );
}
