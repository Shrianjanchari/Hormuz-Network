import Link from "next/link";
import { scenarios } from "./data/scenarios";

type Scenario = (typeof scenarios)[keyof typeof scenarios];

const scenario: Scenario = scenarios[30];

const stats = [
  {
    label: "Hormuz Status",
    value: "DISRUPTED",
    detail: "Primary crude corridor unavailable",
    status: "Critical",
  },
  {
    label: "Supply Risk",
    value: "HIGH",
    detail: `Risk score ${scenario.risk} / 100`,
    status: "High",
  },
  {
    label: "Inventory Coverage",
    value: `${scenario.inventory} DAYS`,
    detail:
      scenario.inventory === 0
        ? "Reserve exhausted"
        : "At current consumption",
    status: "Warning",
  },
  {
    label: "Financial Exposure",
    value: `$${scenario.exposure}M`,
    detail: "Estimated 30-day impact",
    status: "At risk",
  },
];

const shipments = [
  {
    id: "HN-2048",
    supplier: "Supplier A",
    route: "Hormuz",
    eta: "4 days",
    status: "At Risk",
  },
  {
    id: "HN-2051",
    supplier: "Supplier B",
    route: "Alternative 1",
    eta: "9 days",
    status: "Delayed",
  },
  {
    id: "HN-2053",
    supplier: "Supplier C",
    route: "Alternative 2",
    eta: "11 days",
    status: "On Track",
  },
  {
    id: "HN-2058",
    supplier: "Supplier D",
    route: "Alternative 3",
    eta: "15 days",
    status: "On Track",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <div className="border-b border-white/10 px-5 py-6 sm:px-8">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-white/35">
            Overview
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Supply Overview
          </h1>

          <p className="mt-2 text-sm text-white/40">
            GulfStar Refining · Saturday, August 15, 2026
          </p>
        </div>
      </div>

      <div className="space-y-6 p-5 sm:p-8">
        <div>
          <p className="text-sm text-white/40">
            Current operating scenario
          </p>

          <h2 className="mt-1 text-3xl font-semibold tracking-tight">
            Good evening, Supply Manager.
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.15em] text-white/35">
                  {stat.label}
                </span>

                <span className="text-[10px] uppercase tracking-wider text-white/30">
                  {stat.status}
                </span>
              </div>

              <div className="mt-5 text-2xl font-semibold">
                {stat.value}
              </div>

              <p className="mt-2 text-xs leading-5 text-white/40">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-white/35">
                  Supply Risk Projection
                </p>

                <h3 className="mt-2 text-lg font-medium">
                  30-day disruption scenario
                </h3>
              </div>

              <div className="rounded-full bg-red-400/10 px-3 py-1 text-xs text-red-300">
                Risk {scenario.risk}/100
              </div>
            </div>

            <div className="mt-8 h-56">
              <div className="flex h-full items-end gap-3">
                {[32, 40, 48, 55, 64, 72, 81, 88, 94].map(
                  (height, index) => (
                    <div
                      key={index}
                      className="flex h-full flex-1 items-end"
                    >
                      <div
                        className="w-full rounded-t-lg bg-cyan-400/70 transition-all duration-500"
                        style={{
                          height: `${height}%`,
                        }}
                      />
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="mt-4 flex justify-between text-[11px] text-white/30">
              <span>Day 0</span>
              <span>Day 7</span>
              <span>Day 14</span>
              <span>Day 21</span>
              <span>Day 30</span>
            </div>
          </div>

          <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.05] p-6">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs uppercase tracking-[0.15em] text-cyan-300/70">
                AI Recommendation
              </p>

              <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs text-cyan-300">
                {scenario.confidence}% confidence
              </span>
            </div>

            <h3 className="mt-5 text-xl font-semibold leading-8">
              {scenario.recommendation}
            </h3>

            <p className="mt-4 text-sm leading-6 text-white/50">
              The current scenario creates a projected{" "}
              {scenario.supplyGap === 0
                ? "no immediate"
                : `${scenario.supplyGap}-day`}{" "}
              supply gap. Alternative suppliers can reduce exposure while
              preserving additional inventory coverage.
            </p>

            <div className="mt-6 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-white/45">
                  Supply gap
                </span>

                <span className="text-cyan-300">
                  {scenario.supplyGap === 0
                    ? "No gap"
                    : `${scenario.supplyGap} days`}
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-white/45">
                  Risk score
                </span>

                <span className="text-cyan-300">
                  {scenario.risk} / 100
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-white/45">
                  Supplier shift
                </span>

                <span className="text-cyan-300">
                  {scenario.supplierShift}
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-white/45">
                  Shipment reroute
                </span>

                <span className="text-cyan-300">
                  {scenario.reroute}
                </span>
              </div>
            </div>

            <Link
              href="/action-center"
              className="mt-7 block w-full rounded-xl bg-cyan-400 px-4 py-3 text-center text-sm font-semibold text-[#071018] transition hover:bg-cyan-300"
            >
              View Recommended Strategy
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-white/35">
                Critical Alerts
              </p>

              <h3 className="mt-2 text-lg font-medium">
                Requires attention
              </h3>
            </div>

            <span className="text-xs text-white/30">
              3 active
            </span>
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-3">
            <Alert text="Shipment HN-2048 expected to be delayed by 6 days." />

            <Alert text="Inventory coverage is below the 21-day safety target." />

            <Alert text="Alternative Supplier C has limited remaining capacity." />
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
          <div className="flex items-center justify-between border-b border-white/10 p-6">
            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-white/35">
                Operations
              </p>

              <h3 className="mt-2 text-lg font-medium">
                Active Shipments
              </h3>
            </div>

            <Link
              href="/action-center"
              className="text-sm text-cyan-300 transition hover:text-cyan-200"
            >
              View all
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="border-b border-white/10 text-xs uppercase tracking-wider text-white/30">
                <tr>
                  <th className="px-6 py-4 font-medium">Shipment</th>
                  <th className="px-6 py-4 font-medium">Supplier</th>
                  <th className="px-6 py-4 font-medium">Route</th>
                  <th className="px-6 py-4 font-medium">ETA</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                </tr>
              </thead>

              <tbody>
                {shipments.map((shipment) => (
                  <tr
                    key={shipment.id}
                    className="border-b border-white/5 last:border-0"
                  >
                    <td className="px-6 py-4 font-medium">
                      {shipment.id}
                    </td>

                    <td className="px-6 py-4 text-white/50">
                      {shipment.supplier}
                    </td>

                    <td className="px-6 py-4 text-white/50">
                      {shipment.route}
                    </td>

                    <td className="px-6 py-4 text-white/50">
                      {shipment.eta}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs ${
                          shipment.status === "At Risk"
                            ? "bg-red-400/10 text-red-300"
                            : shipment.status === "Delayed"
                            ? "bg-amber-400/10 text-amber-300"
                            : "bg-emerald-400/10 text-emerald-300"
                        }`}
                      >
                        {shipment.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-white/30">
                Executive Summary
              </p>

              <h3 className="mt-2 text-lg font-medium">
                Current operating position
              </h3>

              <p className="mt-3 max-w-3xl text-sm leading-6 text-white/45">
                GulfStar Refining currently faces a high-risk crude supply
                scenario under the 30-day Hormuz disruption assumption.
                Immediate procurement diversification and shipment rerouting
                are recommended to reduce supply exposure and protect
                operational continuity.
              </p>
            </div>

            <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.05] px-6 py-4 text-center">
              <div className="text-xs uppercase tracking-wider text-white/30">
                Recommended Strategy
              </div>

              <div className="mt-1 text-sm font-semibold text-cyan-300">
                {scenario.supplierShift} supplier diversification
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Alert({ text }: { text: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/10 p-4 text-sm leading-6 text-white/55">
      <span className="mr-2 text-red-400">
        ●
      </span>

      {text}
    </div>
  );
}