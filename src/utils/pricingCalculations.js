import { pricingRules } from '../data/pricingRules.js';

export function calculateSimplePrice(data) {
  const {
    estimatedHours,
    desiredRate,
    complexity,
    clientType,
    deadline,
    revisions
  } = data;

  const hours = parseFloat(estimatedHours) || 0;
  const rate = parseFloat(desiredRate) || 0;
  const numRevisions = parseInt(revisions) || 0;

  const basePrice = hours * rate;

  const complexityAdj = basePrice * (pricingRules.complexity[complexity] || 0);
  const rushAdj = basePrice * (pricingRules.deadline[deadline] || 0);

  let revisionAdj = 0;
  if (numRevisions > pricingRules.revisions.freeThreshold) {
    const extraRevs = numRevisions - pricingRules.revisions.freeThreshold;
    revisionAdj = basePrice * (extraRevs * pricingRules.revisions.ratePerExtra);
  }

  const clientTypeAdj = basePrice * (pricingRules.clientType[clientType] || 0);

  const finalPrice = basePrice + complexityAdj + rushAdj + revisionAdj + clientTypeAdj;
  const minimumPrice = finalPrice * 0.8;
  const premiumPrice = finalPrice * 1.5;

  return {
    basePrice,
    complexityAdjustment: complexityAdj,
    rushAdjustment: rushAdj,
    revisionAdjustment: revisionAdj,
    clientTypeAdjustment: clientTypeAdj,
    finalPrice,
    minimumPrice,
    premiumPrice,
    effectiveHourlyRate: hours > 0 ? finalPrice / hours : 0,
  };
}

export function calculateAdvancedPrice(data) {
  const {
    estimatedHours,
    desiredRate,
    complexity,
    clientType,
    deadline,
    revisions,
    meetings,
    researchHours,
    adminHours,
    toolsCost,
    outsourcingCost,
    platformFeesPercent,
    taxPercent,
    profitMarginPercent,
    usageRights,
    commercialUsage,
    whiteLabel,
    ongoingSupport,
    scopeCreepRisk,
    communicationDifficulty,
    portfolioValue
  } = data;

  const rate = parseFloat(desiredRate) || 0;

  const laborCost = (parseFloat(estimatedHours) || 0) * rate;
  const researchCost = (parseFloat(researchHours) || 0) * rate;
  const meetingCost = (parseFloat(meetings) || 0) * rate; // assuming 1 hour per meeting or 'meetings' represents hours
  const adminCost = (parseFloat(adminHours) || 0) * (rate * pricingRules.advanced.adminHourRateMultiplier);
  const tools = parseFloat(toolsCost) || 0;
  const outsource = parseFloat(outsourcingCost) || 0;

  const totalHours = (parseFloat(estimatedHours) || 0) + (parseFloat(researchHours) || 0) + (parseFloat(meetings) || 0) + (parseFloat(adminHours) || 0);

  const subtotal = laborCost + researchCost + meetingCost + adminCost + tools + outsource;

  // Base adjustments based on labor subtotal or overall subtotal
  const complexityFee = subtotal * (pricingRules.complexity[complexity] || 0);
  const rushFee = subtotal * (pricingRules.deadline[deadline] || 0);

  const numRevisions = parseInt(revisions) || 0;
  let revisionFee = 0;
  if (numRevisions > pricingRules.revisions.freeThreshold) {
    const extraRevs = numRevisions - pricingRules.revisions.freeThreshold;
    revisionFee = subtotal * (extraRevs * pricingRules.revisions.ratePerExtra);
  }

  const clientTypeFee = subtotal * (pricingRules.clientType[clientType] || 0);

  const usageRightsFee = subtotal * (pricingRules.advanced.usageRights[usageRights] || 0);
  const commercialUsageFee = commercialUsage ? subtotal * pricingRules.advanced.commercialUsage : 0;
  const whiteLabelFee = whiteLabel ? subtotal * pricingRules.advanced.whiteLabel : 0;
  const ongoingSupportFee = subtotal * (pricingRules.advanced.ongoingSupport[ongoingSupport] || 0);

  const scopeCreepBuffer = subtotal * (pricingRules.advanced.scopeCreepRisk[scopeCreepRisk] || 0);
  const communicationDifficultyBuffer = subtotal * (pricingRules.advanced.communicationDifficulty[communicationDifficulty] || 0);

  const portfolioDiscount = subtotal * (pricingRules.advanced.portfolioValue[portfolioValue] || 0);

  const adjustedSubtotal = subtotal + complexityFee + rushFee + revisionFee + clientTypeFee +
                           usageRightsFee + commercialUsageFee + whiteLabelFee + ongoingSupportFee +
                           scopeCreepBuffer + communicationDifficultyBuffer + portfolioDiscount;

  const platformFeeFactor = parseFloat(platformFeesPercent) / 100 || 0;
  const platformFeeAdjustment = adjustedSubtotal * platformFeeFactor;

  const taxFactor = parseFloat(taxPercent) / 100 || 0;
  const taxEstimate = (adjustedSubtotal + platformFeeAdjustment) * taxFactor;

  const profitMarginFactor = parseFloat(profitMarginPercent) / 100 || 0;
  const profitMarginAdjustment = adjustedSubtotal * profitMarginFactor;

  const finalQuote = adjustedSubtotal + platformFeeAdjustment + taxEstimate + profitMarginAdjustment;

  const minimumAcceptableQuote = adjustedSubtotal;
  const premiumQuote = finalQuote * 1.5;

  const deposit = calculateDeposit(finalQuote);

  const effectiveHourlyRate = totalHours > 0 ? (finalQuote - tools - outsource - taxEstimate - platformFeeAdjustment) / totalHours : 0;

  const paymentSchedule = generatePaymentSchedule(finalQuote);

  return {
    laborCost,
    researchCost,
    meetingCost,
    adminCost,
    toolsCost: tools,
    outsourcingCost: outsource,
    subtotal,
    complexityFee,
    rushFee,
    revisionFee,
    usageRightsFee,
    commercialUsageFee,
    whiteLabelFee,
    ongoingSupportFee,
    scopeCreepBuffer,
    communicationDifficultyBuffer,
    portfolioDiscount,
    adjustedSubtotal,
    platformFeeAdjustment,
    taxEstimate,
    profitMarginAdjustment,
    finalQuote,
    minimumAcceptableQuote,
    premiumQuote,
    deposit,
    totalHours,
    effectiveHourlyRate,
    paymentSchedule
  };
}

export function calculateDeposit(price) {
  if (price < 500) {
    return price * pricingRules.advanced.depositRates.under500;
  } else if (price <= 2000) {
    return price * pricingRules.advanced.depositRates.between500And2000;
  } else {
    return price * pricingRules.advanced.depositRates.over2000;
  }
}

export function calculateConfidenceScore(data, isAdvanced = false) {
  let score = 100;

  // Deductions for simple
  if (data.deadline === 'Rush') score -= 10;
  if (data.revisions > 3) score -= 15;
  if (data.complexity === 'High' && data.skillLevel === 'Beginner') score -= 20;

  if (isAdvanced) {
    if (data.scopeCreepRisk === 'High') score -= 15;
    if (data.communicationDifficulty === 'Difficult') score -= 10;
    if (data.usageRights === 'Unlimited') score -= 5;
    if (data.whiteLabel) score -= 5;

    // Bonus for clear scope
    if (data.researchHours > 0 && data.meetings > 0) score += 5;
  }

  return Math.max(0, Math.min(100, score));
}

export function detectRedFlags(data, isAdvanced = false) {
  const flags = [];

  if (data.deadline === 'Rush' && data.desiredRate < 20) {
    flags.push("Rush deadline but low hourly rate. Ensure you are compensated for the speed.");
  }

  if (data.complexity === 'High' && data.skillLevel === 'Beginner') {
    flags.push("High complexity for a beginner. Be careful of biting off more than you can chew.");
  }

  if (parseInt(data.revisions) > 3) {
    flags.push("More than 3 revisions included. This is a common cause of scope creep.");
  }

  if (isAdvanced) {
    if (data.communicationDifficulty === 'Difficult') {
      flags.push("Client is difficult to communicate with. Make sure everything is documented in writing.");
    }
    if (data.usageRights === 'Unlimited') {
      flags.push("Unlimited usage rights given. Usually this should carry a premium price.");
    }
    if (data.whiteLabel) {
      flags.push("White-label work means you can't use it in your portfolio. Ensure the premium covers this loss.");
    }
    if (data.scopeCreepRisk === 'High') {
      flags.push("High scope creep risk. A strict contract and clear deliverables are essential.");
    }
  }

  return flags;
}

export function generatePackageTiers(basePrice, deliverables, revisions, support) {
  return [
    {
      name: "Starter Package",
      price: basePrice * 0.8,
      deliverables: "Core deliverables only",
      revisions: Math.max(1, revisions - 1),
      support: "None",
      bestFor: "Clients on a strict budget who need the basics."
    },
    {
      name: "Standard Package",
      price: basePrice,
      deliverables: deliverables || "All standard deliverables",
      revisions: revisions,
      support: support || "None",
      bestFor: "Most clients. Balances price and value."
    },
    {
      name: "Premium Package",
      price: basePrice * 1.5,
      deliverables: "Standard + Priority delivery + source files",
      revisions: parseInt(revisions) + 2,
      support: "30 days priority support",
      bestFor: "Clients wanting a full hands-off, white-glove service."
    }
  ];
}

export function generateProposalSummary(price, revisions, support, timeline) {
  return `Based on the project scope, timeline, and deliverables, the recommended quote is $${price.toFixed(2)}. This includes ${revisions} revisions, ${support || '0 days'} of support, and estimated completion within the selected ${timeline} timeline.`;
}

export function generateScopeWarning(deadline, revisions, complexity, scopeCreepRisk) {
  if (scopeCreepRisk === 'High' || parseInt(revisions) > 3 || complexity === 'High') {
    return "This project has a high risk of scope creep. Consider limiting revisions, defining deliverables clearly, and charging a higher deposit.";
  }
  return null;
}

export function generateContractClauses() {
  return [
    { title: "Revision Limit Clause", text: "This agreement includes up to [X] rounds of revisions. Additional revisions will be billed at a rate of $[Y] per hour." },
    { title: "Payment Schedule Clause", text: "A deposit of [X]% is required before work commences. The remaining balance is due upon final delivery." },
    { title: "Late Payment Clause", text: "Invoices are due upon receipt. Late payments may incur a [X]% fee per week." },
    { title: "Scope Change Clause", text: "Any changes to the initial scope of work will be estimated and billed separately upon approval." },
    { title: "Usage Rights Clause", text: "Upon final payment, the client receives [Usage Rights] to the final deliverables. Source files remain the property of the creator unless otherwise agreed." },
    { title: "Cancellation Clause", text: "In the event of cancellation, the initial deposit is non-refundable to cover time reserved and work completed." }
  ];
}

export function generatePaymentSchedule(price) {
  if (price < 500) {
    return "50% upfront / 50% delivery";
  } else if (price <= 2000) {
    return "40% upfront / 30% midpoint / 30% delivery";
  } else {
    return "30% upfront / 40% milestone / 30% delivery";
  }
}
