"use client";

import { useState } from "react";
import { scenarios } from "../data/scenarios";
import { generateDecision } from "../utils/decision-engine";

type Scenario = (typeof scenarios)[keyof typeof scenarios];

const scenario: Scenario = scenarios[30];

const decision = generateDecision({
  disruptionDays: 30,
  inventoryDays: scenario.inventory,
  supplyGapDays: scenario.supplyGap,
  riskScore: scenario.risk,
});

type ActionStatus = "Pending" | "In Progress" | "Completed";

type Action = {
  id: number;
  title: string;
  description: string;
  owner: string;
  deadline: string;
  priority: "Critical" | "High" | "Medium";
  status: ActionStatus;
};

const initialActions: Action[] = [
  {
    id: 1,
    title: "Contact alternative crude suppliers",
    description:
      "Secure additional crude volume from Suppliers B and C to replace disrupted primary supply.",
    owner: "Procurement",
    deadline: "Within 24 hours",
    priority: "Critical",
    status: "In Progress",
  },
  {
    id: 2,
    title: "Reserve alternative shipping capacity",
    description:
      "Secure vessel capacity for the recommended alternative shipping corridors.",
    owner: "Logistics",
    deadline: "Within 24 hours",
    priority: "Critical",
    status: "Pending",
  },
  {
    id: 3,
    title: "Review affected shipments",
    description:
      "Evaluate all shipments dependent on the disrupted Hormuz corridor.",
    owner: "Operations",
    deadline: "Within 24 hours",
    priority: "High",
    status: "Completed",
  },
  {
    id: 4,
    title: "Shift crude procurement",
    description:
      `Move ${decision.supplierShift}% of procurement toward alternative suppliers.`,
    owner: "Procurement",
    deadline: "Within 7 days",
    priority: "High",
    status: "Pending",
  },
  {
    id: 5,
    title: "Reroute affected shipments",
    description:
      `Reroute ${decision.shipmentsToReroute} affected shipments through alternative shipping corridors.`,
    owner: "Logistics",
    deadline: "Within 7 days",
    priority: "High",
    status: "Pending",
  },
  {
    id: 6,
    title: "Increase strategic inventory target",
    description:
      "Raise the refinery safety reserve to provide additional protection against prolonged disruption.",
    owner: "Supply Planning",
    deadline: "Within 7 days",
    priority: "Medium",
    status: "Pending",
  },
  {
    id: 7,
    title: "Establish diversified supplier contracts",
    description:
      "Create long-term procurement agreements across multiple supply corridors.",
    owner: "Procurement",
    deadline: "Within 30 days",
    priority: "Medium",
    status: "Pending",
  },
  {
    id: 8,
    title: "Develop permanent alternate corridors",
    description:
      "Create resilient routing options for future prolonged disruptions.",
    owner: "Strategy",
    deadline: "Within 30 days",
    priority: "Medium",
    status: "Pending",
  },
];

export default function ActionCenter() {
  const [actions, setActions] = useState<Action[]>(initialActions);

  const updateStatus = (id: number, status: ActionStatus) => {
    setActions((current) =>
      current.map((action) =>
        action.id === id ? { ...action, status } : action
      )
    );
  };

  const completed = actions.filter(
    (action) => action.status === "Completed"
  ).length;

  const inProgress = actions.filter(
    (action) => action.status === "In Progress"
  ).length;

  const pending = actions.filter(
    (action) => action.status === "Pending"
  ).length;

  const progress = Math.round((completed / actions.length) * 100);

  return (
    <div className="min-h-screen">
      <div className="border-b border-white/10 px-5 py-6 sm:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-400">
              Action Center
            </p>

            <h1 className="mt-2 text-3xl font-semibold tracking-tight">
              Response & Execution
            </h1>

            <p className="mt-2 max-w-3xl text-sm leading-6 text-white/40">
              Convert supply-risk intelligence into prioritized actions for
              procurement, logistics, operations, and long-term resilience.
            </p>
          </div>

          <div className="rounded-full border border-red-400/20 bg-red-400/10 px-4 py-2 text-xs text-red-300">
            RESPONSE PLAN ACTIVE
          </div>
        </div>
      </div>

      <div className="space-y-6 p-5 sm:p-8">
        <section className="rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.04] p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-cyan-300/70">
                AI Decision Engine
              </p>

              <h2 className="mt-2 text-xl font-semibold">
                Recommended response
              </h2>

              <p className="mt-3 max-w-3xl text-sm leading-7 text-white/45">
                {decision.recommendation}
              </p>
            </div>

            <div className="rounded-2xl border border-cyan-400/20 bg-black/10 px-6 py-4 text-center">
              <div className="text-xs uppercase tracking-wider text-white/30">
                Risk Score
              </div>

              <div className="mt-1 text-3xl font-semibold text-cyan-300">
                {scenario.risk}
              </div>

              <div className="mt-1 text-xs text-cyan-300">
                {decision.urgency}
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <DecisionCard
              title="Supplier Shift"
              value={`${decision.supplierShift}%`}
              detail="Procurement moved to alternatives"
            />

            <DecisionCard
              title="Shipment Reroute"
              value={`${decision.shipmentsToReroute} shipments`}
              detail="Cargo requiring route changes"
            />

            <DecisionCard
              title="Financial Exposure"
              value={`$${scenario.exposure}M`}
              detail="Estimated 30-day impact"
            />
          </div>
        </section>

        <div className="grid gap-4 md:grid-cols-4">
          <SummaryCard
            label="Total Actions"
            value={String(actions.length)}
            detail="Response plan"
          />

          <SummaryCard
            label="Critical"
            value="2"
            detail="Require immediate attention"
          />

          <SummaryCard
            label="In Progress"
            value={String(inProgress)}
            detail="Currently being executed"
          />

          <SummaryCard
            label="Completed"
            value={String(completed)}
            detail={`${pending} actions remaining`}
          />
        </div>

        <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-white/30">
                Response Progress
              </p>

              <h2 className="mt-2 text-xl font-medium">
                Continuity plan execution
              </h2>
            </div>

            <div className="text-right">
              <p className="text-2xl font-semibold">
                {progress}%
              </p>

              <p className="text-xs text-white/35">
                completed
              </p>
            </div>
          </div>

          <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/5">
            <div
              className="h-full rounded-full bg-cyan-400 transition-all duration-500"
              style={{
                width: `${Math.max(progress, 3)}%`,
              }}
            />
          </div>
        </section>

        <ActionSection
          title="Immediate Response"
          subtitle="Actions required within the next 24 hours"
          actions={actions.filter((action) =>
            action.deadline.includes("24 hours")
          )}
          onStatusChange={updateStatus}
        />

        <ActionSection
          title="Short-Term Response"
          subtitle="Actions required within the next 7 days"
          actions={actions.filter((action) =>
            action.deadline.includes("7 days")
          )}
          onStatusChange={updateStatus}
        />

        <ActionSection
          title="Long-Term Resilience"
          subtitle="Actions required within the next 30 days"
          actions={actions.filter((action) =>
            action.deadline.includes("30 days")
          )}
          onStatusChange={updateStatus}
        />

        <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-white/30">
                Executive Summary
              </p>

              <h2 className="mt-2 text-xl font-medium">
                Current response position
              </h2>

              <p className="mt-3 max-w-3xl text-sm leading-7 text-white/45">
                The current 30-day disruption scenario creates a high-risk
                crude supply position. Immediate procurement diversification,
                shipment rerouting, and inventory protection should be
                prioritized before the refinery reaches critical supply
                exposure.
              </p>
            </div>

            <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.05] px-6 py-4 text-center">
              <div className="text-xs uppercase tracking-wider text-white/30">
                Recommended Strategy
              </div>

              <div className="mt-1 text-sm font-semibold text-cyan-300">
                {decision.strategy}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function ActionSection({
  title,
  subtitle,
  actions,
  onStatusChange,
}: {
  title: string;
  subtitle: string;
  actions: Action[];
  onStatusChange: (id: number, status: ActionStatus) => void;
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
      <div className="border-b border-white/10 p-6">
        <p className="text-xs uppercase tracking-[0.15em] text-white/30">
          Response Phase
        </p>

        <h2 className="mt-2 text-xl font-medium">
          {title}
        </h2>

        <p className="mt-2 text-sm text-white/40">
          {subtitle}
        </p>
      </div>

      <div className="divide-y divide-white/5">
        {actions.map((action) => (
          <ActionRow
            key={action.id}
            action={action}
            onStatusChange={onStatusChange}
          />
        ))}
      </div>
    </section>
  );
}

function ActionRow({
  action,
  onStatusChange,
}: {
  action: Action;
  onStatusChange: (id: number, status: ActionStatus) => void;
}) {
  return (
    <div className="p-5 sm:p-6">
      <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex gap-4">
          <div
            className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-semibold ${
              action.status === "Completed"
                ? "bg-emerald-400/10 text-emerald-300"
                : action.priority === "Critical"
                ? "bg-red-400/10 text-red-300"
                : action.priority === "High"
                ? "bg-orange-400/10 text-orange-300"
                : "bg-amber-400/10 text-amber-300"
            }`}
          >
            {action.status === "Completed" ? "✓" : action.id}
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-medium">
                {action.title}
              </h3>

              <PriorityBadge priority={action.priority} />
            </div>

            <p className="mt-2 max-w-3xl text-sm leading-6 text-white/40">
              {action.description}
            </p>

            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/30">
              <span>
                Owner:{" "}
                <span className="text-white/55">
                  {action.owner}
                </span>
              </span>

              <span>
                Deadline:{" "}
                <span className="text-white/55">
                  {action.deadline}
                </span>
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 xl:justify-end">
          <StatusBadge status={action.status} />

          {action.status !== "Completed" && (
            <button
              onClick={() =>
                onStatusChange(
                  action.id,
                  action.status === "Pending"
                    ? "In Progress"
                    : "Completed"
                )
              }
              className="rounded-xl border border-white/10 px-4 py-2.5 text-xs font-medium text-white/60 transition hover:border-cyan-400/30 hover:bg-cyan-400/10 hover:text-cyan-300"
            >
              {action.status === "Pending"
                ? "Start Action"
                : "Mark Complete"}
            </button>
          )}
        </div>
      </div>
    </div>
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

function PriorityBadge({
  priority,
}: {
  priority: "Critical" | "High" | "Medium";
}) {
  const styles =
    priority === "Critical"
      ? "bg-red-400/10 text-red-300"
      : priority === "High"
      ? "bg-orange-400/10 text-orange-300"
      : "bg-amber-400/10 text-amber-300";

  return (
    <span
      className={`rounded-full px-3 py-1 text-[10px] uppercase tracking-wider ${styles}`}
    >
      {priority}
    </span>
  );
}

function StatusBadge({
  status,
}: {
  status: ActionStatus;
}) {
  const styles =
    status === "Completed"
      ? "bg-emerald-400/10 text-emerald-300"
      : status === "In Progress"
      ? "bg-cyan-400/10 text-cyan-300"
      : "bg-white/5 text-white/45";

  return (
    <span className={`rounded-full px-3 py-1.5 text-xs ${styles}`}>
      {status}
    </span>
  );
}