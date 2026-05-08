export const GenerativeBackground = () => (
  <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
    <div className="absolute inset-0 bg-grid mask-fade-bottom opacity-50" />
    <div className="absolute inset-0 bg-radial-spotlight" />
    <div
      className="absolute -top-40 left-1/2 h-[600px] w-[1100px] -translate-x-1/2 rounded-full opacity-30 blur-[120px]"
      style={{ background: 'radial-gradient(circle, hsl(var(--primary) / 0.55), transparent 60%)' }}
    />
    <div
      className="absolute top-[30%] right-[-10%] h-[500px] w-[500px] rounded-full opacity-20 blur-[120px]"
      style={{ background: 'radial-gradient(circle, hsl(var(--accent) / 0.5), transparent 60%)' }}
    />
    <div
      className="absolute bottom-[-20%] left-[-10%] h-[600px] w-[600px] rounded-full opacity-15 blur-[140px]"
      style={{ background: 'radial-gradient(circle, hsl(222 89% 60% / 0.6), transparent 60%)' }}
    />
  </div>
);
