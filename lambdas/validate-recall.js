exports.handler = async (event) => {
  const recall = event.recall || event;

  console.log("Validating recall notice:", recall.recallId);

  const requiredFields = [
    "recallId",
    "campaignCode",
    "issuingAuthority",
    "defectDescription",
    "affectedModelCodes",
    "affectedModelYears",
    "safetyRiskLevel"
  ];

  const missingFields = requiredFields.filter((f) => !recall[f]);

  const validRiskLevels = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];
  const isValidRisk = validRiskLevels.includes(recall.safetyRiskLevel);
  if (!isValidRisk && recall.safetyRiskLevel) {
    missingFields.push("safetyRiskLevel (invalid value)");
  }

  const isValid = missingFields.length === 0 && isValidRisk;

  await new Promise((resolve) => {
    setTimeout(() => {
      console.log(
        `Validation result for recall ${recall.recallId || "N/A"}: ${
          isValid ? "VALID" : "INVALID"
        }, riskLevel=${recall.safetyRiskLevel || "N/A"}` +
          (!isValid ? `, issues: ${missingFields.join(", ")}` : "")
      );
      resolve();
    }, 2000);
  });

  return {
    isValid,
    missingFields,
    message: isValid
      ? "Recall notice is valid"
      : `Missing or invalid fields: ${missingFields.join(", ")}`,
    originalRecall: recall
  };
};
