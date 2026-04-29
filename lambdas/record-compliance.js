exports.handler = async (event) => {
  const recall = event.originalRecall || event.recall || event;
  const vehicles = event.vehicles || {};
  const inspection = (event.inspection && event.inspection.Payload) || {};
  const parts = (event.parts && event.parts.Payload) || {};

  const recallId = recall.recallId || vehicles.recallId || "N/A";
  const campaignCode = recall.campaignCode || vehicles.campaignCode || "N/A";
  const issuingAuthority = recall.issuingAuthority || "NHTSA";
  const safetyRiskLevel = recall.safetyRiskLevel || vehicles.safetyRiskLevel || "MEDIUM";

  console.log(`Recording compliance for recall ${recallId} with ${issuingAuthority}`);

  const complianceRef = `CMP-${recallId}-${Date.now()}`.toUpperCase();

  // Regulatory filing deadline based on risk level
  const deadlineDays = { CRITICAL: 5, HIGH: 10, MEDIUM: 30, LOW: 90 };
  const filingDeadline = new Date(
    Date.now() + (deadlineDays[safetyRiskLevel] || 30) * 24 * 60 * 60 * 1000
  );

  await new Promise((resolve) => {
    setTimeout(() => {
      console.log(
        `Compliance record filed: ref=${complianceRef}, authority=${issuingAuthority}, ` +
          `campaign=${campaignCode}, riskLevel=${safetyRiskLevel}, ` +
          `filingDeadline=${filingDeadline.toISOString().split("T")[0]}, ` +
          `inspectionRef=${inspection.appointmentRef || "N/A"}, ` +
          `partsOrderRef=${parts.partsOrderRef || "N/A"}`
      );
      resolve();
    }, 2000);
  });

  return {
    status: "COMPLIANCE_RECORDED",
    complianceRef,
    recallId,
    campaignCode,
    issuingAuthority,
    safetyRiskLevel,
    inspectionRef: inspection.appointmentRef || null,
    partsOrderRef: parts.partsOrderRef || null,
    filingDeadline: filingDeadline.toISOString().split("T")[0],
    recordedAt: new Date().toISOString()
  };
};
