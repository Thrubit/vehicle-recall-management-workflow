exports.handler = async (event) => {
  const recall = event.originalRecall || event.recall || event;

  console.log(
    `Identifying affected vehicles for recall ${recall.recallId}, ` +
      `models=${JSON.stringify(recall.affectedModelCodes)}, years=${JSON.stringify(recall.affectedModelYears)}`
  );

  // Mock VIN registry lookup — derive count from model codes and years
  const modelCount = (recall.affectedModelCodes || []).length;
  const yearCount = (recall.affectedModelYears || []).length;
  const affectedCount = modelCount * yearCount * 1247; // mock vehicles per model-year

  const sampleVins = (recall.affectedModelCodes || ["UNKNOWN"]).flatMap((model) =>
    (recall.affectedModelYears || [2024]).map(
      (year) => `${year}${model.replace(/[^A-Z0-9]/gi, "").toUpperCase().slice(0, 4)}0000001`
    )
  );

  const hasAffectedVehicles = affectedCount > 0;

  await new Promise((resolve) => {
    setTimeout(() => {
      console.log(
        `Affected vehicle identification complete for recall ${recall.recallId}: ` +
          `${affectedCount} vehicles across ${modelCount} model(s) and ${yearCount} model year(s). ` +
          `Sample VINs: ${sampleVins.slice(0, 3).join(", ")}`
      );
      resolve();
    }, 2000);
  });

  return {
    recallId: recall.recallId,
    campaignCode: recall.campaignCode,
    hasAffectedVehicles,
    affectedCount,
    affectedModelCodes: recall.affectedModelCodes,
    affectedModelYears: recall.affectedModelYears,
    sampleVins: sampleVins.slice(0, 5),
    safetyRiskLevel: recall.safetyRiskLevel
  };
};
