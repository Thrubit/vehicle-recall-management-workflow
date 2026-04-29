exports.handler = async (event) => {
  const recall = event.originalRecall || event.recall || event;
  const vehicles = event.vehicles || {};

  const recallId = recall.recallId || vehicles.recallId || "N/A";
  const campaignCode = recall.campaignCode || vehicles.campaignCode || "N/A";
  const affectedCount = vehicles.affectedCount || 1;
  const safetyRiskLevel = recall.safetyRiskLevel || vehicles.safetyRiskLevel || "MEDIUM";

  console.log(
    `Ordering replacement parts for recall ${recallId}: ` +
      `campaign=${campaignCode}, qty=${affectedCount}, riskLevel=${safetyRiskLevel}`
  );

  // Mock parts catalogue lookup
  const partsMap = {
    LOW:      [{ partNumber: "PT-LOW-001",  partName: "Sensor Calibration Module",  unitCost: 45.00 }],
    MEDIUM:   [{ partNumber: "PT-MED-002",  partName: "Airbag Inflator Assembly",   unitCost: 180.00 },
               { partNumber: "PT-MED-003",  partName: "Wiring Harness Clip Set",    unitCost: 12.50 }],
    HIGH:     [{ partNumber: "PT-HGH-004",  partName: "Brake Master Cylinder",      unitCost: 320.00 },
               { partNumber: "PT-HGH-005",  partName: "ABS Control Module",         unitCost: 275.00 }],
    CRITICAL: [{ partNumber: "PT-CRT-006",  partName: "Fuel Pump Assembly",         unitCost: 540.00 },
               { partNumber: "PT-CRT-007",  partName: "Engine Control Unit (ECU)",  unitCost: 860.00 }]
  };

  const parts = partsMap[safetyRiskLevel] || partsMap["MEDIUM"];
  const totalPartsUnitCost = parts.reduce((sum, p) => sum + p.unitCost, 0);
  const totalOrderCost = parseFloat((totalPartsUnitCost * affectedCount).toFixed(2));

  const leadTimeDays = { CRITICAL: 2, HIGH: 5, MEDIUM: 10, LOW: 21 };
  const partsOrderRef = `PO-${campaignCode.replace(/[^A-Z0-9]/gi, "").toUpperCase().slice(0, 6)}-${Date.now()}`;

  await new Promise((resolve) => {
    setTimeout(() => {
      console.log(
        `Parts order placed: ref=${partsOrderRef}, parts=${parts.map((p) => p.partNumber).join(", ")}, ` +
          `qty=${affectedCount}, totalCost=$${totalOrderCost}, leadTime=${leadTimeDays[safetyRiskLevel]}d`
      );
      resolve();
    }, 2000);
  });

  return {
    status: "PARTS_ORDERED",
    partsOrderRef,
    recallId,
    campaignCode,
    parts,
    quantityOrdered: affectedCount,
    totalOrderCost,
    currency: "USD",
    estimatedLeadTimeDays: leadTimeDays[safetyRiskLevel] || 10,
    orderedAt: new Date().toISOString()
  };
};
