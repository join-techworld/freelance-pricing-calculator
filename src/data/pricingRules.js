export const pricingRules = {
  complexity: {
    'Low': 0,
    'Medium': 0.15,
    'High': 0.30,
  },
  deadline: {
    'Flexible': 0,
    'Normal': 0,
    'Rush': 0.25,
  },
  revisions: {
    freeThreshold: 2,
    ratePerExtra: 0.05,
  },
  clientType: {
    'Individual': 0,
    'Creator': 0.05,
    'Small Business': 0.10,
    'Startup': 0.15,
    'Corporate': 0.25,
  },
  advanced: {
    adminHourRateMultiplier: 0.5,
    usageRights: {
      'None': 0,
      '3 months': 0.10,
      '6 months': 0.15,
      '1 year': 0.25,
      'Unlimited': 0.40,
    },
    commercialUsage: 0.20,
    whiteLabel: 0.30,
    ongoingSupport: {
      'None': 0,
      '7 days': 0.05,
      '14 days': 0.10,
      '30 days': 0.20,
    },
    scopeCreepRisk: {
      'Low': 0,
      'Medium': 0.10,
      'High': 0.20,
    },
    communicationDifficulty: {
      'Easy': 0,
      'Normal': 0.05,
      'Difficult': 0.15,
    },
    portfolioValue: {
      'Low': 0,
      'Medium': -0.05,
      'High': -0.10,
    },
    depositRates: {
      under500: 0.50,
      between500And2000: 0.40,
      over2000: 0.30,
    }
  }
};
