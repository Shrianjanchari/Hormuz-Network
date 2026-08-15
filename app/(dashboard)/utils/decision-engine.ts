export type DecisionInput = {
  disruptionDays: number;
  inventoryDays: number;
  supplyGapDays: number;
  riskScore: number;
};

export type DecisionOutput = {
  riskLevel: "LOW" | "MODERATE" | "HIGH" | "CRITICAL";
  supplierShift: number;
  shipmentsToReroute: number;
  urgency: "MONITOR" | "PREPARE" | "ACT NOW" | "EMERGENCY";
  strategy: string;
  recommendation: string;
};

export function generateDecision(
  input: DecisionInput
): DecisionOutput {
  const {
    disruptionDays,
    inventoryDays,
    supplyGapDays,
    riskScore,
  } = input;

  let riskLevel: DecisionOutput["riskLevel"];
  let supplierShift: number;
  let shipmentsToReroute: number;
  let urgency: DecisionOutput["urgency"];
  let strategy: string;

  if (riskScore >= 85 || supplyGapDays >= 30) {
    riskLevel = "CRITICAL";
    supplierShift = 55;
    shipmentsToReroute = 6;
    urgency = "EMERGENCY";
    strategy = "Full Continuity";
  } else if (riskScore >= 70 || supplyGapDays >= 7) {
    riskLevel = "HIGH";
    supplierShift = 35;
    shipmentsToReroute = 3;
    urgency = "ACT NOW";
    strategy = "Diversify + Reroute";
  } else if (riskScore >= 55 || inventoryDays <= 5) {
    riskLevel = "MODERATE";
    supplierShift = 20;
    shipmentsToReroute = 2;
    urgency = "PREPARE";
    strategy = "Prepare + Diversify";
  } else {
    riskLevel = "LOW";
    supplierShift = 10;
    shipmentsToReroute = 1;
    urgency = "MONITOR";
    strategy = "Monitor + Prepare";
  }

  let recommendation = "";

  if (riskLevel === "CRITICAL") {
    recommendation =
      `Activate a full continuity strategy for the ${disruptionDays}-day disruption. ` +
      `Shift approximately ${supplierShift}% of crude procurement to alternative suppliers, ` +
      `reroute ${shipmentsToReroute} affected shipments, and expand strategic inventory protection immediately.`;
  } else if (riskLevel === "HIGH") {
    recommendation =
      `Diversify approximately ${supplierShift}% of crude procurement across alternative suppliers ` +
      `and reroute ${shipmentsToReroute} affected shipments to reduce the projected ` +
      `${supplyGapDays}-day supply gap.`;
  } else if (riskLevel === "MODERATE") {
    recommendation =
      `Prepare alternative supply capacity by shifting approximately ${supplierShift}% ` +
      `of procurement and reserving ${shipmentsToReroute} alternate shipment routes while monitoring inventory.`;
  } else {
    recommendation =
      `Maintain current operations while preparing approximately ${supplierShift}% ` +
      `alternative procurement capacity as a precaution against a longer disruption.`;
  }

  return {
    riskLevel,
    supplierShift,
    shipmentsToReroute,
    urgency,
    strategy,
    recommendation,
  };
}