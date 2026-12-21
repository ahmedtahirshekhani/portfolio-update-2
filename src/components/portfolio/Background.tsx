export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10">
      <div className="absolute inset-0 bg-[hsl(var(--background))]" />
      <div className="absolute inset-x-0 top-0 h-[28rem] bg-[radial-gradient(ellipse_at_top,_hsl(var(--accent)/0.10),_transparent_60%)]" />
    </div>
  );
}
