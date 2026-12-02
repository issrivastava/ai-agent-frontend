'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, Menu } from 'lucide-react';
import { Logo } from '@/components/brand/logo';
import { ThemeToggle } from '@/components/layout/theme-toggle';
import { Button, buttonVariants } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const links = [
  { href: '#product', label: 'Product' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#use-cases', label: 'Use cases' },
  { href: '#security', label: 'Security' },
  { href: '#faq', label: 'FAQ' },
];

export function LandingHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="glass sticky top-0 z-40 border-b border-border/75">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <div className="flex items-center">
          <Link href="/" aria-label="Nexora.ai home" className="inline-flex shrink-0 items-center">
            <Logo markClassName="size-8 rounded-lg" />
          </Link>
        </div>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 rounded-full border border-border/75 bg-card/75 p-1 shadow-xs lg:flex"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-1.5 text-[13px] font-medium whitespace-nowrap text-muted-foreground transition-colors hover:bg-muted/80 hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
          <Link
            href="/contact"
            className="rounded-full px-3 py-1.5 text-[13px] font-medium whitespace-nowrap text-muted-foreground transition-colors hover:bg-muted/80 hover:text-foreground"
          >
            Contact
          </Link>
        </nav>

        <div className="flex items-center justify-end gap-2">
          <ThemeToggle />
          <Link
            href="/login"
            className={cn(
              buttonVariants({ variant: 'ghost', size: 'sm' }),
              'hidden h-9 rounded-lg px-3.5 text-[13px] font-medium text-muted-foreground hover:text-foreground sm:inline-flex',
            )}
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className={cn(
              buttonVariants({ size: 'sm' }),
              'group bg-brand-gradient shadow-brand hidden h-9 rounded-lg px-4 text-[13px] font-medium text-white transition-all hover:brightness-110 sm:inline-flex',
            )}
          >
            Get started
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="size-9 lg:hidden"
            aria-label="Open navigation"
            onClick={() => setOpen(true)}
          >
            <Menu className="size-5" />
          </Button>
        </div>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="w-[88vw] max-w-sm">
          <SheetHeader className="border-b pb-4">
            <SheetTitle>
              <Logo markClassName="size-8 rounded-lg" subtitle={null} />
            </SheetTitle>
          </SheetHeader>

          <nav aria-label="Mobile navigation" className="flex flex-col gap-1 px-4 py-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {l.label}
                <ArrowRight className="size-3.5 opacity-50" />
              </a>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              Contact
              <ArrowRight className="size-3.5 opacity-50" />
            </Link>
          </nav>

          <div className="mt-auto space-y-2.5 border-t p-4">
            <Link
              href="/register"
              onClick={() => setOpen(false)}
              className={cn(
                buttonVariants(),
                'group bg-brand-gradient shadow-brand h-10 w-full rounded-lg text-white transition-all hover:brightness-110',
              )}
            >
              Create your account
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className={cn(
                buttonVariants({ variant: 'outline' }),
                'h-10 w-full rounded-lg hover:border-brand-1/35 hover:bg-accent/60',
              )}
            >
              Sign in
            </Link>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
