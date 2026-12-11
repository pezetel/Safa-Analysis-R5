// R5 liquid-glass backdrop: flat colour blobs behind the whole page so the glass
// surfaces have real colour to bend and frost. The DOM snapshot the engine takes
// cannot see CSS gradients, filters or masks, so these are solid colours; the soft
// look for the human eye comes from blur, which only affects what people see, not
// what the glass samples. Purely decorative.
export function GlassBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0" style={{ background: '#eaf0fb' }} />
      <div
        className="absolute rounded-full blur-3xl"
        style={{ left: '-10vw', top: '-8vh', width: '46vmax', height: '46vmax', background: 'rgba(59,130,246,0.38)' }}
      />
      <div
        className="absolute rounded-full blur-3xl"
        style={{ right: '-8vw', top: '-10vh', width: '40vmax', height: '40vmax', background: 'rgba(34,211,238,0.34)' }}
      />
      <div
        className="absolute rounded-full blur-3xl"
        style={{ left: '14vw', bottom: '-18vh', width: '48vmax', height: '48vmax', background: 'rgba(167,139,250,0.30)' }}
      />
      <div
        className="absolute rounded-full blur-3xl"
        style={{ right: '4vw', bottom: '-6vh', width: '30vmax', height: '30vmax', background: 'rgba(251,191,36,0.26)' }}
      />
    </div>
  );
}

export default GlassBackdrop;
