import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  FileSearch,
  Inbox,
  KeyRound,
  Layers,
  Lock,
  MousePointerClick,
  Receipt,
  ScanLine,
  ShieldAlert,
  ShieldCheck,
  Users,
  Warehouse,
  Workflow,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { LogoMark } from '@/components/brand/logo';
import { ProductPreview } from '@/components/landing/product-preview';
import { ProductShowcase } from '@/components/landing/product-showcase';
import { QueryBox } from '@/components/landing/query-box';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Nexora.ai | Customer support and data extraction, run by AI agents',
  description:
    'Build multi-agent workflows that triage support tickets and extract data from documents, with a person approving every risky step.',
};

const heroProof = ['Human approval gates', 'Role-based access', 'Full audit history'];

const surfaces: { icon: LucideIcon; title: string; text: string; chip: string }[] = [
  {
    icon: Inbox,
    title: 'Support inbox',
    text: 'Every ticket arrives triaged, prioritised, and routed to the right agent. Filter, search, and reassign without leaving the page.',
    chip: 'Tickets',
  },
  {
    icon: Workflow,
    title: 'Agent workflows',
    text: 'Chain agents and tools into repeatable playbooks: triage, billing, dispatch, extraction. Version, pause, and activate them safely.',
    chip: 'Workflows',
  },
  {
    icon: ShieldAlert,
    title: 'Human approvals',
    text: 'Refunds, emails, and other sensitive actions pause the run. A person reviews the exact tool and payload before anything happens.',
    chip: 'Runs',
  },
  {
    icon: FileSearch,
    title: 'Document extraction',
    text: 'Upload invoices and warehouse documents. Agents pull structured fields with confidence scores you can review before export.',
    chip: 'Extraction',
  },
];

const steps = [
  {
    icon: MousePointerClick,
    title: 'Connect the work',
    text: 'Tickets, documents, and workflows live in one workspace. Your team starts from a familiar queue instead of another console.',
  },
  {
    icon: Workflow,
    title: 'Compose agents',
    text: 'Give each agent a role, a prompt, and only the tools it needs. Ordered steps make the automation easy to read and change.',
  },
  {
    icon: ShieldCheck,
    title: 'Approve the risky bits',
    text: 'When a step touches money or customers, the run pauses. Approve or reject with full context, and the decision is written to history.',
  },
  {
    icon: Activity,
    title: 'Watch and improve',
    text: 'Follow every run live, review failures, compare success rates, and tune the prompts and tools with evidence.',
  },
];

const useCases = [
  {
    icon: Warehouse,
    title: 'Warehouse support',
    text: 'Resolve slot booking disputes, reschedule inbound deliveries, and answer capacity questions with a triage agent in front.',
    chips: ['slot_search', 'assign_ticket', 'email_sender'],
  },
  {
    icon: Receipt,
    title: 'Billing & refunds',
    text: 'Find the invoice, verify the amount, and prepare a refund. The actual refund call waits for a person to approve it.',
    chips: ['invoice_search', 'refund_api', 'ticket_lookup'],
  },
  {
    icon: ScanLine,
    title: 'Document intake',
    text: 'Turn purchase orders, invoices, and delivery notes into clean structured data. Review low-confidence fields and export CSV or JSON.',
    chips: ['pdf_reader', 'ocr'],
  },
];

const roles = [
  {
    role: 'Admin',
    icon: KeyRound,
    text: 'Manages people, roles, and workflows. Full access to every surface and setting.',
    tone: 'border-brand-1/25 bg-brand-soft/45',
    iconTone: 'bg-brand-gradient text-white shadow-xs',
  },
  {
    role: 'Agent',
    icon: BadgeCheck,
    text: 'Runs workflows, approves or rejects actions, reassigns tickets, and uploads documents.',
    tone: 'border-border/80 bg-background/70',
    iconTone: 'bg-brand-soft text-brand-1',
  },
  {
    role: 'Viewer',
    icon: BookOpen,
    text: 'Read-only visibility across tickets, workflows, runs, and extraction results.',
    tone: 'border-border/80 bg-muted/35',
    iconTone: 'bg-muted text-muted-foreground',
  },
];

const guardrails = [
  {
    icon: ShieldCheck,
    title: 'Approval before action',
    text: 'Any tool that can change customer data stops the run until a person approves or rejects it.',
  },
  {
    icon: Users,
    title: 'Server-enforced roles',
    text: 'Permissions are checked by the API, not only hidden in the interface. Viewers stay read-only.',
  },
  {
    icon: Lock,
    title: 'Secure sessions',
    text: 'Passwords are stored hashed and sessions use httpOnly cookies, so tokens never sit in local storage.',
  },
  {
    icon: Activity,
    title: 'Traceable decisions',
    text: 'Each run records which agent acted, which tool it used, how long it took, and who approved it.',
  },
];

const faqs = [
  {
    q: 'What exactly is this platform?',
    a: 'It is an operations workspace for AI agents. Your team connects support tickets, multi-step agent workflows, human approvals, and document extraction in one place. Instead of a chatbot, you get a supervised process with a queue, a run history, and an audit trail.',
  },
  {
    q: 'How do I get access?',
    a: 'Create an account from the sign-up page. New accounts are read-only until an administrator assigns a role. Admins can change roles from Settings.',
  },
  {
    q: 'Can the agents act without anyone checking?',
    a: 'Not for sensitive actions. Steps that use tools such as refunds or sending email pause until a person approves or rejects them, and the run history records the decision.',
  },
  {
    q: 'Who can change workflows?',
    a: 'Only admins create, edit, or delete workflows. Agents can run active workflows. Viewers can inspect results without changing anything.',
  },
  {
    q: 'Which files can I upload for extraction?',
    a: 'PDF, PNG, JPG, and CSV files up to 10 MB each. Extracted fields include confidence scores, and low-confidence values are flagged for review.',
  },
  {
    q: 'How is access protected?',
    a: 'Passwords are stored hashed, sessions use httpOnly cookies, and every permission is checked on the server, not only in the interface.',
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: 'center' | 'left';
}) {
  return (
    <div className={cn('max-w-2xl', align === 'center' ? 'mx-auto text-center' : 'text-left')}>
      {eyebrow && (
        <p className="text-xs font-semibold tracking-[0.16em] text-brand-1 uppercase">{eyebrow}</p>
      )}
      <h2 className="mt-2.5 text-2xl font-semibold tracking-[-0.02em] text-balance sm:text-3xl lg:text-[2.25rem] lg:leading-[1.15]">
        {title}
      </h2>
      {description && (
        <p className="mt-3.5 text-base leading-relaxed text-muted-foreground">{description}</p>
      )}
    </div>
  );
}

export default function LandingPage() {
  return (
    <main className="overflow-hidden">
      {/* Hero */}
      <section className="hero-glow relative">
        <div
          aria-hidden
          className="bg-grid mask-fade-b pointer-events-none absolute inset-0 -z-10"
        />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12 lg:py-20 xl:gap-16">
          <div className="animate-fade-up">
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-1/25 bg-brand-soft px-3 py-1 text-xs font-medium text-brand-1">
              <span className="size-1.5 rounded-full bg-brand-1" />
              AI agents with human oversight
            </p>

            <h1 className="mt-5 text-3xl leading-[1.12] font-semibold tracking-[-0.025em] text-balance sm:text-5xl lg:text-[3.35rem] lg:leading-[1.09]">
              Customer operations,{' '}
              <span className="text-gradient">run by agents you can trust</span>.
            </h1>

            <p className="mt-5 max-w-[34rem] text-base leading-[1.65] text-muted-foreground sm:text-[1.0625rem]">
              Nexora.ai is a workspace for teams that want automation without losing control. Triage
              support tickets, extract data from documents, and chain agents into workflows — with a
              person approving every risky step.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/register"
                className={cn(
                  buttonVariants({ size: 'lg' }),
                  'group bg-brand-gradient shadow-brand h-11 rounded-lg px-5.5 text-sm font-medium text-white transition-all hover:brightness-110',
                )}
              >
                Create your account
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a
                href="#how-it-works"
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  'h-11 rounded-lg px-5.5 text-sm font-medium hover:border-brand-1/35 hover:bg-accent/60',
                )}
              >
                See how a run works
              </a>
            </div>

            <ul className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              {heroProof.map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <Check className="size-3.5 shrink-0 text-brand-1" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 grid max-w-lg grid-cols-3 divide-x divide-border/80 rounded-xl border border-border/80 bg-card/75 shadow-xs backdrop-blur">
              {[
                { value: '4', label: 'Connected surfaces' },
                { value: '3', label: 'Role levels' },
                { value: '100%', label: 'Decisions audited' },
              ].map((stat) => (
                <div key={stat.label} className="px-3 py-3.5 text-center sm:px-5 sm:text-left">
                  <p className="text-lg font-semibold tracking-tight tabular-nums whitespace-nowrap sm:text-xl">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="animate-fade-up delay-200">
            <ProductPreview />
          </div>
        </div>
      </section>

      {/* Product explainer + showcase */}
      <section id="product" className="scroll-mt-20 border-y border-border/80 bg-muted/25">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
          <SectionHeading
            eyebrow="What is this?"
            title="One control room for AI agents that do real work"
            description="Most automation tools stop at chat. This is an operations system: a queue for incoming work, a builder for agent playbooks, a run viewer for live execution, and a review step wherever a mistake would be expensive."
          />

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {surfaces.map(({ icon: Icon, title, text, chip }) => (
              <div
                key={title}
                className="card-hover group relative flex flex-col overflow-hidden rounded-2xl border border-border/80 bg-card p-6"
              >
                <span
                  aria-hidden
                  className="absolute -top-16 -right-16 size-32 rounded-full bg-brand-soft opacity-0 blur-2xl transition-opacity group-hover:opacity-100"
                />
                <span className="bg-brand-gradient shadow-brand flex size-10 items-center justify-center rounded-xl text-white">
                  <Icon className="size-5" />
                </span>
                <p className="mt-4 text-[11px] font-medium tracking-[0.14em] text-muted-foreground uppercase">
                  {chip}
                </p>
                <h3 className="mt-1 text-base font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <ProductShowcase />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20 lg:py-24"
      >
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <SectionHeading
              align="left"
              eyebrow="How it works"
              title="From incoming work to a supervised outcome"
              description="The platform keeps the automation legible. You can see what each agent knows, which tool it may use, and where a person steps in."
            />
            <div className="mt-8 rounded-2xl border border-border/80 bg-card/75 p-5">
              <p className="flex items-center gap-2 text-sm font-medium">
                <Zap className="size-4 text-brand-1" />
                What a run records
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
                {[
                  'Which agent handled each step',
                  'The tool called and its result',
                  'Timing, status, and failures',
                  'Who approved or rejected a step',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-brand-1" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <ol className="relative space-y-4">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="card-hover relative flex gap-4 rounded-2xl border border-border/80 bg-card p-5 sm:p-6"
              >
                <div className="flex flex-col items-center">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-1 ring-1 ring-brand-1/20">
                    <step.icon className="size-5" />
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-brand-1 uppercase">
                    Step 0{index + 1}
                  </p>
                  <h3 className="mt-1 text-base font-semibold sm:text-lg">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Use cases */}
      <section id="use-cases" className="scroll-mt-20 border-y border-border/80 bg-muted/25">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
          <SectionHeading
            eyebrow="Use cases"
            title="Built for warehouse and logistics operations"
            description="Start with the work your team already does every day. Each workflow can use only the tools it needs."
          />

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {useCases.map((useCase) => (
              <div
                key={useCase.title}
                className="card-hover flex flex-col rounded-2xl border border-border/80 bg-card p-6"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-brand-soft text-brand-1 ring-1 ring-brand-1/15">
                  <useCase.icon className="size-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{useCase.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {useCase.text}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border/70 pt-4">
                  {useCase.chips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-border/70 bg-muted/60 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-center text-sm text-muted-foreground">
            <Layers className="size-4 text-brand-1" />
            Not seeing your process? Compose a workflow from any mix of agents and tools.
          </div>
        </div>
      </section>

      {/* Security & roles */}
      <section
        id="security"
        className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20 lg:py-24"
      >
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-12">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Control by design"
              title="Autonomy where it helps. Oversight where it matters."
              description="The point is not to remove your team. It is to give them leverage without giving up the final say."
            />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {guardrails.map((item) => (
                <div key={item.title} className="rounded-xl border border-border/80 bg-card p-4">
                  <span className="flex size-8 items-center justify-center rounded-lg bg-brand-soft text-brand-1 ring-1 ring-brand-1/15">
                    <item.icon className="size-4" />
                  </span>
                  <p className="mt-3 text-sm font-medium">{item.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-md">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold">Roles at a glance</p>
                <p className="text-xs text-muted-foreground">
                  Give each person only what they need
                </p>
              </div>
              <span className="rounded-full border border-brand-1/20 bg-brand-soft px-2.5 py-1 text-[11px] font-medium text-brand-1">
                Admin configurable
              </span>
            </div>
            <div className="mt-5 space-y-3">
              {roles.map((role) => (
                <div
                  key={role.role}
                  className={cn(
                    'flex items-start gap-3.5 rounded-xl border p-4',
                    role.tone,
                  )}
                >
                  <span
                    className={cn(
                      'flex size-9 shrink-0 items-center justify-center rounded-lg',
                      role.iconTone,
                    )}
                  >
                    <role.icon className="size-4" />
                  </span>
                  <div>
                    <p className="text-sm font-medium">{role.role}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                      {role.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-2 rounded-xl border border-border/70 bg-muted/50 p-3 text-xs text-muted-foreground">
              <Lock className="size-3.5 shrink-0 text-brand-1" />
              New sign-ups start read-only and need a role from an administrator.
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 border-y border-border/80 bg-muted/25">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
          <SectionHeading
            eyebrow="FAQ"
            title="Common questions"
            description="Short answers about access, safety, and what the platform does."
          />
          <div className="mt-10 space-y-3">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-xl border border-border/80 bg-card px-5 py-4 transition-colors open:border-brand-1/25"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA + Query */}
      <section className="mx-auto max-w-7xl space-y-6 px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
        <div className="relative overflow-hidden rounded-3xl border border-brand-1/20 bg-card p-8 text-center shadow-md sm:p-12">
          <div
            aria-hidden
            className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(60%_60%_at_50%_0%,black,transparent)] opacity-35"
          />
          <div
            aria-hidden
            className="bg-brand-gradient pointer-events-none absolute -top-32 left-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full opacity-15 blur-3xl"
          />
          <div className="relative">
            <LogoMark className="mx-auto size-12 rounded-2xl" />
            <h2 className="mt-5 text-2xl font-semibold tracking-[-0.02em] sm:text-3xl lg:text-[2.25rem]">
              Ready to put your agents to work?
            </h2>
            <p className="mx-auto mt-3.5 max-w-xl text-base leading-relaxed text-muted-foreground">
              Create an account, get your role from an administrator, and start with a template.
              Your first supervised run is a few clicks away.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/register"
                className={cn(
                  buttonVariants({ size: 'lg' }),
                  'group bg-brand-gradient shadow-brand h-11 rounded-lg px-5.5 text-sm font-medium text-white transition-all hover:brightness-110',
                )}
              >
                Create your account
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/login"
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  'h-11 rounded-lg px-5.5 text-sm font-medium hover:border-brand-1/35 hover:bg-accent/60',
                )}
              >
                Sign in
              </Link>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              No credit card required · New accounts start read-only
            </p>
          </div>
        </div>

        <QueryBox />
      </section>
    </main>
  );
}
