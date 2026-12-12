import "./brand.css";

/**
 * Official Devin logos from devin.ai/brand (public/brand/). Each one renders
 * both ink versions and CSS picks the one that matches `data-slide-theme`
 * (slides) or `.dv-on-dark` (dark chrome). Never recolor or redraw them.
 */
export function DevinLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`dv-logo dv-logo--primary ${className}`}>
      <img className="dv-logo-ink" src="/brand/devin-primary-logo.svg" alt="Devin" width={342} height={80} draggable={false} />
      <img className="dv-logo-paper" src="/brand/devin-primary-logo-light.svg" alt="Devin" width={342} height={80} draggable={false} />
    </span>
  );
}

export function DevinWordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`dv-logo dv-logo--wordmark ${className}`}>
      <img className="dv-logo-ink" src="/brand/devin-wordmark.svg" alt="Devin" width={246} height={79} draggable={false} />
      <img className="dv-logo-paper" src="/brand/devin-wordmark-light.svg" alt="Devin" width={246} height={79} draggable={false} />
    </span>
  );
}
