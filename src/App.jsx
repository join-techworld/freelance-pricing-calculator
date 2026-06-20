import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ModeTabs from './components/ModeTabs';
import SimpleCalculator from './components/SimpleCalculator';
import AdvancedCalculator from './components/AdvancedCalculator';
import PricingResults from './components/PricingResults';
import AdvancedBreakdown from './components/AdvancedBreakdown';
import PackageBuilder from './components/PackageBuilder';
import ContractClauses from './components/ContractClauses';
import RedFlagDetector from './components/RedFlagDetector';
import ScopeWarning from './components/ScopeWarning';
import ProposalSummary from './components/ProposalSummary';
import TipsPanel from './components/TipsPanel';
import SavedEstimates from './components/SavedEstimates';
import { serviceCategories } from './data/serviceCategories';
import {
  calculateSimplePrice,
  calculateAdvancedPrice,
  calculateConfidenceScore,
  detectRedFlags,
  generateScopeWarning,
  generateProposalSummary,
  generatePackageTiers,
  generateContractClauses
} from './utils/pricingCalculations';
import { saveEstimate } from './utils/localStorage';

const initialFormState = {
  serviceCategory: 'web-dev',
  specificService: 'Landing page',
  skillLevel: 'Intermediate',
  estimatedHours: 10,
  desiredRate: 50,
  complexity: 'Medium',
  clientType: 'Small Business',
  deadline: 'Normal',
  revisions: 2,

  // Advanced fields
  meetings: 2,
  researchHours: 2,
  adminHours: 1,
  toolsCost: 0,
  outsourcingCost: 0,
  platformFeesPercent: 0,
  taxPercent: 20,
  profitMarginPercent: 15,
  usageRights: 'None',
  commercialUsage: false,
  whiteLabel: false,
  ongoingSupport: 'None',
  scopeCreepRisk: 'Medium',
  communicationDifficulty: 'Normal',
  portfolioValue: 'Medium'
};

function App() {
  const [activeTab, setActiveTab] = useState('simple');
  const [formData, setFormData] = useState(initialFormState);

  // Results states
  const [simpleResults, setSimpleResults] = useState(null);
  const [advancedResults, setAdvancedResults] = useState(null);
  const [confidenceScore, setConfidenceScore] = useState(100);
  const [redFlags, setRedFlags] = useState([]);
  const [scopeWarning, setScopeWarning] = useState(null);
  const [proposalSummary, setProposalSummary] = useState(null);
  const [packageTiers, setPackageTiers] = useState(null);
  const [contractClauses, setContractClauses] = useState(null);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCategoryChange = (e) => {
    const categoryId = e.target.value;
    const category = serviceCategories.find(c => c.id === categoryId);
    setFormData(prev => ({
      ...prev,
      serviceCategory: categoryId,
      specificService: category ? category.examples[0] : ''
    }));
  };

  const handleCalculate = () => {
    if (activeTab === 'simple') {
      const results = calculateSimplePrice(formData);
      setSimpleResults(results);
      setConfidenceScore(calculateConfidenceScore(formData, false));
      setRedFlags(detectRedFlags(formData, false));
    } else if (activeTab === 'advanced') {
      const results = calculateAdvancedPrice(formData);
      setAdvancedResults(results);
      setConfidenceScore(calculateConfidenceScore(formData, true));
      setRedFlags(detectRedFlags(formData, true));
      setScopeWarning(generateScopeWarning(formData.deadline, formData.revisions, formData.complexity, formData.scopeCreepRisk));
      setProposalSummary(generateProposalSummary(results.finalQuote, formData.revisions, formData.ongoingSupport, formData.deadline));
      setPackageTiers(generatePackageTiers(results.finalQuote, formData.specificService, formData.revisions, formData.ongoingSupport));
      setContractClauses(generateContractClauses());
    }
  };

  // Recalculate when tab changes if we already have results
  useEffect(() => {
    if ((activeTab === 'simple' && simpleResults) || (activeTab === 'advanced' && advancedResults)) {
      handleCalculate();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  const handleSave = () => {
    const isAdvanced = activeTab === 'advanced';
    const estimateToSave = {
      projectName: `${formData.specificService} for ${formData.clientType}`,
      formData,
      isAdvanced,
      results: isAdvanced ? advancedResults : simpleResults,
      score: confidenceScore
    };

    if (saveEstimate(estimateToSave)) {
      alert('Estimate saved successfully!');
    }
  };

  const handleLoadEstimate = (estimate) => {
    setFormData(estimate.formData);
    setActiveTab(estimate.isAdvanced ? 'advanced' : 'simple');
    // The useEffect will trigger a recalculation
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100">
      <Header />
      <ModeTabs activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-8">

        {activeTab === 'tips' && <TipsPanel />}
        {activeTab === 'saved' && <SavedEstimates onLoadEstimate={handleLoadEstimate} />}

        {(activeTab === 'simple' || activeTab === 'advanced') && (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">

            {/* Left Column: Calculator Form */}
            <div className="xl:col-span-7 space-y-6">
              {activeTab === 'simple' ? (
                <SimpleCalculator
                  formData={formData}
                  handleChange={handleChange}
                  handleCategoryChange={handleCategoryChange}
                />
              ) : (
                <AdvancedCalculator
                  formData={formData}
                  handleChange={handleChange}
                  handleCategoryChange={handleCategoryChange}
                />
              )}

              <button
                onClick={handleCalculate}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-xl shadow-md transition-colors text-lg"
              >
                Calculate Price
              </button>
            </div>

            {/* Right Column: Results */}
            <div className="xl:col-span-5 space-y-6">
              {activeTab === 'simple' && simpleResults && (
                <>
                  <PricingResults
                    results={simpleResults}
                    score={confidenceScore}
                    onSave={handleSave}
                  />
                  <RedFlagDetector flags={redFlags} />
                </>
              )}

              {activeTab === 'advanced' && advancedResults && (
                <>
                  <AdvancedBreakdown
                    results={advancedResults}
                    score={confidenceScore}
                    onSave={handleSave}
                  />
                  <RedFlagDetector flags={redFlags} />
                  <ScopeWarning warning={scopeWarning} />
                  <ProposalSummary summary={proposalSummary} />
                  <PackageBuilder packages={packageTiers} />
                  <ContractClauses clauses={contractClauses} />
                </>
              )}

              {!simpleResults && !advancedResults && (
                <div className="bg-slate-100 dark:bg-slate-900/50 border-2 border-dashed border-slate-300 dark:border-slate-800 rounded-xl p-12 text-center text-slate-500 dark:text-slate-400">
                  <p className="text-lg mb-2">Ready to calculate?</p>
                  <p className="text-sm">Fill out the details on the left and click Calculate to see your pricing breakdown.</p>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-500 dark:text-slate-400">
          <p>Disclaimer: This tool provides pricing estimates for planning purposes only. Final pricing depends on your skill, market, client, scope, and business goals.</p>
        </div>
      </main>
    </div>
  );
}

export default App;
