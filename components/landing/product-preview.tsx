import {
  Check,
  CheckCircle2,
  Clock,
  Cpu,
  CreditCard,
  ShieldAlert,
  Ticket,
  UserCheck,
} from 'lucide-react';
import { StatusBadge } from '@/components/shared/status-badge';

const steps = [
  {
    icon: Ticket,
    agent: 'Triage agent',
    detail: 'Classified as billing / refund request · high priority',
    meta: '1.2s · ticket_lookup',
    state: 'done' as const,
  },
  {
    icon: CreditCard,
    agent: 'Billing agent',
    detail: 'Prepared refund_api call for invoice INV-20841',
    meta: 'Awaiting human approval',
    state: 'approval' as const,
  },
  {
    icon: UserCheck,
    agent: 'Dispatch agent',
    detail: 'Notify customer and assign ticket owner',
    meta: 'Queued',
    state: 'pending' as const,
  },
];

export function ProductPreview() {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute -inset-4 -z-10 rounded-[2rem] bg-[radial-gradient(65%_60%_at_35%_15%,color-mix(in_oklab,var(--brand-1)_18%,transparent),transparent_72%)] blur-2xl"
      />

      <div className="mb-2.5 hidden justify-end sm:flex">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-1/25 bg-card/90 px-3 py-1 text-[11px] font-medium text-brand-1 shadow-xs backdrop-blur">
          <ShieldAlert className="size-3.5" />
          Human in the loop
        </span>
      </div>

      <div
        role="img"
        aria-label="Preview of a workflow run paused for human approval"
        className="overflow-hidden rounded-2xl border border-border/80 bg-card/95 shadow-[0_24px_60px_-28px_rgb(12_8_24/0.5)] backdrop-blur"
      >
          <div className="flex items-center gap-2 border-b border-border/80 bg-muted/40 px-4 py-2.5">
            <span className="size-2 rounded-full bg-foreground/15" />
            <span className="size-2 rounded-full bg-foreground/15" />
            <span className="size-2 rounded-full bg-foreground/15" />
            <span className="ml-2 flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
              <Cpu className="size-3 text-brand-1" />
              Agent runs / RUN-104
            </span>
            <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              Live
            </span>
          </div>

          <div className="space-y-4 p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-[15px] font-semibold tracking-tight">Support ticket triage</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Started 42s ago · 3 agents · 1 approval gate
                </p>
              </div>
              <StatusBadge status="waiting_approval" />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between text-[11px] font-medium text-muted-foreground">
                <span>Step 2 of 3</span>
                <span className="tabular-nums text-foreground">67%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                <div className="bg-brand-gradient h-full w-2/3 rounded-full" />
              </div>
            </div>

            <ol className="pt-1">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isLast = index === steps.length - 1;
                return (
                  <li key={step.agent} className="flex gap-3.5">
                    <div className="flex flex-col items-center">
                      <span
                        className={
                          step.state === 'done'
                            ? 'flex size-7 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                            : step.state === 'approval'
                              ? 'flex size-7 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-amber-600 ring-4 ring-amber-500/10 dark:text-amber-400'
                              : 'flex size-7 shrink-0 items-center justify-center rounded-full border border-border bg-muted/70 text-muted-foreground'
                        }
                      >
                        {step.state === 'done' ? (
                          <CheckCircle2 className="size-3.5" />
                        ) : step.state === 'approval' ? (
                          <ShieldAlert className="size-3.5" />
                        ) : (
                          <Clock className="size-3.5" />
                        )}
                      </span>
                      {!isLast && (
                        <span
                          aria-hidden
                          className={
                            step.state === 'done'
                              ? 'my-1.5 w-[1.5px] flex-1 bg-emerald-500/35'
                              : 'my-1.5 w-[1.5px] flex-1 bg-border'
                          }
                        />
                      )}
                    </div>

                    <div className={isLast ? 'min-w-0 flex-1 pb-0.5' : 'min-w-0 flex-1 pb-4'}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <Icon className="size-3.5 text-muted-foreground" />
                          <p className="text-sm font-medium text-foreground">{step.agent}</p>
                        </div>
                        <span className="font-mono text-[11px] text-muted-foreground">
                          {step.meta}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                        {step.detail}
                      </p>

                      {step.state === 'approval' && (
                        <div className="mt-3 rounded-xl border border-amber-500/30 bg-background/85 p-3.5 shadow-xs dark:bg-background/50">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 dark:text-amber-300">
                              <ShieldAlert className="size-3.5 shrink-0" />
                              Approval required
                            </span>
                            <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                              refund_api
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                            Issue refund of{' '}
                            <span className="font-medium tabular-nums text-foreground">
                              ₹4,200.00
                            </span>{' '}
                            for invoice{' '}
                            <span className="font-mono text-[11px] text-foreground">INV-20841</span>.
                          </p>
                          <div className="mt-3 flex items-center gap-2">
                            <span className="bg-brand-gradient inline-flex h-7 items-center gap-1.5 rounded-lg px-3 text-xs font-medium text-white shadow-xs">
                              <Check className="size-3" />
                              Approve
                            </span>
                            <span className="inline-flex h-7 items-center rounded-lg border border-border bg-card px-3 text-xs font-medium text-muted-foreground">
                              Reject
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="flex items-center justify-between border-t border-border/80 pt-3 text-[11px] text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-emerald-500" />
                Every decision is audited
              </span>
              <span className="tabular-nums">3 tools connected</span>
            </div>
          </div>
      </div>

      <div className="mt-3 hidden items-center justify-between gap-3 rounded-xl border border-border/80 bg-card/90 px-4 py-2.5 text-xs shadow-xs backdrop-blur sm:flex">
        <span className="flex items-center gap-2 font-medium text-foreground">
          <CheckCircle2 className="size-4 shrink-0 text-emerald-500" />
          Approved by Priya
        </span>
        <span className="text-[11px] text-muted-foreground">Audit log saved · 12:04</span>
      </div>
    </div>
  );
}
