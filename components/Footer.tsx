export default function Footer() {
  return (
    <footer className="border-t border-[var(--teal-glow-10)] bg-[#030808] py-12">
      <div className="container text-center">
        <a
          href="mailto:gopro@stratosfootball.com"
          className="text-[var(--brand-teal)] hover:text-[var(--brand-teal-soft)]"
          aria-label="Email Stratos Football"
        >
          Questions? gopro@stratosfootball.com
        </a>
        <p className="mt-4 text-xs uppercase tracking-[0.2em] text-[var(--overlay-white-30)]">
          WWW.STRATOSFOOTBALL.COM
        </p>
        <p className="mt-2 text-[11px] italic text-[var(--overlay-white-20)]">
          RISE ABOVE LIMITS…GO PRO
        </p>
      </div>
    </footer>
  );
}
