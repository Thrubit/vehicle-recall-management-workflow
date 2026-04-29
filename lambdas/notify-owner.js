exports.handler = async (event) => {
  const recall = event.originalRecall || event.recall || event;
  const vehicles = event.vehicles || {};
  const recallId = recall.recallId || vehicles.recallId || "N/A";
  const affectedCount = vehicles.affectedCount || 1;
  const safetyRiskLevel = recall.safetyRiskLevel || vehicles.safetyRiskLevel || "MEDIUM";

  console.log(
    `Sending owner notifications for recall ${recallId}: ` +
      `${affectedCount} vehicle owners to notify, riskLevel=${safetyRiskLevel}`
  );

  // Notification channels differ by risk level
  const channelMap = {
    LOW:      ["EMAIL"],
    MEDIUM:   ["EMAIL", "POSTAL_MAIL"],
    HIGH:     ["EMAIL", "POSTAL_MAIL", "SMS"],
    CRITICAL: ["EMAIL", "POSTAL_MAIL", "SMS", "ROBOCALL"]
  };

  const channels = channelMap[safetyRiskLevel] || channelMap["MEDIUM"];

  // Mock batch notification tracking
  const notificationBatchId = `NTF-${recallId}-${Date.now()}`;
  const estimatedDeliveryDays = safetyRiskLevel === "CRITICAL" ? 1 : safetyRiskLevel === "HIGH" ? 2 : 5;

  await new Promise((resolve) => {
    setTimeout(() => {
      console.log(
        `Owner notification dispatched: batchId=${notificationBatchId}, ` +
          `channels=${channels.join(", ")}, estimatedDelivery=${estimatedDeliveryDays}d, ` +
          `recipientCount=${affectedCount}`
      );
      resolve();
    }, 2000);
  });

  return {
    notificationBatchId,
    recallId,
    recipientCount: affectedCount,
    channels,
    estimatedDeliveryDays,
    status: "NOTIFICATIONS_QUEUED",
    dispatchedAt: new Date().toISOString()
  };
};
