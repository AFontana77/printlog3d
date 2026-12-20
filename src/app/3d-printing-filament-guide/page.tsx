import BuyerTools from "../BuyerTools";
import { SiteNav } from '@/components/layout/SiteNav';
import { SiteFooter } from '@/components/layout/SiteFooter';
import Link from 'next/link';
import { ABS_HEAT, getMaterialByCategory } from '@/lib/materials';
import type { Metadata } from 'next';
import { ogFor } from '@/lib/seo';

export const metadata: Metadata = {
  alternates: { canonical: "/3d-printing-filament-guide" },
  openGraph: ogFor('/3d-printing-filament-guide'),
  title: '3D Printing Filament Guide: PLA, PETG, ABS, ASA, Nylon, TPU, Resin',
  description: 'The complete 3D printing filament guide: every material type explained with print settings, strengths, weaknesses, and which to use for your project. From PLA for beginners to Nylon for engineering parts.',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: '3D Printing Filament Guide: PLA, PETG, ABS, ASA, Nylon, TPU, Resin',
      description: 'The complete 3D printing filament guide: every material type explained with print settings, strengths, weaknesses, and which to use for your project.',
      url: 'https://www.printlog3d.com/3d-printing-filament-guide',
      publisher: { '@type': 'Organization', name: 'PrintLog3D', url: 'https://www.printlog3d.com' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.printlog3d.com' },
        { '@type': 'ListItem', position: 2, name: '3D Printing Filament Guide', item: 'https://www.printlog3d.com/3d-printing-filament-guide' },
      ],
    },
  ],
};

/**
 * One row of the "at a glance" table, read from the material's own profile.
 *
 * This table used to be typed by hand, and it drifted: it gave PLA as
 * 190-220°C where the PLA page says 180-220°C, called the ASA enclosure
 * "recommended" where the ASA page says required, and rated ABS Advanced where
 * every other page says Intermediate. The comparison pages hit the same
 * problem and solved it the same way (see ComparisonSpecs).
 *
 * Temperatures, enclosure and difficulty come from materials.ts. Only "Best
 * for" is written here, because the profile has no one-line field for it.
 */
function row(category: string, bestFor: string) {
  const m = getMaterialByCategory(category);
  if (!m) throw new Error(`filament guide: no material profile for "${category}"`);
  return {
    name: m.category,
    printTemp: `${m.printTempC}°C`,
    bedTemp: `${m.bedTempC}°C`,
    enclosure: m.enclosure as string,
    difficulty: m.difficulty as string,
    bestFor,
  };
}

const materials = [
  row('PLA', 'General printing, models, prototypes'),
  row('PETG', 'Functional parts, mild heat'),
  row('ABS', 'High-heat parts, chemical resistance'),
  row('ASA', 'Outdoor, UV-resistant'),
  // There is no single "nylon" profile. PA6 and PA12 print at different
  // temperatures, so each gets its own row rather than one blended range.
  row('Nylon PA6', 'High strength, self-lubricating'),
  row('Nylon PA12', 'High strength, self-lubricating'),
  row('TPU', 'Flexible parts, gaskets, grips'),
  // Resin is not a filament and has no profile in materials.ts, so this one
  // row is typed.
  { name: 'Resin (SLA/DLP)', printTemp: 'N/A (UV cure)', bedTemp: 'N/A', enclosure: 'Not needed', difficulty: 'Intermediate', bestFor: 'Ultra-fine detail, jewelry, miniatures' },
];

const decisionRows = [
  { q: 'Decorative or prototype?', a: 'PLA' },
  { q: 'Functional part, mild heat?', a: 'PETG' },
  { q: 'High heat above 80°C or chemical exposure?', a: 'ABS or ASA' },
  { q: 'Outdoors long-term?', a: 'ASA (not ABS, not PETG)' },
  { q: 'Flexible part?', a: 'TPU' },
  { q: 'Ultra-fine detail?', a: 'Resin (different printer required)' },
  { q: 'Maximum strength?', a: 'Nylon (dry it first)' },
];

const eyebrowStyle: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  color: 'var(--brand-primary)',
  letterSpacing: '0.15em',
  fontSize: '0.7rem',
};

const h2Style: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  color: 'var(--foreground)',
  lineHeight: 1.1,
};

const bodyStyle: React.CSSProperties = {
  color: 'var(--body-text)',
  fontFamily: 'var(--font-body)',
  lineHeight: 1.65,
};

const linkStyle: React.CSSProperties = { color: 'var(--brand-primary)' };

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <div style={eyebrowStyle} className="uppercase font-semibold mb-6 flex items-center gap-3">
    <span style={{ display: 'inline-block', width: '24px', height: '1px', background: 'var(--brand-primary)', flexShrink: 0 }} />
    {children}
  </div>
);

export default function FilamentGuidePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteNav />
      <main id="main-content" className="pt-20">
        {/* Hero */}
        <section aria-label="Page introduction" className="pt-20 pb-16 px-6" style={{ background: 'var(--surface-1)' }}>
          <div className="max-w-5xl mx-auto">
            <div style={{ fontFamily: 'var(--font-display)', color: 'var(--brand-primary)', fontSize: '0.75rem', letterSpacing: '0.05em' }} className="uppercase font-semibold mb-4">
              <Link href="/" className="hover:underline">Home</Link>
              <span style={{ color: 'var(--muted-foreground)', margin: '0 0.5rem' }}>/</span>
              <span style={{ color: 'var(--muted-foreground)' }}>3D Printing Filament Guide</span>
            </div>
            <h1 style={{ fontFamily: 'var(--font-display)', color: 'var(--foreground)', lineHeight: 1.05 }} className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              3D printing <span style={{ color: 'var(--brand-primary)' }}>filament guide.</span>
            </h1>
            <p style={{ ...bodyStyle, maxWidth: '60ch' }} className="text-base">
              The wrong material choice wastes a spool and fails the part. The right one prints first try and holds up for years. Seven filament types cover every FDM use case. This page tells you which one to reach for and what settings to start with.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-4xl px-6"><BuyerTools /></div>
        {/* Settings reference table */}
        <section aria-label="Filament settings reference table" className="py-20 px-6" style={{ background: 'var(--surface-0)' }}>
          <div className="max-w-5xl mx-auto">
            <Eyebrow>SPEC TABLE</Eyebrow>
            <h2 style={h2Style} className="text-3xl sm:text-4xl font-bold mb-10">Every material at a glance.</h2>
            <div style={{ border: '1px solid var(--border)', borderRadius: '0.25rem', overflow: 'hidden', fontVariantNumeric: 'tabular-nums' }}>
              <div style={{ background: 'var(--surface-2)', padding: '0.625rem 1rem', display: 'grid', gridTemplateColumns: '110px 130px 130px 130px 110px 1fr', gap: '0.75rem' }}>
                {['Material', 'Print Temp', 'Bed Temp', 'Enclosure', 'Difficulty', 'Best For'].map((h) => (
                  <span key={h} style={{ fontFamily: 'var(--font-display)', color: 'var(--muted-foreground)', letterSpacing: '0.1em', fontSize: '0.65rem' }} className="uppercase font-semibold">
                    {h}
                  </span>
                ))}
              </div>
              {materials.map((m, i) => (
                <div
                  key={m.name}
                  style={{
                    padding: '0.875rem 1rem',
                    borderTop: '1px solid var(--border)',
                    display: 'grid',
                    gridTemplateColumns: '110px 130px 130px 130px 110px 1fr',
                    gap: '0.75rem',
                    background: i % 2 === 0 ? 'var(--surface-0)' : 'var(--surface-1)',
                  }}
                >
                  <span style={{ fontFamily: 'var(--font-display)', color: 'var(--brand-primary)' }} className="text-sm font-semibold">{m.name}</span>
                  <span style={{ fontFamily: 'var(--font-display)', color: 'var(--foreground)' }} className="text-sm">{m.printTemp}</span>
                  <span style={{ fontFamily: 'var(--font-display)', color: 'var(--foreground)' }} className="text-sm">{m.bedTemp}</span>
                  <span style={{ ...bodyStyle }} className="text-sm">{m.enclosure}</span>
                  <span style={{ fontFamily: 'var(--font-display)', color: 'var(--brand-primary)' }} className="text-xs uppercase font-semibold">{m.difficulty}</span>
                  <span style={{ ...bodyStyle }} className="text-sm">{m.bestFor}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PLA */}
        <section aria-label="PLA filament overview" className="py-20 px-6" style={{ background: 'var(--surface-1)' }}>
          <div className="max-w-5xl mx-auto">
            <Eyebrow>PLA</Eyebrow>
            <h2 style={h2Style} className="text-3xl sm:text-4xl font-bold mb-4">Start here: PLA for learning, PETG for real parts.</h2>
            <p style={{ ...bodyStyle, maxWidth: '60ch' }} className="mb-3">
              PLA is the most beginner-friendly filament. It prints at low temps, produces no harsh fumes, and warps very little. It is made from plant starch rather than petroleum, which is a real difference in feedstock. It is not, however, something that breaks down in a garden or in the sea: PLA needs the sustained heat and humidity of an industrial composting facility, and most kerbside schemes do not accept it. The weak point: PLA deforms around 60°C. Leave a PLA print in a hot car and it warps. PLA+ versions add impact resistance and some flexibility. For most indoor uses, PLA is still the right answer even for experienced printers.
            </p>
            <p style={{ color: 'var(--muted-foreground)', fontFamily: 'var(--font-body)' }} className="text-sm">
              Full settings: <Link href="/library/pla" style={linkStyle} className="underline hover:no-underline">PLA print temperature and settings</Link>. Compare options: <Link href="/pla-vs-petg" style={linkStyle} className="underline hover:no-underline">PLA vs PETG</Link> or <Link href="/pla-vs-abs" style={linkStyle} className="underline hover:no-underline">PLA vs ABS</Link>
            </p>
          </div>
        </section>

        {/* PETG */}
        <section aria-label="PETG filament overview" className="py-20 px-6" style={{ background: 'var(--surface-0)' }}>
          <div className="max-w-5xl mx-auto">
            <Eyebrow>PETG</Eyebrow>
            <h2 style={h2Style} className="text-3xl sm:text-4xl font-bold mb-4">Move to PETG when the part needs to hold up.</h2>
            <p style={{ ...bodyStyle, maxWidth: '60ch' }} className="mb-3">
              PETG is the natural step up from PLA. It is stronger and handles more heat, to around 80°C. Some specific grades carry food-contact certification, which is a property of that manufacturer&apos;s resin and not of PETG as a class. The trade-off: it strings more than PLA, and it bonds aggressively to bare glass beds. Use a PEI sheet or glue stick. No enclosure needed.
            </p>
            <p style={{ color: 'var(--muted-foreground)', fontFamily: 'var(--font-body)' }} className="text-sm">
              Full settings: <Link href="/library/petg" style={linkStyle} className="underline hover:no-underline">PETG print temperature and settings</Link>. Read the full breakdown: <Link href="/pla-vs-petg" style={linkStyle} className="underline hover:no-underline">PLA vs PETG</Link> or <Link href="/abs-vs-petg" style={linkStyle} className="underline hover:no-underline">ABS vs PETG</Link>
            </p>
          </div>
        </section>

        {/* ABS */}
        <section aria-label="ABS filament overview" className="py-20 px-6" style={{ background: 'var(--surface-1)' }}>
          <div className="max-w-5xl mx-auto">
            <Eyebrow>ABS</Eyebrow>
            <h2 style={h2Style} className="text-3xl sm:text-4xl font-bold mb-4">ABS: high heat and acetone finishing, with real trade-offs.</h2>
            <p style={{ ...bodyStyle, maxWidth: '60ch' }} className="mb-3">
              ABS is the classic workhorse, the same plastic used in LEGO bricks. It starts to soften at about {ABS_HEAT.rangeC}°C. That is the heat deflection figure on the ABS data sheets from {ABS_HEAT.makers} (<Link href="/editorial-policy#abs-heat" style={linkStyle} className="underline hover:no-underline">sources</Link>). It can be smoothed with acetone vapor for a near-injection-mold finish. The downside: it emits styrene fumes during printing (ventilate) and warps badly without an enclosed build volume. Most people do not actually need ABS anymore. PETG covers 90% of functional part needs, and ASA is a better outdoor choice than ABS.
            </p>
            <p style={{ color: 'var(--muted-foreground)', fontFamily: 'var(--font-body)' }} className="text-sm">
              Full settings: <Link href="/library/abs" style={linkStyle} className="underline hover:no-underline">ABS print temperature and settings</Link>. See: <Link href="/abs-vs-petg" style={linkStyle} className="underline hover:no-underline">ABS vs PETG</Link> and <Link href="/pla-vs-abs" style={linkStyle} className="underline hover:no-underline">PLA vs ABS</Link>
            </p>
          </div>
        </section>

        {/* ASA */}
        <section aria-label="ASA filament overview" className="py-20 px-6" style={{ background: 'var(--surface-0)' }}>
          <div className="max-w-5xl mx-auto">
            <Eyebrow>ASA</Eyebrow>
            <h2 style={h2Style} className="text-3xl sm:text-4xl font-bold mb-4">Use ASA for anything that lives outdoors.</h2>
            <p style={{ ...bodyStyle, maxWidth: '60ch' }} className="mb-3">
              ASA is ABS modified for UV resistance. It does not yellow in sunlight and handles the same temperature range as ABS. For almost every outdoor application, ASA is the better call over ABS. It needs slightly higher temps than ABS but prints similarly. It needs an enclosure to prevent warping, the same as ABS.
            </p>
            <p style={{ color: 'var(--muted-foreground)', fontFamily: 'var(--font-body)' }} className="text-sm">
              Full settings: <Link href="/library/asa" style={linkStyle} className="underline hover:no-underline">ASA print temperature and settings</Link>. Picking between the two: <Link href="/asa-vs-abs" style={linkStyle} className="underline hover:no-underline">ASA vs ABS</Link>
            </p>
          </div>
        </section>

        {/* Nylon */}
        <section aria-label="Nylon filament overview" className="py-20 px-6" style={{ background: 'var(--surface-1)' }}>
          <div className="max-w-5xl mx-auto">
            <Eyebrow>NYLON</Eyebrow>
            <h2 style={h2Style} className="text-3xl sm:text-4xl font-bold mb-4">When you need more than hobby filaments.</h2>
            <p style={{ ...bodyStyle, maxWidth: '60ch' }} className="mb-3">
              Nylon has the highest strength of any common FDM filament. It is also self-lubricating, which makes it ideal for gears, bearings, and moving parts. The major catch: Nylon is hygroscopic. It absorbs moisture from open air in as little as 1 to 2 hours and prints terribly when wet. You must store Nylon in an airtight container and dry it before every print run.
            </p>
            <p style={{ color: 'var(--muted-foreground)', fontFamily: 'var(--font-body)' }} className="text-sm">
              Full settings: <Link href="/library/nylon-pa6" style={linkStyle} className="underline hover:no-underline">Nylon PA6</Link> and <Link href="/library/nylon-pa12" style={linkStyle} className="underline hover:no-underline">Nylon PA12</Link>. Read: <Link href="/how-to-dry-filament" style={linkStyle} className="underline hover:no-underline">How to dry filament</Link>
            </p>
          </div>
        </section>

        {/* TPU */}
        <section aria-label="TPU filament overview" className="py-20 px-6" style={{ background: 'var(--surface-0)' }}>
          <div className="max-w-5xl mx-auto">
            <Eyebrow>TPU</Eyebrow>
            <h2 style={h2Style} className="text-3xl sm:text-4xl font-bold mb-4">TPU: the only filament that bends without breaking.</h2>
            <p style={{ ...bodyStyle, maxWidth: '60ch' }} className="mb-3">
              TPU is flexible and rubber-like. Shore hardness varies by brand. 95A is common and feels similar to a shoe sole. Print slow (30 to 40 mm/s) and use a direct drive extruder if possible. Bowden setups can print TPU but require very low retraction and slower speeds to avoid jamming. Good for phone cases, grips, gaskets, and any part that needs to flex and return.
            </p>
            <p style={{ color: 'var(--muted-foreground)', fontFamily: 'var(--font-body)' }} className="text-sm">
              Full settings: <Link href="/library/tpu" style={linkStyle} className="underline hover:no-underline">TPU print temperature and settings</Link>
            </p>
          </div>
        </section>

        {/* Resin */}
        <section aria-label="Resin overview" className="py-20 px-6" style={{ background: 'var(--surface-1)' }}>
          <div className="max-w-5xl mx-auto">
            <Eyebrow>RESIN</Eyebrow>
            <h2 style={h2Style} className="text-3xl sm:text-4xl font-bold mb-4">Resin: when detail matters more than anything else.</h2>
            <p style={{ ...bodyStyle, maxWidth: '60ch' }}>
              Resin printing is a completely different process from FDM. SLA and DLP printers use UV light to cure liquid photopolymer resin layer by layer. The result: far more detailed prints than FDM can produce. The trade-off: liquid resin is toxic and requires careful handling, an IPA wash station, and a UV post-cure lamp. Resin is not interchangeable with FDM filament. You need a different printer type entirely.
            </p>
          </div>
        </section>

        {/* Decision flowchart */}
        <section aria-label="How to choose your filament" className="py-20 px-6" style={{ background: 'var(--surface-0)' }}>
          <div className="max-w-5xl mx-auto">
            <Eyebrow>DECISION GUIDE</Eyebrow>
            <h2 style={h2Style} className="text-3xl sm:text-4xl font-bold mb-10">Which filament should you use? Answer in 30 seconds.</h2>
            <div style={{ border: '1px solid var(--border)', borderRadius: '0.25rem', overflow: 'hidden' }}>
              <div style={{ background: 'var(--surface-2)', padding: '0.625rem 1.25rem', display: 'grid', gridTemplateColumns: '1fr 240px' }}>
                <span style={{ fontFamily: 'var(--font-display)', color: 'var(--muted-foreground)', letterSpacing: '0.1em', fontSize: '0.65rem' }} className="uppercase font-semibold">Question</span>
                <span style={{ fontFamily: 'var(--font-display)', color: 'var(--muted-foreground)', letterSpacing: '0.1em', fontSize: '0.65rem' }} className="uppercase font-semibold">Answer</span>
              </div>
              {decisionRows.map((row, i) => (
                <div
                  key={row.q}
                  style={{
                    padding: '1rem 1.25rem',
                    borderTop: '1px solid var(--border)',
                    display: 'grid',
                    gridTemplateColumns: '1fr 240px',
                    background: i % 2 === 0 ? 'var(--surface-0)' : 'var(--surface-1)',
                  }}
                >
                  <span style={{ ...bodyStyle }} className="text-sm">{row.q}</span>
                  <span style={{ fontFamily: 'var(--font-display)', color: 'var(--brand-primary)' }} className="text-sm font-semibold">{row.a}</span>
                </div>
              ))}
            </div>
            <p style={{ color: 'var(--muted-foreground)', fontFamily: 'var(--font-body)' }} className="mt-8 text-sm">
              Need side-by-side detail? See <Link href="/pla-vs-petg" style={linkStyle} className="underline hover:no-underline">PLA vs PETG</Link>, <Link href="/abs-vs-petg" style={linkStyle} className="underline hover:no-underline">ABS vs PETG</Link>, <Link href="/pla-vs-abs" style={linkStyle} className="underline hover:no-underline">PLA vs ABS</Link>, or <Link href="/asa-vs-abs" style={linkStyle} className="underline hover:no-underline">ASA vs ABS</Link>. If your prints have problems, start with our guides on <Link href="/3d-print-stringing" style={linkStyle} className="underline hover:no-underline">stringing</Link> and <Link href="/how-to-dry-filament" style={linkStyle} className="underline hover:no-underline">drying filament</Link>.
            </p>
          </div>
        </section>

        {/* App CTA */}
        <section aria-label="Free settings sheet" className="py-20 px-6" style={{ background: 'var(--surface-2)', borderTop: '1px solid var(--border)' }}>
          <div className="max-w-3xl mx-auto">
            <Eyebrow>FREE SETTINGS SHEET</Eyebrow>
            <h2 style={h2Style} className="text-3xl sm:text-4xl font-bold mb-4">Every material, on one page.</h2>
            <p style={{ ...bodyStyle, maxWidth: '52ch' }} className="mb-8">
              Every material has its own quirks. Our printable settings guide puts the print temperature, bed temperature, enclosure and drying requirement for all of them on a single page you can keep by the printer.
            </p>
            <Link
              href="/free-download"
              style={{
                background: 'var(--brand-primary)',
                color: 'var(--on-primary)',
                fontFamily: 'var(--font-display)',
                letterSpacing: '0.08em',
                borderRadius: '0.25rem',
                textTransform: 'uppercase',
              }}
              className="inline-flex items-center justify-center gap-2 px-8 py-3 text-sm font-semibold min-h-[48px] transition-colors press-feedback"
            >
              Get the free field guide
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
