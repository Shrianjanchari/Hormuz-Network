export const scenarios = {
  7: {
    inventory: 11,
    supplyGap: 0,
    exposure: 3.2,
    risk: 46,
    atRisk: 200,
    networkStatus: "Manageable",
    recommendation:
      "Maintain current inventory while securing a small amount of alternative supply as a precaution.",
    supplierShift: "10%",
    reroute: "1 shipment",
    confidence: 95,
  },

  14: {
    inventory: 4,
    supplyGap: 0,
    exposure: 6.8,
    risk: 61,
    atRisk: 200,
    networkStatus: "Elevated",
    recommendation:
      "Begin shifting procurement toward alternative suppliers and reserve additional shipping capacity.",
    supplierShift: "20%",
    reroute: "2 shipments",
    confidence: 92,
  },

  30: {
    inventory: 0,
    supplyGap: 12,
    exposure: 14.8,
    risk: 82,
    atRisk: 200,
    networkStatus: "High Risk",
    recommendation:
      "Diversify 35% of crude procurement across Suppliers B and C and reroute three affected shipments.",
    supplierShift: "35%",
    reroute: "3 shipments",
    confidence: 92,
  },

  60: {
    inventory: 0,
    supplyGap: 42,
    exposure: 31.6,
    risk: 96,
    atRisk: 200,
    networkStatus: "Critical",
    recommendation:
      "Activate a full continuity strategy with diversified suppliers, alternate corridors, and strategic inventory expansion.",
    supplierShift: "55%",
    reroute: "6 shipments",
    confidence: 89,
  },
} as const;

export type ScenarioDays = keyof typeof scenarios;