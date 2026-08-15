"use client";

import { useMemo, useState } from "react";
import { scenarios, type ScenarioDays } from "../data/scenarios";
import { generateDecision } from "../utils/decision-engine";

export default function Simulator() {
  const [days, setDays] = useState<ScenarioDays>(30);

  const scenario = useMemo(() => scenarios[days], [days]);

  const decision = useMemo(
    () =>
      generateDecision({
        disruptionDays: days,
        inventoryDays: scenario.inventory,
        supplyGapDays: scenario.supplyGap,
        riskScore: scenario.risk,
      }),
    [days, scenario]
  );

  const riskLabel =
    scenario.risk >= 85
      ? "CRITICAL"
      : scenario.risk >= 70
      ? "HIGH"
      : scenario.risk >= 55
      ? "ELEVATED"
      : "MODERATE";

  const riskColor =
    scenario.risk >= 85
      ? "text-red-300"
      : scenario.risk >= 70
      ? "text-orange-300"
      : scenario.risk >= 55
      ? "text-amber-300"
      : "text-emerald-300";

  return (
    <div className="min-h-screen">
      <div className="border-b border-white/10 px-5 py-6 sm:px-8">
        <p className="text-xs uppercase tracking-[0.2em] text-cyan-400">
          Scenario Simulator
        </p>

        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          Disruption Scenario Engine
        </h1>

        <p className="mt-2 max-w-3xl text-sm leading-6 text-white/40">
          Simulate how a prolonged Strait of Hormuz disruption affects crude
          inventory, supply continuity, financial exposure, and response
          strategy.
        </p>
      </div>

      <div className="space-y-6 p-5 sm:p-8">
        {/* Scenario selector */}
        <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-white/30">
                Scenario Control
              </p>

              <h2 className="mt-2 text-xl font-medium">
                Strait of Hormuz unavailable for:
              </h2>

              <p className="mt-2 text-sm text-white/40">
                Select a duration to simulate the refinery's response.
              </p>
            </div>

            <div className="grid grid-cols-4 gap-2 rounded-xl border border-white/10 bg-black/10 p-2">
              {([7, 14, 30, 60] as ScenarioDays[]).map((option) => (
                <button
                  key={option}
                  onClick={() => setDays(option)}
                  className={`rounded-lg px-4 py-3 text-sm font-medium transition ${
                    days === option
                      ? "bg-cyan-400 text-[#071018]"
                      : "text-white/45 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {option} days
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Active scenario */}
        <section className="rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.04] p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-cyan-300/70">
                Active Scenario
              </p>

              <h2 className="mt-2 text-2xl font-semibold">
                {days}-day disruption
              </h2>

              <p className="mt-2 text-sm text-white/45">
                Current refinery inventory baseline:{" "}
                <span className="text-white/70">18 days</span>
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/10 px-6 py-4 text-center">
              <div className="text-xs uppercase tracking-wider text-white/30">
                Risk Score
              </div>

              <div className={`mt-1 text-3xl font-semibold ${riskColor}`}>
                {scenario.risk}
              </div>

              <div className={`mt-1 text-xs ${riskColor}`}>
                {riskLabel}
              </div>
            </div>
          </div>
        </section>

        {/* Metrics */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            label="Inventory Remaining"
            value={`${scenario.inventory} days`}
            detail={
              scenario.inventory === 0
                ? "Reserve exhausted"
                : "Estimated coverage"
            }
          />

          <MetricCard
            label="Supply Gap"
            value={
              scenario.supplyGap === 0
                ? "No gap"
                : `${scenario.supplyGap} days`
            }
            detail="Projected uncovered period"
          />

          <MetricCard
            label="Financial Exposure"
            value={`$${scenario.exposure}M`}
            detail={`${days}-day scenario`}
          />

          <MetricCard
            label="Supply at Risk"
            value={`${scenario.atRisk}K`}
            detail="bbl/day"
          />
        </div>

        {/* Decision engine */}
        <section className="rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.04] p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-cyan-300/70">
                AI Decision Engine
              </p>

              <h2 className="mt-2 text-xl font-semibold">
                Recommended response
              </h2>

              <p className="mt-4 max-w-4xl text-sm leading-7 text-white/50">
                {decision.recommendation}
              </p>
            </div>

            <div className="rounded-2xl border border-cyan-400/20 bg-black/10 px-6 py-5 text-center">
              <div className="text-xs uppercase tracking-wider text-white/30">
                Urgency
              </div>

              <div className="mt-2 text-lg font-semibold text-cyan-300">
                {decision.urgency}
              </div>

              <div className="mt-2 text-xs text-white/35">
                {decision.strategy}
              </div>
            </div>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-3">
            <DecisionCard
              title="Supplier Shift"
              value={`${decision.supplierShift}%`}
              detail="Procurement moved to alternatives"
            />

            <DecisionCard
              title="Shipment Reroute"
              value={`${decision.shipmentsToReroute} shipments`}
              detail="Affected cargo to reroute"
            />

            <DecisionCard
              title="Network Status"
              value={scenario.networkStatus}
              detail="Current operating condition"
            />
          </div>
        </section>

        {/* Network impact */}
        <section className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
          <div className="border-b border-white/10 p-6">
            <p className="text-xs uppercase tracking-[0.15em] text-white/30">
              Network Impact
            </p>

            <h2 className="mt-2 text-xl font-medium">
              How the supply strategy changes
            </h2>

            <p className="mt-2 text-sm text-white/40">
              Longer disruptions require progressively stronger diversification
              and rerouting measures.
            </p>
          </div>

          <div className="grid gap-0 lg:grid-cols-3">
            <ImpactCard
              number="01"
              title="Supplier Diversification"
              value={`${decision.supplierShift}%`}
              detail="of procurement shifted to alternatives"
            />

            <ImpactCard
              number="02"
              title="Shipment Rerouting"
              value={`${decision.shipmentsToReroute}`}
              detail="shipments requiring route changes"
            />

            <ImpactCard
              number="03"
              title="Response Level"
              value={decision.urgency}
              detail={decision.strategy}
            />
          </div>
        </section>

        {/* Inventory projection */}
        <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-white/30">
                Inventory Projection
              </p>

              <h2 className="mt-2 text-xl font-medium">
                Remaining crude coverage
              </h2>
            </div>

            <div className="text-right">
              <p className="text-3xl font-semibold">
                {scenario.inventory}
              </p>

              <p className="text-xs text-white/30">
                days remaining
              </p>
            </div>
          </div>

          <div className="mt-7 h-5 overflow-hidden rounded-full bg-white/5">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                scenario.inventory === 0
                  ? "bg-red-400"
                  : scenario.inventory <= 5
                  ? "bg-orange-400"
                  : "bg-cyan-400"
              }`}
              style={{
                width: `${Math.max(
                  (scenario.inventory / 18) * 100,
                  3
                )}%`,
              }}
            />
          </div>

          <div className="mt-3 flex justify-between text-[11px] text-white/25">
            <span>0</span>
            <span>6</span>
            <span>12</span>
            <span>18 days</span>
          </div>

          {scenario.inventory === 0 && (
            <div className="mt-5 rounded-xl border border-red-400/20 bg-red-400/[0.05] p-4">
              <p className="text-sm font-medium text-red-300">
                Inventory reserve exhausted
              </p>

              <p className="mt-1 text-xs leading-5 text-white/40">
                Immediate alternative procurement and shipment rerouting are
                required to maintain refinery continuity.
              </p>
            </div>
          )}
        </section>

        {/* Business impact */}
        <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <p className="text-xs uppercase tracking-[0.15em] text-white/30">
            Business Impact
          </p>

          <h2 className="mt-2 text-xl font-medium">
            Operational consequences
          </h2>

          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <ImpactMetric
              label="Inventory Pressure"
              value={
                scenario.inventory === 0
                  ? "Critical"
                  : scenario.inventory <= 5
                  ? "High"
                  : "Moderate"
              }
            />

            <ImpactMetric
              label="Supply Continuity"
              value={
                scenario.supplyGap > 0
                  ? "At Risk"
                  : "Maintainable"
              }
            />

            <ImpactMetric
              label="Procurement Pressure"
              value={
                days >= 30
                  ? "Very High"
                  : days >= 14
                  ? "High"
                  : "Moderate"
              }
            />

            <ImpactMetric
              label="Financial Exposure"
              value={`$${scenario.exposure}M`}
            />
          </div>
        </section>

        {/* Scenario comparison */}
        <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <p className="text-xs uppercase tracking-[0.15em] text-white/30">
            Scenario Comparison
          </p>

          <h2 className="mt-2 text-xl font-medium">
            Risk progression
          </h2>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[800px] text-left text-sm">
              <thead className="border-b border-white/10 text-xs uppercase tracking-wider text-white/30">
                <tr>
                  <th className="px-5 py-4 font-medium">
                    Duration
                  </th>

                  <th className="px-5 py-4 font-medium">
                    Inventory
                  </th>

                  <th className="px-5 py-4 font-medium">
                    Supply Gap
                  </th>

                  <th className="px-5 py-4 font-medium">
                    Exposure
                  </th>

                  <th className="px-5 py-4 font-medium">
                    Risk
                  </th>

                  <th className="px-5 py-4 font-medium">
                    Strategy
                  </th>
                </tr>
              </thead>

              <tbody>
                {([7, 14, 30, 60] as ScenarioDays[]).map((period) => {
                  const item = scenarios[period];

                  const itemDecision = generateDecision({
                    disruptionDays: period,
                    inventoryDays: item.inventory,
                    supplyGapDays: item.supplyGap,
                    riskScore: item.risk,
                  });

                  return (
                    <tr
                      key={period}
                      className={`border-b border-white/5 last:border-0 ${
                        days === period
                          ? "bg-cyan-400/[0.04]"
                          : ""
                      }`}
                    >
                      <td className="px-5 py-4 font-medium">
                        {period} days
                      </td>

                      <td className="px-5 py-4 text-white/50">
                        {item.inventory} days
                      </td>

                      <td className="px-5 py-4 text-white/50">
                        {item.supplyGap === 0
                          ? "No gap"
                          : `${item.supplyGap} days`}
                      </td>

                      <td className="px-5 py-4 text-white/50">
                        ${item.exposure}M
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs ${
                            item.risk >= 85
                              ? "bg-red-400/10 text-red-300"
                              : item.risk >= 70
                              ? "bg-orange-400/10 text-orange-300"
                              : item.risk >= 55
                              ? "bg-amber-400/10 text-amber-300"
                              : "bg-emerald-400/10 text-emerald-300"
                          }`}
                        >
                          {item.risk}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-white/50">
                        {itemDecision.strategy}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}

function MetricCard({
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

      <p className="mt-4 text-2xl font-semibold">
        {value}
      </p>

      <p className="mt-2 text-xs text-white/40">
        {detail}
      </p>
    </div>
  );
}

function DecisionCard({
  title,
  value,
  detail,
}: {
  title: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/10 p-5">
      <p className="text-xs uppercase tracking-wider text-white/30">
        {title}
      </p>

      <p className="mt-3 text-2xl font-semibold text-cyan-300">
        {value}
      </p>

      <p className="mt-2 text-xs text-white/35">
        {detail}
      </p>
    </div>
  );
}

function ImpactCard({
  number,
  title,
  value,
  detail,
}: {
  number: string;
  title: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="border-b border-white/10 p-6 last:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0">
      <div className="text-xs text-cyan-300/60">
        {number}
      </div>

      <p className="mt-4 text-xs uppercase tracking-[0.15em] text-white/30">
        {title}
      </p>

      <p className="mt-3 text-2xl font-semibold">
        {value}
      </p>

      <p className="mt-2 text-xs leading-5 text-white/35">
        {detail}
      </p>
    </div>
  );
}

function ImpactMetric({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/10 p-5">
      <p className="text-xs uppercase tracking-wider text-white/30">
        {label}
      </p>

      <p className="mt-3 text-lg font-semibold text-white/80">
        {value}
      </p>
    </div>
  );
}