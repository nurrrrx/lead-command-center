import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ExecutiveDashboard from './pages/ExecutiveDashboard';
import CECQualification from './pages/CECQualification';
import SalesConversion from './pages/SalesConversion';
import AcquisitionIntelligence from './pages/AcquisitionIntelligence';
import ReengagementHub from './pages/ReengagementHub';
import MarketingROI from './pages/MarketingROI';
import ProductDemand from './pages/ProductDemand';
import TrendsCohorts from './pages/TrendsCohorts';
import LeadAgingMonitor from './pages/LeadAgingMonitor';
import WhatIfSimulator from './pages/WhatIfSimulator';
import AIDailyBriefing from './pages/AIDailyBriefing';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<ExecutiveDashboard />} />
          <Route path="cec" element={<CECQualification />} />
          <Route path="conversion" element={<SalesConversion />} />
          <Route path="acquisition" element={<AcquisitionIntelligence />} />
          <Route path="reengagement" element={<ReengagementHub />} />
          <Route path="marketing" element={<MarketingROI />} />
          <Route path="product" element={<ProductDemand />} />
          <Route path="trends" element={<TrendsCohorts />} />
          <Route path="aging" element={<LeadAgingMonitor />} />
          <Route path="simulator" element={<WhatIfSimulator />} />
          <Route path="ai-briefing" element={<AIDailyBriefing />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
