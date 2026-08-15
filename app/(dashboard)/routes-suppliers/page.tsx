"use client";

import { useState } from "react";

const suppliers = [
  {
    name: "Supplier B",
    origin: "Port Beta",
    supply: "150K",
    transit: "12 days",
    cost: "+8%",
    reliability: "92%",
    risk: "Low",
    score: 91,
  },
  {
    name: "Supplier C",
    origin: "Port Gamma",
    supply: "100K",
    transit: "16 days",
    cost: "+11%",
    reliability: "88%",
    risk: "Low",
    score: 86,
  },
  {
    name: "Supplier D",
    origin: "Port Delta",
    supply: "125K",
    transit: "20 days",
    cost: "+6%",
    reliability: "79%",
    risk: "Medium",
    score: 78,
  },
  {
    name: "Supplier A",
    origin: "Hormuz Corridor",
    supply: "200K",
    transit: "4 days",
    cost: "+2%",
    reliability: "94%",
    risk: "Critical",
    score: 34,
  },
];

const routes = [
  {
    name: "Alternative Route 1",
    supplier: "Supplier B",
    transit: "12 days",
    distance: "3,240 nm",
    cost: "$5.1M",
    capacity: "150K bbl/day",
    risk: "Low",
    score: 91,
  },
  {
    name: "Alternative Route 2",
    supplier: "Supplier C",
    transit: "16 days",
    distance: "4,120 nm",
    cost: "$6.4M",
    capacity: "100K bbl/day",
    risk: "Low",
    score: 86,
  },
  {
    name: "Alternative Route 3",
    supplier: "Supplier D",
    transit: "20 days",
    distance: "4,760 nm",
    cost: "$4.8M",
    capacity: "125K bbl/day",
    risk: "Medium",
    score: 78,
  },
];

export default function RoutesSuppliers() {
  const [selectedSupplier, setSelectedSupplier] = useState("Supplier B");

  const selected = suppliers.find(
    (supplier) => supplier.name === selectedSupplier
  );

  return (
    <main className="min-h-screen bg-[#080b10] text-white">
      <div className="border-b border-white/10 bg-[#0b0f15]">
        <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
          <p className="text-xs uppercase tracking-[0.2em] text-cyan-400">
            Hormuz Network
          </p>

          <div className="mt-2 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight">
                Routes & Suppliers
              </h1>

              <p className="mt-2 max-w-3xl text-sm leading-6 text-white/45">
                Compare alternative crude suppliers and transport corridors
                using supply capacity, delivery time, cost, reliability, and
                operational risk.
              </p>
            </div>

            <div className="rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-2 text-xs text-amber-300">
              3 ALTERNATIVES AVAILABLE
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-6 p-5 sm:p-8">
        {/* Top summary */}
        <div className="grid gap-4 md:grid-cols-4">
          <SummaryCard
            label="Alternative Supply"
            value="375K"
            detail="bbl/day available"
          />

          <SummaryCard
            label="Best Transit"
            value="12 DAYS"
            detail="Supplier B"
          />

          <SummaryCard
            label="Lowest Cost"
            value="+6%"
            detail="Supplier D"
          />

          <SummaryCard
            label="Best Overall"
            value="91 / 100"
            detail="Supplier B"
          />
        </div>

        {/* Supplier table */}
        <section className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
          <div className="border-b border-white/10 p-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-white/30">
                  Supplier Intelligence
                </p>

                <h2 className="mt-2 text-xl font-medium">
                  Alternative crude suppliers
                </h2>
              </div>

              <p className="text-xs text-white/30">
                Ranked by cost, reliability & disruption risk
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left text-sm">
              <thead className="border-b border-white/10 bg-white/[0.02] text-xs uppercase tracking-wider text-white/30">
                <tr>
                  <th className="px-6 py-4 font-medium">Supplier</th>
                  <th className="px-6 py-4 font-medium">Supply</th>
                  <th className="px-6 py-4 font-medium">Transit</th>
                  <th className="px-6 py-4 font-medium">Cost Impact</th>
                  <th className="px-6 py-4 font-medium">Reliability</th>
                  <th className="px-6 py-4 font-medium">Risk</th>
                  <th className="px-6 py-4 font-medium">Score</th>
                  <th className="px-6 py-4 font-medium"></th>
                </tr>
              </thead>

              <tbody>
                {suppliers.map((supplier) => (
                  <tr
                    key={supplier.name}
                    className={`border-b border-white/5 transition last:border-0 ${
                      selectedSupplier === supplier.name
                        ? "bg-cyan-400/[0.05]"
                        : "hover:bg-white/[0.02]"
                    }`}
                  >
                    <td className="px-6 py-5">
                      <div className="font-medium">{supplier.name}</div>
                      <div className="mt-1 text-xs text-white/30">
                        {supplier.origin}
                      </div>
                    </td>

                    <td className="px-6 py-5 text-white/55">
                      {supplier.supply} bbl/day
                    </td>

                    <td className="px-6 py-5 text-white/55">
                      {supplier.transit}
                    </td>

                    <td className="px-6 py-5 text-white/55">
                      {supplier.cost}
                    </td>

                    <td className="px-6 py-5 text-white/55">
                      {supplier.reliability}
                    </td>

                    <td className="px-6 py-5">
                      <RiskBadge risk={supplier.risk} />
                    </td>

                    <td className="px-6 py-5">
                      <span
                        className={`font-semibold ${
                          supplier.score >= 90
                            ? "text-emerald-300"
                            : supplier.score >= 80
                            ? "text-cyan-300"
                            : supplier.score >= 60
                            ? "text-amber-300"
                            : "text-red-300"
                        }`}
                      >
                        {supplier.score}
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      <button
                        onClick={() => setSelectedSupplier(supplier.name)}
                        className="rounded-lg border border-white/10 px-3 py-2 text-xs text-white/60 transition hover:border-cyan-400/30 hover:bg-cyan-400/10 hover:text-cyan-300"
                      >
                        Compare
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Selected supplier */}
        {selected && (
          <section className="rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.04] p-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-cyan-300/70">
                  Selected supplier
                </p>

                <h2 className="mt-2 text-2xl font-semibold">
                  {selected.name}
                </h2>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-white/45">
                  {selected.name} provides {selected.supply} barrels per day
                  through {selected.origin}, with an estimated transit time of{" "}
                  {selected.transit}.
                </p>
              </div>

              <button className="rounded-xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-[#071018] transition hover:bg-cyan-300">
                Select This Strategy
              </button>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-4">
              <MetricCard label="Supply" value={`${selected.supply} bbl/day`} />
              <MetricCard label="Transit" value={selected.transit} />
              <MetricCard label="Cost Impact" value={selected.cost} />
              <MetricCard label="Reliability" value={selected.reliability} />
            </div>
          </section>
        )}

        {/* Route comparison */}
        <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <div>
            <p className="text-xs uppercase tracking-[0.15em] text-white/30">
              Route Intelligence
            </p>

            <h2 className="mt-2 text-xl font-medium">
              Alternative shipping corridors
            </h2>

            <p className="mt-2 text-sm text-white/40">
              Compare transport cost, speed, capacity, and operational risk.
            </p>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {routes.map((route, index) => (
              <div
                key={route.name}
                className={`rounded-2xl border p-5 ${
                  index === 0
                    ? "border-cyan-400/30 bg-cyan-400/[0.05]"
                    : "border-white/10 bg-black/10"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/30">
                      Route {index + 1}
                    </p>

                    <h3 className="mt-2 text-lg font-medium">
                      {route.name}
                    </h3>
                  </div>

                  {index === 0 && (
                    <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-[10px] uppercase tracking-wider text-cyan-300">
                      Recommended
                    </span>
                  )}
                </div>

                <div className="mt-5 space-y-3">
                  <RouteStat label="Supplier" value={route.supplier} />
                  <RouteStat label="Transit" value={route.transit} />
                  <RouteStat label="Distance" value={route.distance} />
                  <RouteStat label="Cost" value={route.cost} />
                  <RouteStat label="Capacity" value={route.capacity} />
                  <div className="flex items-center justify-between border-t border-white/5 pt-3">
                    <span className="text-xs text-white/35">Risk</span>
                    <RiskBadge risk={route.risk} />
                  </div>
                </div>

                <div className="mt-6 border-t border-white/5 pt-5">
                  <div className="flex items-end justify-between">
                    <span className="text-xs text-white/35">
                      Route score
                    </span>
                    <span className="text-2xl font-semibold text-cyan-300">
                      {route.score}
                    </span>
                  </div>

                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full bg-cyan-400"
                      style={{ width: `${route.score}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Recommendation */}
        <section className="rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.04] p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-emerald-300/70">
                Network Recommendation
              </p>

              <h2 className="mt-2 text-xl font-semibold">
                Supplier B + Alternative Route 1
              </h2>

              <p className="mt-3 max-w-3xl text-sm leading-6 text-white/45">
                This combination provides the strongest balance between
                available supply, delivery speed, reliability, and disruption
                risk. It reduces the projected supply gap while maintaining
                sufficient inventory coverage.
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-5 py-4 text-center">
              <div className="text-xs uppercase tracking-wider text-emerald-300/70">
                Expected risk
              </div>
              <div className="mt-1 text-2xl font-semibold text-emerald-300">
                54 / 100
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function SummaryCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <p className="text-xs uppercase tracking-[0.15em] text-white/30">
        {label}
      </p>

      <p className="mt-4 text-2xl font-semibold">{value}</p>

      <p className="mt-2 text-xs text-white/40">{detail}</p>
    </div>
  );
}

function MetricCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/10 p-4">
      <p className="text-xs text-white/30">{label}</p>
      <p className="mt-2 text-sm font-medium">{value}</p>
    </div>
  );
}

function RouteStat({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs text-white/35">{label}</span>
      <span className="text-xs font-medium text-white/65">{value}</span>
    </div>
  );
}

function RiskBadge({ risk }: { risk: string }) {
  const styles =
    risk === "Low"
      ? "bg-emerald-400/10 text-emerald-300"
      : risk === "Medium"
      ? "bg-amber-400/10 text-amber-300"
      : "bg-red-400/10 text-red-300";

  return (
    <span className={`rounded-full px-3 py-1 text-xs ${styles}`}>
      {risk}
    </span>
  );
}