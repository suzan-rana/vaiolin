import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <FlowStrip />
        <HowItWorks />
        <Evidence />
        <Principles />
        <ClosingCTA />
      </main>
      <SiteFooter />
    </div>
  );
}

function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <Logo />
          <span className="text-[15px] font-medium tracking-tight">Vaiolin</span>
        </div>
        <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          <a href="#how" className="hover:text-foreground">How it works</a>
          <a href="#evidence" className="hover:text-foreground">Evidence</a>
          <a href="#principles" className="hover:text-foreground">Principles</a>
        </nav>
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden text-sm text-muted-foreground hover:text-foreground sm:inline"
          >
            Sign in
          </a>
          <a
            href="#contact"
            className={cn(buttonVariants({ size: "sm" }), "rounded-full px-3.5")}
          >
            Request access
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <GridBackdrop />
      <div className="mx-auto max-w-6xl px-6 pt-24 pb-20 md:pt-32 md:pb-28">
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          AI accounts payable, on stablecoin rails
        </div>
        <h1 className="mt-6 max-w-3xl text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl">
          Pay invoices in stablecoins.
          <br />
          <span className="text-muted-foreground">
            Keep your books audit-ready.
          </span>
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
          Vaiolin turns invoices into approved, paid, accountant-ready
          stablecoin transactions. Forward an invoice, approve in Slack, pay in
          USDC, and get the receipt, transaction hash, and ledger record
          automatically.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#contact"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-11 rounded-full px-6 text-sm",
            )}
          >
            Request access
          </a>
          <a
            href="#how"
            className={cn(
              buttonVariants({ size: "lg", variant: "ghost" }),
              "h-11 rounded-full px-5 text-sm text-foreground",
            )}
          >
            See the flow →
          </a>
        </div>
        <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
          <Pill>USDC on Solana</Pill>
          <Pill>Slack approvals</Pill>
          <Pill>Immutable audit log</Pill>
          <Pill>CSV export, ledger-ready</Pill>
        </div>
      </div>
    </section>
  );
}

function FlowStrip() {
  return (
    <section className="border-y border-border/60 bg-card">
      <div className="mx-auto max-w-6xl px-6 py-5">
        <p className="text-center font-mono text-xs tracking-tight text-muted-foreground md:text-sm">
          invoice in <span className="text-foreground/40">→</span> ai extract{" "}
          <span className="text-foreground/40">→</span> policy check{" "}
          <span className="text-foreground/40">→</span> slack approval{" "}
          <span className="text-foreground/40">→</span> usdc out{" "}
          <span className="text-foreground/40">→</span> tx hash{" "}
          <span className="text-foreground/40">→</span> ledger entry
        </p>
      </div>
    </section>
  );
}

const STEPS = [
  {
    n: "01",
    t: "Forward the invoice",
    d: "Email or upload. Vaiolin keeps the original file, extracted text, and a structured AI summary.",
  },
  {
    n: "02",
    t: "AI prepares — never decides",
    d: "Vendor, wallet, amount, asset, chain. Low-confidence fields are flagged. You can edit anything before approval.",
  },
  {
    n: "03",
    t: "Approve in Slack",
    d: "A signed approval card lands in your finance channel. Approve, reject, or request info. Critical field changes reset approval.",
  },
  {
    n: "04",
    t: "Pay in USDC, capture evidence",
    d: "Locked Payment Intent executes idempotently. Transaction hash, receipt, and ledger entry are written automatically.",
  },
];

function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <SectionLabel>How it works</SectionLabel>
      <h2 className="mt-3 max-w-2xl text-3xl font-medium tracking-tight md:text-4xl">
        AI prepares. Humans approve.
        <br />
        <span className="text-muted-foreground">
          Payment rails execute. Ledger records everything.
        </span>
      </h2>
      <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border/60 bg-border/60 md:grid-cols-2">
        {STEPS.map((s) => (
          <div key={s.n} className="bg-card p-7 md:p-9">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-xs tracking-tight text-muted-foreground">
                {s.n}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            </div>
            <h3 className="mt-6 text-lg font-medium tracking-tight">
              {s.t}
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {s.d}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

const EVIDENCE_ROWS = [
  ["Invoice", "Original file + extracted text"],
  ["AI summary", "Structured JSON, confidence per field"],
  ["Policy checks", "Deterministic, test-covered"],
  ["Slack approval", "Approver, timestamp, message ref"],
  ["Provider response", "Payment ID stored"],
  ["Transaction hash", "On-chain proof of execution"],
  ["Receipt", "Vendor-ready PDF"],
  ["Ledger entry", "Debit / credit / memo / FX"],
  ["Audit event", "Immutable, before/after"],
];

function Evidence() {
  return (
    <section id="evidence" className="border-t border-border/60 bg-card">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[0.9fr_1.1fr] md:py-32">
        <div>
          <SectionLabel>Evidence is a first-class object</SectionLabel>
          <h2 className="mt-3 text-3xl font-medium tracking-tight md:text-4xl">
            Every payment carries its own proof.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">
            No more reconciling Slack threads with bank statements. Vaiolin
            stitches the file, the approval, the hash, and the ledger entry
            into one durable record — exportable on demand.
          </p>
          <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-border/70 bg-background px-4 py-2 font-mono text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            tx{" "}
            <span className="text-foreground">
              5KqW…b3nA
            </span>
            <Separator orientation="vertical" className="!h-3" />
            confirmed{" "}
            <span className="text-foreground">12:04 UTC</span>
          </div>
        </div>
        <ul className="divide-y divide-border/60 rounded-2xl border border-border/60 bg-background">
          {EVIDENCE_ROWS.map(([k, v]) => (
            <li
              key={k}
              className="flex items-baseline justify-between gap-4 px-5 py-4 text-sm"
            >
              <span className="font-medium tracking-tight">{k}</span>
              <span className="text-right text-muted-foreground">{v}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const PRINCIPLES = [
  {
    t: "AI never moves money",
    d: "Payment execution requires an approved, locked Payment Intent. AI explains; code enforces.",
  },
  {
    t: "Approval is reset by change",
    d: "Edit a critical field after approval and the request goes back to the approver. No silent rewrites.",
  },
  {
    t: "Idempotent execution",
    d: "Idempotency keys, provider IDs, and on-chain hashes prevent duplicate or partial payments.",
  },
  {
    t: "Slack is interface, not source",
    d: "Signed payloads are verified, but state always comes from the database before any action runs.",
  },
];

function Principles() {
  return (
    <section
      id="principles"
      className="mx-auto max-w-6xl px-6 py-24 md:py-32"
    >
      <SectionLabel>Safety by design</SectionLabel>
      <h2 className="mt-3 max-w-2xl text-3xl font-medium tracking-tight md:text-4xl">
        Built like the controls your auditor wants.
      </h2>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {PRINCIPLES.map((p) => (
          <div key={p.t} className="border-t border-border/60 pt-6">
            <div className="flex items-center gap-2">
              <Check />
              <h3 className="text-base font-medium tracking-tight">{p.t}</h3>
            </div>
            <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
              {p.d}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ClosingCTA() {
  return (
    <section
      id="contact"
      className="border-t border-border/60 bg-foreground text-background"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-24 md:flex-row md:items-end md:justify-between md:py-28">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-background/60">
            Get in touch
          </p>
          <h2 className="mt-4 max-w-xl text-3xl font-medium tracking-tight md:text-5xl">
            Invoice in. Approval in Slack.
            <br />
            <span className="text-background/60">USDC out. Records done.</span>
          </h2>
        </div>
        <div className="flex flex-col gap-3 md:items-end">
          <a
            href="mailto:hello@vaiolin.com"
            className={cn(
              buttonVariants({ size: "lg", variant: "secondary" }),
              "h-11 rounded-full bg-background px-6 text-sm text-foreground hover:bg-background/90",
            )}
          >
            Request access
          </a>
          <p className="text-xs text-background/60">
            Early access for finance teams paying international contractors.
          </p>
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2">
          <Logo small />
          <span>© {new Date().getFullYear()} Vaiolin</span>
        </div>
        <div className="flex items-center gap-5">
          <a href="#" className="hover:text-foreground">Security</a>
          <a href="#" className="hover:text-foreground">Privacy</a>
          <a href="mailto:hello@vaiolin.com" className="hover:text-foreground">
            hello@vaiolin.com
          </a>
        </div>
      </div>
    </footer>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
      {children}
    </p>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card px-3 py-1.5 text-xs">
      <span className="h-1 w-1 rounded-full bg-accent" />
      {children}
    </span>
  );
}

function Logo({ small = false }: { small?: boolean }) {
  const size = small ? "h-4 w-4" : "h-5 w-5";
  return (
    <span
      className={`relative inline-flex ${size} items-center justify-center rounded-[6px] bg-foreground text-background`}
    >
      <span className="font-mono text-[10px] font-semibold leading-none">
        V
      </span>
    </span>
  );
}

function Check() {
  return (
    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-accent/15 text-accent">
      <svg
        viewBox="0 0 16 16"
        fill="none"
        className="h-3 w-3"
        aria-hidden="true"
      >
        <path
          d="M3.5 8.5L6.5 11.5L12.5 5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function GridBackdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,oklch(0.92_0.01_60/0.6),transparent_60%)]"
    >
      <div
        className="absolute inset-0 opacity-[0.35] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.85_0.005_80)_1px,transparent_1px),linear-gradient(to_right,oklch(0.85_0.005_80)_1px,transparent_1px)",
          backgroundSize: "44px 44px",
        }}
      />
    </div>
  );
}
