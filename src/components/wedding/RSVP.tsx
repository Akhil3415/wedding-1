import { useState } from "react";
import { motion } from "framer-motion";
import { Divider } from "./Divider";

export function RSVP() {
  const [form, setForm] = useState({ name: "", phone: "", attending: "yes", guests: 1 });
  const [submitted, setSubmitted] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // Persist locally; integrate with backend later.
    try {
      const existing = JSON.parse(localStorage.getItem("rsvps") || "[]");
      existing.push({ ...form, at: new Date().toISOString() });
      localStorage.setItem("rsvps", JSON.stringify(existing));
    } catch {}
    setSubmitted(true);
  };

  return (
    <section id="rsvp" className="relative py-20 sm:py-28 px-4 bg-[image:var(--gradient-royal)] text-ivory overflow-hidden">
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_20%_30%,#f1d27a,transparent_55%),radial-gradient(circle_at_80%_70%,#c14b5b,transparent_55%)]" />

      <div className="relative max-w-2xl mx-auto text-center">
        <p className="font-script text-3xl sm:text-4xl text-gold-gradient">Kindly Respond</p>
        <h2 className="font-display text-3xl sm:text-5xl mt-2">Will You Join Us?</h2>
        <Divider />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-dark rounded-3xl p-6 sm:p-10 mt-8 text-left"
        >
          {submitted ? (
            <div className="text-center py-8">
              <p className="font-script text-3xl text-gold-gradient">Dhanyavaad!</p>
              <p className="font-serif italic text-ivory/85 mt-3 text-lg">
                Thank you, {form.name || "dear guest"}. Your response has been received.
              </p>
              <p className="text-ivory/60 text-sm mt-4">
                {form.attending === "yes"
                  ? `We can't wait to celebrate with you and ${form.guests - 1 > 0 ? `${form.guests - 1} more` : "you"}.`
                  : "We will miss you on our special day."}
              </p>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-5">
              <Field label="Your Name">
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="rsvp-input"
                  placeholder="Aanya Sharma"
                />
              </Field>
              <Field label="Phone Number">
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="rsvp-input"
                  placeholder="+91 98765 43210"
                />
              </Field>
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Attending">
                  <div className="grid grid-cols-2 gap-2">
                    {(["yes", "no"] as const).map((v) => (
                      <button
                        type="button"
                        key={v}
                        onClick={() => setForm({ ...form, attending: v })}
                        className={`py-3 rounded-xl font-display tracking-[0.2em] text-xs border transition ${
                          form.attending === v
                            ? "bg-[image:var(--gradient-gold)] text-maroon-deep border-transparent shadow-[var(--shadow-gold)]"
                            : "border-gold/40 text-ivory/85 hover:bg-ivory/10"
                        }`}
                      >
                        {v === "yes" ? "JOYFULLY" : "REGRETFULLY"}
                      </button>
                    ))}
                  </div>
                </Field>
                <Field label="Guest Count">
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: Math.max(1, Number(e.target.value)) })}
                    className="rsvp-input"
                  />
                </Field>
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-4 rounded-full bg-[image:var(--gradient-gold)] text-maroon-deep font-display tracking-[0.3em] text-sm shadow-[var(--glow-gold)] hover:scale-[1.02] transition"
              >
                SEND BLESSING
              </button>
            </form>
          )}
        </motion.div>
      </div>

      <style>{`
        .rsvp-input {
          width: 100%;
          padding: 0.85rem 1rem;
          border-radius: 0.75rem;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(241,210,122,0.35);
          color: #faf2dd;
          font-family: var(--font-serif);
          font-size: 1rem;
          outline: none;
          transition: border-color .2s, background .2s;
        }
        .rsvp-input::placeholder { color: rgba(250,242,221,0.45); font-style: italic; }
        .rsvp-input:focus { border-color: #f1d27a; background: rgba(255,255,255,0.12); }
      `}</style>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block font-script text-xl text-gold-gradient mb-1.5">{label}</span>
      {children}
    </label>
  );
}
