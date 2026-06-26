import { Divider } from "./Divider";

export function Footer() {
  return (
    <footer className="relative py-16 px-4 bg-maroon-deep text-ivory overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
      <div className="max-w-3xl mx-auto text-center">
        <p className="font-script text-3xl text-gold-gradient">Aanya & Arjun</p>
        <h3 className="font-display text-2xl sm:text-3xl mt-2">14 . 02 . 2027</h3>
        <Divider />
        <p className="font-serif italic text-ivory/80 text-lg">
          "And in his heart she heard the sound of his soul calling hers home."
        </p>
        <p className="mt-8 text-xs uppercase tracking-[0.4em] text-gold-light/80">
          Made with <span className="text-gold mx-1">♥</span> for Aanya & Arjun
        </p>
        <p className="mt-2 text-xs text-ivory/40">© 2027 · Sharma & Singh Families</p>
      </div>
    </footer>
  );
}
