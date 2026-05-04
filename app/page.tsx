"use client";

import { ReactNode } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, Variants } from "framer-motion";
import { Factory, BookOpen, IndianRupee, MessageCircle, FileSpreadsheet, Lock } from "lucide-react";
import Logo from "./components/Logo";

/* ─── Section divider ─── */
function Divider() {
  return <div className="section-divider my-0" />;
}

/* ─── Eyebrow ─── */
function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow mb-6">{children}</p>;
}

/* ─── Coming Soon Badge ─── */
function ComingSoonBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.8 }}
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent/30 bg-accent/10 backdrop-blur-md mb-8"
    >
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
      </span>
      <span className="text-xs font-mono tracking-wide text-accent">Coming Soon</span>
    </motion.div>
  );
}

/* ─── Animation Variants ─── */
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

/* ─── Main Page ─── */
export default function Home() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const imgY1 = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const imgY2 = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-hidden">
      {/* ── HERO ── */}
      <section className="relative px-6 sm:px-10 lg:px-16 pt-10 pb-24 sm:pb-32 max-w-content mx-auto min-h-[90vh] flex flex-col">
        {/* Nav / Wordmark */}
        <motion.nav 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex items-center justify-between mb-16 sm:mb-24 z-10"
        >
          <Logo />
        </motion.nav>

        <div className="flex flex-col lg:flex-row gap-16 items-center flex-1 z-10">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex-1"
          >
            <div className="max-w-2xl">
              <motion.div variants={itemVariants}>
                <ComingSoonBadge />
              </motion.div>
              
              <motion.h1
                variants={itemVariants}
                className="font-serif text-display-xl text-foreground mb-8 leading-[1.1]"
                style={{ fontFamily: "var(--font-fraunces)" }}
              >
                The AI Office of the CFO for India&apos;s manufacturers.
              </motion.h1>
              
              <motion.p 
                variants={itemVariants}
                className="text-base sm:text-lg text-foreground/70 leading-relaxed mb-12 max-w-prose"
              >
                One intelligent system that runs your entire finance function. Bookkeeping, month-end close, job costing, compliance, cash flow, and government schemes. Built for mid-size factories.
              </motion.p>
              
              <motion.div variants={itemVariants} className="flex gap-4">
                 <button className="px-6 py-3 bg-white text-black text-sm font-medium hover:bg-white/90 transition-colors">
                   Request Early Access
                 </button>
                 <button className="px-6 py-3 bg-transparent border border-white/20 text-white text-sm font-medium hover:bg-white/5 transition-colors">
                   Read the Manifesto
                 </button>
              </motion.div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
            className="flex-1 w-full relative"
          >
            <motion.div 
              style={{ y: heroY }}
              className="relative w-full aspect-[4/3] rounded-lg overflow-hidden shadow-2xl border border-white/5"
            >
              <Image 
                src="/images/hero_hd.jpg" 
                alt="Factory floor" 
                fill 
                className="object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-1000"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Divider />

      {/* ── WHAT MAKO DOES ── */}
      <section className="relative px-6 sm:px-10 lg:px-16 py-32 max-w-content mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants}>
            <Eyebrow>What Mako does</Eyebrow>
            <h2
              className="font-serif text-display-lg text-foreground mb-24"
              style={{ fontFamily: "var(--font-fraunces)" }}
            >
              A finance team in a box.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center">
            <motion.div variants={itemVariants} className="lg:col-span-5 relative w-full aspect-[4/5] rounded-lg overflow-hidden border border-white/5">
               <motion.div style={{ y: imgY1 }} className="absolute inset-[-20%] w-[140%] h-[140%]">
                 <Image 
                    src="/images/detail_hd.jpg" 
                    alt="Machinery detail" 
                    fill 
                    className="object-cover opacity-70 mix-blend-luminosity hover:mix-blend-normal transition-all duration-1000"
                  />
               </motion.div>
                <div className="absolute inset-0 bg-background/20" />
            </motion.div>
            
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-12">
              {[
                {
                  icon: BookOpen,
                  lead: "Closes your books in 3 days.",
                  body: "Mako reads your Tally and bank feeds, posts journals automatically, and finishes month-end while you sleep. No more 45-day closes.",
                },
                {
                  icon: Factory,
                  lead: "Tells you which products make money.",
                  body: "Per-product margin calculations from your bill of materials. You will know which SKUs are profitable, which customers are unprofitable, and where your cash actually goes.",
                },
                {
                  icon: IndianRupee,
                  lead: "Claims every rupee you are owed.",
                  body: "PLI incentives, GST input credit, CGTMSE guarantees, CLCSS subsidies. Mako tracks what you qualify for and helps you claim it.",
                },
              ].map(({ icon: Icon, lead, body }) => (
                <motion.div key={lead} variants={itemVariants} className="space-y-5 p-6 rounded-lg bg-white/[0.02] border border-white/5 backdrop-blur-sm hover:bg-white/[0.04] transition-colors">
                  <div className="w-12 h-12 rounded border border-border flex items-center justify-center bg-foreground/5 mb-6">
                    <Icon className="w-6 h-6 text-foreground/80" />
                  </div>
                  <p className="text-foreground text-lg font-semibold leading-snug tracking-tight">
                    {lead}
                  </p>
                  <p className="text-foreground/60 text-sm leading-relaxed">
                    {body}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      <Divider />

      {/* ── HOW IT WORKS ── */}
      <section className="px-6 sm:px-10 lg:px-16 py-32 max-w-content mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants}>
            <Eyebrow>How it works</Eyebrow>
            <h2
              className="font-serif text-display-lg text-foreground mb-24"
              style={{ fontFamily: "var(--font-fraunces)" }}
            >
              Where you already are.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center">
            <div className="lg:col-span-7 space-y-6">
              {[
                {
                  icon: MessageCircle,
                  step: "01",
                  lead: "On WhatsApp.",
                  body: "Photograph a vendor bill. Ask what your cash position is. Approve a payment. In Hindi or English. The way you already communicate.",
                },
                {
                  icon: FileSpreadsheet,
                  step: "02",
                  lead: "Inside Tally and Excel.",
                  body: "Mako runs as a plugin in the tools you already use. Nothing to migrate, nothing to install on every machine.",
                },
                {
                  icon: Lock,
                  step: "03",
                  lead: "On the web.",
                  body: "Your accountant reviews every entry, overrides anything they want, and sees a full audit trail. Mako is transparent by default.",
                },
              ].map(({ icon: Icon, step, lead, body }) => (
                <motion.div 
                  key={step} 
                  variants={itemVariants}
                  className="flex flex-col md:flex-row md:items-start gap-6 md:gap-10 p-8 rounded-lg bg-white/[0.02] border border-white/5 backdrop-blur-sm"
                >
                  <div className="flex-shrink-0 flex items-center gap-4 md:w-32">
                    <span className="font-mono text-xs text-muted tracking-widest">{step}</span>
                    <div className="w-10 h-10 rounded border border-border flex items-center justify-center bg-foreground/5">
                      <Icon className="w-5 h-5 text-foreground/80" />
                    </div>
                  </div>
                  <div className="flex-1 md:max-w-lg">
                    <p className="text-foreground text-lg font-semibold mb-3">{lead}</p>
                    <p className="text-foreground/60 text-sm leading-relaxed">{body}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div variants={itemVariants} className="lg:col-span-5 relative w-full aspect-square rounded-lg overflow-hidden mt-10 lg:mt-0 border border-white/5">
               <motion.div style={{ y: imgY2 }} className="absolute inset-[-20%] w-[140%] h-[140%]">
                 <Image 
                    src="/images/office_hd.jpg" 
                    alt="Office worker" 
                    fill 
                    className="object-cover opacity-70 mix-blend-luminosity hover:mix-blend-normal transition-all duration-1000"
                  />
               </motion.div>
                <div className="absolute inset-0 bg-background/20" />
            </motion.div>
          </div>
        </motion.div>
      </section>

      <Divider />

      {/* ── WHO IT'S FOR ── */}
      <section className="px-6 sm:px-10 lg:px-16 py-32 max-w-content mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants}>
            <Eyebrow>Built for</Eyebrow>
            <h2
              className="font-serif text-display-lg text-foreground mb-8"
              style={{ fontFamily: "var(--font-fraunces)" }}
            >
              Mid-size manufacturers in India.
            </h2>
            <p className="text-foreground/60 text-base sm:text-xl leading-relaxed max-w-prose">
              Factories with shop floors, bills of materials, and production variance to manage. Revenue between Rs 10 crore and Rs 500 crore. Run by promoters who do everything and know they need more. If that is you, Mako is built for you.
            </p>
          </motion.div>
        </motion.div>
      </section>

      <Divider />

      {/* ── FINAL CTA ── */}
      <section className="px-6 sm:px-10 lg:px-16 py-32 max-w-content mx-auto text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="flex flex-col items-center"
        >
          <motion.div variants={itemVariants}>
            <Logo className="justify-center mb-12 opacity-50 scale-150" />
          </motion.div>
          <motion.h2
            variants={itemVariants}
            className="font-serif text-display-xl text-foreground mb-6"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            Coming Soon.
          </motion.h2>
          <motion.p variants={itemVariants} className="text-foreground/60 text-base sm:text-lg leading-relaxed max-w-prose mb-12">
            We are opening our first cohort soon. Early access partners get founder-level support and locked-in pricing for life.
          </motion.p>
          <motion.div variants={itemVariants}>
             <button className="px-8 py-4 bg-white text-black font-medium rounded hover:bg-white/90 transition-all active:scale-95 shadow-[0_0_40px_rgba(255,255,255,0.1)]">
               Request Early Access
             </button>
          </motion.div>
        </motion.div>
      </section>

      <Divider />

      {/* ── FOOTER ── */}
      <footer className="px-6 sm:px-10 lg:px-16 py-12 max-w-content mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-8">
          {/* Left */}
          <div>
            <Logo className="mb-4" width={32} height={32} />
            <p className="text-muted text-xs">Built for India&apos;s manufacturers.</p>
          </div>

          {/* Right — links */}
          <nav className="flex gap-6 items-center" aria-label="Footer navigation">
            {[
              { label: "About", href: "#" },
              { label: "Contact", href: "#" },
              { label: "LinkedIn", href: "#" },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-muted hover:text-foreground/80 transition-colors duration-150 text-sm"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-muted text-xs font-mono">
            &copy; 2026 Mako. Made for the factory floor.
          </p>
        </div>
      </footer>
    </main>
  );
}
