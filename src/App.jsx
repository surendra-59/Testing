import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import LoginPage from './pages/LoginPage';
import RegistrationPage from './pages/RegistrationPage';
import BankerMainDashboard from './pages/BankerMainDashboard';
import UserKYCVerification from './pages/UserKYCVerification';
import UserLoanApplication from './pages/UserLoanApplication';
import UserLoanPrediction from './pages/UserLoanPrediction';
import BankerApplicationReview from './pages/BankerApplicationReview';
import BankerAnalysisReport from './pages/BankerAnalysisReport';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<RegistrationPage />} />
        <Route path="/dashboard" element={<BankerMainDashboard />} />
        <Route path="/kyc" element={<UserKYCVerification />} />
        <Route path="/loan-application" element={<UserLoanApplication />} />
        <Route path="/loan-prediction" element={<UserLoanPrediction />} />
        <Route path="/applications-review" element={<BankerApplicationReview />} />
        <Route path="/analysis-report" element={<BankerAnalysisReport />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
