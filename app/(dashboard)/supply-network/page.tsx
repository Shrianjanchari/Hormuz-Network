"use client";

import { useState } from "react";

const network = [
  {
    supplier: "Supplier A",
    port: "Port Alpha",
    route: "Hormuz Corridor",
    volume: "200K bbl/day",
    transit: "4 days",
    status: "Disrupted",
    risk: "Critical",
    cost: "+2%",
  },
  {
    supplier: "Supplier B",
    port: "Port Beta",
    route: "Alternative Route 1",
    volume: "150K bbl/day",
    transit: "12 days",
    status: "Available",
    risk: "Low",
    cost: "+8%",
  },
  {
    supplier: "Supplier C",
    port: "Port Gamma",
    route: "Alternative Route 2",
    volume: "100K bbl/day",
    transit: "16 days",
    status: "Available",
    risk: "Low",
    cost: "+11%",
  },
  {
    supplier: "Supplier D",
    port: "Port Delta",
    route: "Alternative Route 3",
    volume: "125K bbl/day",
    transit: "20 days",
    status: "Delayed",
    risk: "Medium",
    cost: "+6%",
  },
];

export default function SupplyNetwork() {
  const [selectedSupplier, setSelectedSupplier] = useState("Supplier B");

  const selected =
    network.find((item) => item.supplier === selectedSupplier) ??
    network[1];

  return (
    <div className="min-h-screen">
      <div className="border-b border-white/10 px-5 py-6 sm:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-400">
              Supply Network
            </p>

            <h1 className="mt-2 text-3xl font-semibold tracking-tight">
              Crude Supply Network
            </h1>

            <p className="mt-2 max-w-3xl text-sm leading-6 text-white/40">
              Monitor suppliers, ports, shipping corridors, and refinery
              exposure under the current disruption scenario.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Legend color="bg-emerald-400" label="Available" />
            <Legend color="bg-amber-400" label="Delayed" />
            <Legend color="bg-red-400" label="Disrupted" />
          </div>
        </div>
      </div>

      <div className="space-y-6 p-5 sm:p-8">
        {/* Overview metrics */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            label="Active Suppliers"
            value="4"
            detail="2 alternatives available"
          />

          <MetricCard
            label="Active Corridors"
            value="3"
            detail="1 primary corridor disrupted"
          />

          <MetricCard
            label="Supply at Risk"
            value="200K"
            detail="barrels per day"
          />

          <MetricCard
            label="Refinery Demand"
            value="500K"
            detail="barrels per day"
          />
        </div>

        {/* Supplier selector */}
        <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-white/30">
                Supplier Selector
              </p>

              <h2 className="mt-2 text-xl font-medium">
                Explore alternative supply
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {network.map((item) => (
                <button
                  key={item.supplier}
                  onClick={() => setSelectedSupplier(item.supplier)}
                  className={`rounded-xl border px-4 py-2 text-sm transition ${
                    selectedSupplier === item.supplier
                      ? "border-cyan-400/30 bg-cyan-400/10 text-cyan-300"
                      : "border-white/10 bg-black/10 text-white/45 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.supplier}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            <DetailCard
              label="Supplier"
              value={selected.supplier}
            />

            <DetailCard
              label="Port"
              value={selected.port}
            />

            <DetailCard
              label="Route"
              value={selected.route}
            />

            <DetailCard
              label="Transit"
              value={selected.transit}
            />

            <DetailCard
              label="Capacity"
              value={selected.volume}
            />
          </div>
        </section>

        {/* Network flow */}
        <section className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
          <div className="border-b border-white/10 p-6">
            <p className="text-xs uppercase tracking-[0.15em] text-white/30">
              Network View
            </p>

            <h2 className="mt-2 text-xl font-medium">
              Supplier-to-refinery flow
            </h2>
          </div>

          <div className="overflow-x-auto p-6">
            <div className="min-w-[1050px]">
              <div className="grid grid-cols-[170px_170px_1fr_210px] gap-5 text-[10px] uppercase tracking-[0.18em] text-white/25">
                <div>Supplier</div>
                <div>Port</div>
                <div>Shipping Corridor</div>
                <div>Destination</div>
              </div>

              <div className="mt-5 space-y-4">
                {network.map((item) => (
                  <NetworkFlow
                    key={item.supplier}
                    item={item}
                    selected={item.supplier === selectedSupplier}
                    onSelect={() =>
                      setSelectedSupplier(item.supplier)
                    }
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Selected route */}
        <section className="rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.04] p-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-cyan-300/70">
                Selected Network Option
              </p>

              <h2 className="mt-2 text-2xl font-semibold">
                {selected.supplier} → {selected.route}
              </h2>

              <p className="mt-3 max-w-3xl text-sm leading-7 text-white/45">
                This route can provide {selected.volume} with an estimated
                transit time of {selected.transit}. Current route status is{" "}
                <span className="text-white/70">{selected.status}</span>{" "}
                with an estimated cost impact of{" "}
                <span className="text-white/70">{selected.cost}</span>.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <MiniMetric label="Risk" value={selected.risk} />
              <MiniMetric label="Transit" value={selected.transit} />
              <MiniMetric label="Cost" value={selected.cost} />
            </div>
          </div>
        </section>

        {/* Dependency */}
        <div className="grid gap-6 xl:grid-cols-2">
          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-xs uppercase tracking-[0.15em] text-white/30">
              Primary Dependency
            </p>

            <h2 className="mt-2 text-xl font-medium">
              Hormuz exposure
            </h2>

            <div className="mt-8 flex items-center gap-8">
              <div className="relative flex h-40 w-40 shrink-0 items-center justify-center rounded-full border-[14px] border-red-400/20">
                <div className="absolute inset-[-14px] rounded-full border-[14px] border-red-400 border-r-transparent border-b-transparent rotate-[-35deg]" />

                <div className="text-center">
                  <div className="text-3xl font-semibold">
                    40%
                  </div>

                  <div className="mt-1 text-[10px] uppercase tracking-wider text-white/30">
                    Exposed
                  </div>
                </div>
              </div>

              <div>
                <p className="text-3xl font-semibold">
                  200K
                </p>

                <p className="mt-1 text-sm text-white/40">
                  bbl/day exposed to the disrupted corridor
                </p>

                <div className="mt-4 rounded-xl border border-red-400/20 bg-red-400/[0.05] p-3">
                  <p className="text-xs text-red-300">
                    Immediate diversification recommended
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-xs uppercase tracking-[0.15em] text-white/30">
              Recommended Network Shift
            </p>

            <h2 className="mt-2 text-xl font-medium">
              Reduce dependency before inventory is exhausted
            </h2>

            <div className="mt-6 space-y-4">
              <Recommendation
                title="Supplier B"
                value="150K bbl/day"
                detail="Preferred immediate replacement"
              />

              <Recommendation
                title="Supplier C"
                value="100K bbl/day"
                detail="Secondary diversification"
              />

              <Recommendation
                title="Strategic Reserve"
                value="+5 days"
                detail="Target inventory buffer"
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function Legend({
  color,
  label,
}: {
  color: string;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2 text-xs text-white/40">
      <span className={`h-2 w-2 rounded-full ${color}`} />
      {label}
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

function DetailCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/10 p-4">
      <p className="text-[10px] uppercase tracking-wider text-white/30">
        {label}
      </p>

      <p className="mt-2 text-sm font-medium text-white/75">
        {value}
      </p>
    </div>
  );
}

function NetworkFlow({
  item,
  selected,
  onSelect,
}: {
  item: (typeof network)[number];
  selected: boolean;
  onSelect: () => void;
}) {
  const statusColor =
    item.status === "Disrupted"
      ? "bg-red-400"
      : item.status === "Delayed"
      ? "bg-amber-400"
      : "bg-emerald-400";

  const lineColor =
    item.status === "Disrupted"
      ? "bg-red-400/50"
      : item.status === "Delayed"
      ? "bg-amber-400/50"
      : "bg-emerald-400/50";

  return (
    <button
      onClick={onSelect}
      className={`grid w-full grid-cols-[170px_170px_1fr_210px] items-center gap-5 rounded-2xl border p-4 text-left transition ${
        selected
          ? "border-cyan-400/30 bg-cyan-400/[0.05]"
          : "border-white/10 bg-black/10 hover:bg-white/[0.02]"
      }`}
    >
      <Node
        title={item.supplier}
        subtitle={item.volume}
      />

      <Node
        title={item.port}
        subtitle="Export terminal"
      />

      <div className="flex items-center gap-3">
        <span className={`h-px flex-1 ${lineColor}`} />

        <div className="flex min-w-[250px] items-center justify-center gap-3 rounded-xl border border-white/10 bg-black/10 px-4 py-3">
          <span className={`h-2.5 w-2.5 rounded-full ${statusColor}`} />

          <div>
            <div className="text-sm font-medium">
              {item.route}
            </div>

            <div className="mt-1 text-xs text-white/35">
              {item.transit} · {item.status}
            </div>
          </div>
        </div>

        <span className={`h-px flex-1 ${lineColor}`} />
      </div>

      <Node
        title="GulfStar Refining"
        subtitle="500K bbl/day demand"
        highlight
      />
    </button>
  );
}

function Node({
  title,
  subtitle,
  highlight = false,
}: {
  title: string;
  subtitle: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-4 ${
        highlight
          ? "border-cyan-400/25 bg-cyan-400/[0.05]"
          : "border-white/10 bg-black/10"
      }`}
    >
      <div className="text-sm font-medium">
        {title}
      </div>

      <div className="mt-1 text-xs text-white/35">
        {subtitle}
      </div>
    </div>
  );
}

function MiniMetric({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/10 px-4 py-3 text-center">
      <div className="text-[10px] uppercase tracking-wider text-white/30">
        {label}
      </div>

      <div className="mt-1 text-sm font-semibold text-cyan-300">
        {value}
      </div>
    </div>
  );
}

function Recommendation({
  title,
  value,
  detail,
}: {
  title: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="flex items-center justify-between border-b border-white/5 pb-4 last:border-0 last:pb-0">
      <div>
        <p className="text-sm font-medium">{title}</p>
        <p className="mt-1 text-xs text-white/35">{detail}</p>
      </div>

      <p className="text-sm font-medium text-cyan-300">
        {value}
      </p>
    </div>
  );
}