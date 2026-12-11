// R5 liquid-glass backdrop: bold flat-colour blobs behind the whole page so the glass
// surfaces have real, strong colour to bend, frost and tint. The DOM snapshot the engine
// takes cannot see CSS gradients/filters/masks, so these are solid background colours;
// the blur only softens what people see, while the glass samples the sharp shapes (which
// makes the edge refraction more visible). Decorative; spread across the viewport so
// cards everywhere — not just at the edges — sit over colour.
export function GlassBackdrop() {
  const blob = (style: React.CSSProperties): React.CSSProperties => ({
    position: 'absolute',
    borderRadius: '9999px',
    filter: 'blur(60px)',
    ...style,
  });
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0" style={{ background: '#e7edfb' }} />
      <div style={blob({ left: '-6vw', top: '-6vh', width: '40vw', height: '40vw', background: 'rgba(37,99,235,0.60)' })} />
      <div style={blob({ right: '-4vw', top: '-8vh', width: '36vw', height: '36vw', background: 'rgba(14,165,233,0.55)' })} />
      <div style={blob({ left: '30vw', top: '18vh', width: '34vw', height: '34vw', background: 'rgba(168,85,247,0.42)' })} />
      <div style={blob({ left: '-4vw', top: '46vh', width: '32vw', height: '32vw', background: 'rgba(236,72,153,0.38)' })} />
      <div style={blob({ right: '-2vw', top: '40vh', width: '36vw', height: '36vw', background: 'rgba(245,158,11,0.45)' })} />
      <div style={blob({ left: '36vw', top: '62vh', width: '34vw', height: '34vw', background: 'rgba(16,185,129,0.38)' })} />
      <div style={blob({ right: '20vw', top: '78vh', width: '30vw', height: '30vw', background: 'rgba(59,130,246,0.40)' })} />
    </div>
  );
}

export default GlassBackdrop;
