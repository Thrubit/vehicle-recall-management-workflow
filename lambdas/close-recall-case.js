exports.handler = async (event) => {
  const recall = event.originalRecall || event.recall || event;
  const vehicles = event.vehicles || {};
  const compliance = (event.compliance && event.compliance.Payload) || {};

  const recallId = recall.recallId || vehicles.recallId || "N/A";
  const campaignCode = recall.campaignCode || vehicles.campaignCode || "N/A";
  const closeReason = event.closeReason || "RECALL_REMEDIATED";
  const escalated = event.escalated || false;

  console.log(`Closing recall case ${recallId}: reason=${closeReason}, escalated=${escalated}`);

  const caseRef = `RCL-CLOSED-${recallId}-${Date.now()}`.toUpperCase();
  const remediationRate = escalated ? 94.5 : 98.2; // percent of vehicles remediated

  await new Promise((resolve) => {
    setTimeout(() => {
      console.log(
        `Recall case closed: caseRef=${caseRef}, campaign=${campaignCode}, ` +
          `reason=${closeReason}, remediationRate=${remediationRate}%, ` +
          `complianceRef=${compliance.complianceRef || "N/A"}, escalated=${escalated}`
      );
      resolve();
    }, 2000);
  });

  return {
    status: "RECALL_CLOSED",
    caseRef,
    recallId,
    campaignCode,
    closeReason,
    remediationRate,
    escalated,
    complianceRef: compliance.complianceRef || null,
    closedAt: new Date().toISOString()
  };
};
