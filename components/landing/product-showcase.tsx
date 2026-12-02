'use client';

import { useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleDashed,
  Download,
  FileText,
  Inbox,
  Play,
  ShieldAlert,
  Sparkles,
  Ticket,
  Workflow,
} from 'lucide-react';
import { PriorityBadge } from '@/components/shared/priority-badge';
import { StatusBadge } from '@/components/shared/status-badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const tickets = [
  {
    id: 'TCK-4821',
    subject: 'Double charged for warehouse slot booking',
    customer: 'Meridian Logistics',
    status: 'open',
    priority: 'urgent',
    agent: 'Billing Agent',
  },
  {
    id: 'TCK-4820',
    subject: 'Need to reschedule inbound delivery',
    customer: 'Northline Foods',
    status: 'pending',
    priority: 'high',
    agent: 'Dispatch Agent',
  },
  {
    id: 'TCK-4819',
    subject: 'Requesting GST invoice for March',
    customer: 'Aster Retail',
    status: 'resolved',
    priority: 'medium',
    agent: 'Triage Agent',
  },
];

const fields = [
  { label: 'Invoice number', value: 'INV-20841', confidence: 0.98 },
  { label: 'Vendor', value: 'Meridian Logistics Pvt Ltd', confidence: 0.95 },
  { label: 'Invoice date', value: '12 Mar 2026', confidence: 0.91 },
  { label: 'Total amount', value: '₹1,24,500.00', confidence: 0.72 },
];

function WindowChrome({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-border/80 bg-muted/40 px-4 py-2.5">
      <span className="size-2 rounded-full bg-foreground/15" />
      <span className="size-2 rounded-full bg-foreground/15" />
      <span className="size-2 rounded-full bg-foreground/15" />
      <span className="ml-2 text-[11px] font-medium text-muted-foreground">{title}</span>
      <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-700 dark:text-emerald-300">
        <span className="size-1.5 rounded-full bg-emerald-500" />
        Live data
      </span>
    </div>
  );
}

function TicketsPanel() {
  return (
    <div>
      <WindowChrome title="Support / Tickets" />
      <div className="space-y-2.5 p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-sm font-semibold">Support inbox</p>
            <p className="text-xs text-muted-foreground">
              Every ticket triaged, prioritised and routed
            </p>
          </div>
          <div className="flex gap-1.5">
            <span className="rounded-md border border-brand-1/20 bg-brand-soft px-2.5 py-1 text-[11px] font-medium text-brand-1">
              Open 12
            </span>
            <span className="rounded-md bg-red-500/10 px-2.5 py-1 text-[11px] font-medium text-red-700 dark:text-red-300">
              Urgent 3
            </span>
          </div>
        </div>
        {tickets.map((ticket) => (
          <div
            key={ticket.id}
            className="flex flex-wrap items-center gap-3 rounded-xl border border-border/80 bg-background/70 px-3.5 py-2.5"
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand-1">
              <Inbox className="size-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium">{ticket.subject}</p>
              <p className="text-[11px] text-muted-foreground">
                <span className="font-mono">{ticket.id}</span> · {ticket.customer}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <PriorityBadge priority={ticket.priority} />
              <StatusBadge status={ticket.status} />
            </div>
            <span className="hidden w-28 text-right text-[11px] text-muted-foreground sm:block">
              {ticket.agent}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function WorkflowPanel() {
  const agents = [
    { icon: Sparkles, name: 'Triage', detail: 'Classify & prioritise' },
    { icon: BadgeCheck, name: 'Billing', detail: 'Check invoices, refunds' },
    { icon: ShieldAlert, name: 'Approval', detail: 'Human decision' },
    { icon: Workflow, name: 'Dispatch', detail: 'Assign & notify' },
  ];

  return (
    <div>
      <WindowChrome title="Workflows / Support triage" />
      <div className="space-y-4 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-sm font-semibold">Support triage & dispatch</p>
            <p className="text-xs text-muted-foreground">Active · version 4 · 3 tools connected</p>
          </div>
          <span className="bg-brand-gradient shadow-brand inline-flex h-7 items-center gap-1.5 rounded-lg px-3 text-[11px] font-medium text-white">
            <Play className="size-3" />
            Run workflow
          </span>
        </div>

        <div className="rounded-xl border border-border/80 bg-background/70 p-4">
          <div className="grid gap-2.5 sm:grid-cols-2 lg:flex lg:items-center lg:gap-2">
            {agents.map((agent, index) => (
              <div key={agent.name} className="flex items-center gap-2 lg:min-w-0 lg:flex-1">
                <div className="flex w-full items-center gap-2.5 rounded-lg border border-border/80 bg-card px-3 py-2.5 shadow-xs">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-brand-soft text-brand-1">
                    <agent.icon className="size-3.5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-xs font-medium">{agent.name}</span>
                    <span className="block truncate text-[11px] text-muted-foreground">
                      {agent.detail}
                    </span>
                  </span>
                </div>
                {index < agents.length - 1 && (
                  <ChevronRight className="hidden size-3.5 shrink-0 text-muted-foreground lg:block" />
                )}
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border/70 pt-3">
            {['ticket_lookup', 'invoice_search', 'refund_api', 'assign_ticket'].map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-border/80 bg-muted/50 px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/25 bg-background/75 p-3.5 text-xs">
          <ShieldAlert className="mt-0.5 size-4 shrink-0 text-amber-600 dark:text-amber-400" />
          <p className="leading-relaxed text-muted-foreground">
            <span className="font-medium text-foreground">Guardrails built in.</span> Tools such as
            refunds and email sending always pause for a person.
          </p>
        </div>
      </div>
    </div>
  );
}

function ApprovalPanel() {
  return (
    <div>
      <WindowChrome title="Agent runs / RUN-104" />
      <div className="space-y-3 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-sm font-semibold">Refund request · Meridian Logistics</p>
            <p className="text-xs text-muted-foreground">Started 1m 12s ago · 2 of 3 steps done</p>
          </div>
          <StatusBadge status="waiting_approval" />
        </div>

        {[
          { title: 'Triage agent', text: 'Matched ticket to fee dispute · high priority', time: '1.2s' },
          { title: 'Billing agent', text: 'Found invoice INV-20841 and prepared a ₹4,200 refund', time: '1.4s' },
        ].map((step) => (
          <div
            key={step.title}
            className="flex items-start gap-3 rounded-xl border border-border/80 bg-background/70 p-3"
          >
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-500" />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium">{step.title}</p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">{step.text}</p>
            </div>
            <span className="font-mono text-[10px] tabular-nums text-muted-foreground">
              {step.time}
            </span>
          </div>
        ))}

        <div className="rounded-xl border border-amber-500/30 bg-background/85 p-3.5 shadow-xs dark:bg-background/50">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="flex items-center gap-1.5 text-xs font-medium text-amber-700 dark:text-amber-300">
              <ShieldAlert className="size-3.5" />
              Approval required
            </p>
            <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
              refund_api
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
            Billing agent wants to issue a{' '}
            <span className="font-medium tabular-nums text-foreground">₹4,200.00</span> refund for
            invoice <span className="font-mono text-[11px] text-foreground">INV-20841</span>. The
            run is paused until you decide.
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

        <p className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <CircleDashed className="size-3.5" />
          Next: Dispatch agent notifies the customer and assigns an owner.
        </p>
      </div>
    </div>
  );
}

function ExtractionPanel() {
  return (
    <div>
      <WindowChrome title="Data extraction / INV-20841.pdf" />
      <div className="space-y-3 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-lg bg-brand-soft text-brand-1">
              <FileText className="size-4" />
            </span>
            <div>
              <p className="text-sm font-semibold">INV-20841.pdf</p>
              <p className="text-xs text-muted-foreground">Extracted in 6.2s · 9 fields</p>
            </div>
          </div>
          <div className="flex gap-1.5">
            <span className="inline-flex h-7 items-center gap-1 rounded-lg border border-border/80 bg-background/70 px-2.5 text-[11px] font-medium">
              <Download className="size-3" />
              CSV
            </span>
            <span className="inline-flex h-7 items-center gap-1 rounded-lg border border-border/80 bg-background/70 px-2.5 text-[11px] font-medium">
              <Download className="size-3" />
              JSON
            </span>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-border/80 bg-background/70">
          {fields.map((field, index) => (
            <div
              key={field.label}
              className={
                index === 0
                  ? 'flex items-center gap-3 px-3.5 py-2.5'
                  : 'flex items-center gap-3 border-t border-border/70 px-3.5 py-2.5'
              }
            >
              <div className="min-w-0 flex-1">
                <p className="text-[11px] text-muted-foreground">{field.label}</p>
                <p className="truncate text-xs font-medium">{field.value}</p>
              </div>
              <div className="w-20 sm:w-24">
                <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className={
                      field.confidence < 0.8
                        ? 'h-full rounded-full bg-amber-500'
                        : 'h-full rounded-full bg-emerald-500'
                    }
                    style={{ width: `${Math.round(field.confidence * 100)}%` }}
                  />
                </div>
              </div>
              <span
                className={
                  field.confidence < 0.8
                    ? 'w-12 text-right font-mono text-[11px] font-medium tabular-nums text-amber-600 dark:text-amber-400'
                    : 'w-12 text-right font-mono text-[11px] font-medium tabular-nums text-emerald-600 dark:text-emerald-400'
                }
              >
                {Math.round(field.confidence * 100)}%
              </span>
            </div>
          ))}
        </div>

        <p className="flex items-center gap-2 rounded-xl border border-border/70 bg-muted/50 px-3.5 py-2.5 text-[11px] text-muted-foreground">
          <Sparkles className="size-3.5 shrink-0 text-amber-500" />
          Low-confidence fields are flagged in amber for review before export.
        </p>
      </div>
    </div>
  );
}

const tabs = [
  { value: 'tickets', label: 'Tickets', icon: Ticket, panel: <TicketsPanel /> },
  { value: 'workflows', label: 'Workflows', icon: Workflow, panel: <WorkflowPanel /> },
  { value: 'approvals', label: 'Approvals', icon: ShieldAlert, panel: <ApprovalPanel /> },
  { value: 'extractions', label: 'Extraction', icon: FileText, panel: <ExtractionPanel /> },
];

export function ProductShowcase() {
  const [value, setValue] = useState('tickets');

  return (
    <Tabs
      value={value}
      onValueChange={(next) => setValue(String(next))}
      className="gap-0 overflow-hidden rounded-2xl border border-border/80 bg-card/85 shadow-md backdrop-blur"
    >
      <div className="flex flex-col gap-3 border-b border-border/80 bg-muted/30 p-3 sm:flex-row sm:items-center sm:justify-between sm:px-4">
        <TabsList className="grid w-full grid-cols-2 gap-1 rounded-xl bg-background/80 p-1 group-data-horizontal/tabs:h-auto sm:inline-flex sm:w-auto sm:flex-wrap sm:rounded-full">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="h-8 gap-1.5 rounded-lg px-3 py-1.5 text-xs sm:h-7 sm:rounded-full sm:text-sm data-active:border-brand-1/20 data-active:bg-brand-soft data-active:text-brand-1"
            >
              <tab.icon className="size-3.5" />
              <span>{tab.label}</span>
            </TabsTrigger>
          ))}
        </TabsList>
        <span className="hidden items-center gap-1.5 text-[11px] text-muted-foreground md:flex">
          <ArrowRight className="size-3.5 text-brand-1" />
          One workspace, four connected surfaces
        </span>
      </div>

      {tabs.map((tab) => (
        <TabsContent key={tab.value} value={tab.value}>
          {tab.panel}
        </TabsContent>
      ))}
    </Tabs>
  );
}
