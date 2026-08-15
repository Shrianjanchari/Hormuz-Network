"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Activity,
  BarChart3,
  CheckCircle2,
  CircleGauge,
  Factory,
  GitBranch,
  Menu,
  Route,
  Waves,
  X,
} from "lucide-react";

const navigation = [
  {
    name: "Overview",
    href: "/",
    icon: CircleGauge,
  },
  {
    name: "Supply Network",
    href: "/supply-network",
    icon: GitBranch,
  },
  {
    name: "Routes & Suppliers",
    href: "/routes-suppliers",
    icon: Route,
  },
  {
    name: "Scenario Simulator",
    href: "/simulator",
    icon: BarChart3,
  },
  {
    name: "Action Center",
    href: "/action-center",
    icon: CheckCircle2,
  },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-[#080b10] text-white">
      <div className="flex min-h-screen">

        {/* Desktop Sidebar */}
        <aside className="hidden w-72 shrink-0 border-r border-white/10 bg-[#0b0f15] md:flex md:flex-col">
          <div className="border-b border-white/10 px-6 py-6">
            <Link href="/" className="block">
              <div className="text-xl font-bold tracking-[0.15em]">
                HORMUZ
              </div>

              <div className="text-xl font-bold tracking-[0.15em] text-cyan-400">
                NETWORK
              </div>

              <p className="mt-2 text-[10px] font-medium tracking-[0.18em] text-white/30">
                CRUDE SUPPLY CONTINUITY
              </p>
            </Link>
          </div>

          <div className="px-4 py-6">
            <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/25">
              Operations
            </p>

            <nav className="mt-3 space-y-1.5">
              {navigation.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                      active
                        ? "bg-cyan-400/10 text-cyan-300"
                        : "text-white/45 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <Icon
                      size={17}
                      strokeWidth={1.8}
                      className={
                        active
                          ? "text-cyan-300"
                          : "text-white/30 group-hover:text-white/60"
                      }
                    />

                    <span>{item.name}</span>

                    {active && (
                      <span className="ml-auto h-1.5 w-1.5 rounded-full bg-cyan-300" />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="mt-auto p-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                  <Factory size={17} />
                </div>

                <div>
                  <p className="text-sm font-medium">
                    GulfStar Refining
                  </p>

                  <p className="mt-1 text-[11px] text-white/30">
                    Supply Manager
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 text-[11px] text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                System operational
              </div>
            </div>
          </div>
        </aside>

        {/* Mobile Sidebar */}
        {mobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <button
              aria-label="Close navigation"
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />

            <aside className="relative flex h-full w-[285px] flex-col border-r border-white/10 bg-[#0b0f15] shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                >
                  <div className="text-xl font-bold tracking-[0.15em]">
                    HORMUZ
                  </div>

                  <div className="text-xl font-bold tracking-[0.15em] text-cyan-400">
                    NETWORK
                  </div>

                  <p className="mt-2 text-[10px] tracking-[0.18em] text-white/30">
                    CRUDE SUPPLY CONTINUITY
                  </p>
                </Link>

                <button
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border border-white/10 p-2 text-white/50 hover:bg-white/5 hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="px-4 py-6">
                <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/25">
                  Operations
                </p>

                <nav className="mt-3 space-y-1.5">
                  {navigation.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.href);

                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                          active
                            ? "bg-cyan-400/10 text-cyan-300"
                            : "text-white/45 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <Icon size={17} />
                        <span>{item.name}</span>

                        {active && (
                          <span className="ml-auto h-1.5 w-1.5 rounded-full bg-cyan-300" />
                        )}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="mt-auto p-4">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                      <Factory size={17} />
                    </div>

                    <div>
                      <p className="text-sm font-medium">
                        GulfStar Refining
                      </p>

                      <p className="mt-1 text-[11px] text-white/30">
                        Supply Manager
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-[11px] text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    System operational
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}

        <div className="min-w-0 flex-1">
          {/* Global Header */}
          <header className="sticky top-0 z-30 border-b border-white/10 bg-[#080b10]/90 backdrop-blur-xl">
            <div className="flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setMobileOpen(true)}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-2 text-white/55 transition hover:bg-white/5 hover:text-white md:hidden"
                  aria-label="Open navigation"
                >
                  <Menu size={19} />
                </button>

                <div>
                  <div className="flex items-center gap-2">
                    <Activity
                      size={15}
                      className="text-cyan-300"
                    />

                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/35">
                      Control Center
                    </span>
                  </div>

                  <p className="mt-1 hidden text-xs text-white/30 sm:block">
                    Crude Supply Continuity Platform
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-[10px] text-white/35 sm:flex">
                  <Waves size={13} />
                  30 DAY SCENARIO
                </div>

                <div className="flex items-center gap-2 rounded-full border border-red-400/20 bg-red-400/10 px-3 py-2 text-[10px] font-medium text-red-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
                  HIGH RISK
                </div>
              </div>
            </div>
          </header>

          <main>{children}</main>
        </div>
      </div>
    </div>
  );
}