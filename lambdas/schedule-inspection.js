exports.handler = async (event) => {
  const recall = event.originalRecall || event.recall || event;
  const vehicles = event.vehicles || {};

  const recallId = recall.recallId || vehicles.recallId || "N/A";
  const campaignCode = recall.campaignCode || vehicles.campaignCode || "N/A";
  const safetyRiskLevel = recall.safetyRiskLevel || vehicles.safetyRiskLevel || "MEDIUM";
  const vin = event.vin || (vehicles.sampleVins && vehicles.sampleVins[0]) || "VINUNKNOWN";

  console.log(`Scheduling dealership inspection for recall ${recallId}, VIN: ${vin}`);

  // Appointment window: sooner for higher risk
  const windowDays = { CRITICAL: 3, HIGH: 7, MEDIUM: 14, LOW: 30 };
  const appointmentWindowDays = windowDays[safetyRiskLevel] || 14;

  const appointmentDate = new Date(Date.now() + appointmentWindowDays * 24 * 60 * 60 * 1000);
  const appointmentDateStr = appointmentDate.toISOString().split("T")[0];

  const dealerRef = `DLR-${campaignCode.replace(/[^A-Z0-9]/gi, "").toUpperCase().slice(0, 6)}-001`;
  const appointmentRef = `APT-${recallId}-${Date.now()}`.toUpperCase();
  const estimatedServiceMinutes = safetyRiskLevel === "CRITICAL" ? 120 : 60;

  await new Promise((resolve) => {
    setTimeout(() => {
      console.log(
        `Inspection scheduled: appointmentRef=${appointmentRef}, vin=${vin}, ` +
          `dealer=${dealerRef}, date=${appointmentDateStr}, ` +
          `estimatedService=${estimatedServiceMinutes}min, windowDays=${appointmentWindowDays}`
      );
      resolve();
    }, 2000);
  });

  return {
    status: "INSPECTION_SCHEDULED",
    appointmentRef,
    recallId,
    vin,
    dealerRef,
    appointmentDate: appointmentDateStr,
    estimatedServiceMinutes,
    appointmentWindowDays,
    scheduledAt: new Date().toISOString()
  };
};
