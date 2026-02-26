import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function UserLoanPrediction() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display flex flex-col antialiased">
      {/*  Top Navigation  */}
      <header className="sticky top-0 z-50 bg-surface-light dark:bg-surface-dark border-b border-border-light dark:border-border-dark px-4 md:px-10 py-3">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-8 flex items-center justify-center bg-primary/10 rounded-lg text-primary">
              <span className="material-symbols-outlined">analytics</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight">LoanPredict</h1>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/dashboard" className="text-sm font-medium hover:text-primary transition-colors" >Dashboard</Link>
            <Link to="/loan-prediction" className="text-sm font-medium text-primary" >Loan Status</Link>
            <Link to="#" className="text-sm font-medium hover:text-primary transition-colors" >Resources</Link>
            <Link to="#" className="text-sm font-medium hover:text-primary transition-colors" >Profile</Link>
          </nav>
          <div className="flex items-center gap-4">
            <button className="hidden sm:flex items-center justify-center h-10 px-6 bg-primary hover:bg-blue-600 text-white text-sm font-bold rounded-lg transition-colors shadow-sm shadow-primary/30">
              Apply Now
            </button>
            <div className="relative group cursor-pointer">
              <div className="bg-center bg-no-repeat bg-cover rounded-full size-10 ring-2 ring-border-light dark:ring-border-dark" data-alt="User profile picture of a man smiling" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuCCBC2UOx_HbwPZsg8Q5YwYvlIVyzHAKq34erzeGxhL3hZY3Fe9FRi9hs6_Etty5fyVpSq4PrakHWe1ERgZvzN7QiSxKdqoqJ-5EFkgb_w3ii74svncriYW392L5UD2nVPI3WtEnkgXKqwF8xccSbu7szF37vA2w0as3d42ZMNhWJLR5-wbInu5btMi5AqIjgoSZZdVoiD4bMxGw0AOYT7HdW2q5BzECML1UxSbQBP-AEq9F4WsZkgfYifM31JqPpqKHr1WNqDAI8c")` }}></div>
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1 px-4 md:px-10 py-8 max-w-[1440px] mx-auto w-full">
        {/*  Header Section  */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-warning/10 px-2 py-1 text-xs font-medium text-warning border border-warning/20">
                <span className="size-1.5 rounded-full bg-warning animate-pulse"></span>
                Analysis In Progress
              </span>
              <span className="text-text-secondary-light dark:text-text-secondary-dark text-sm">Application ID: #LP-88219</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-2">Loan Application Analysis</h2>
            <p className="text-text-secondary-light dark:text-text-secondary-dark text-lg max-w-2xl">
              Detailed breakdown of your eligibility. Based on our AI models, here are the factors influencing your approval odds.
            </p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-lg text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              <span className="material-symbols-outlined text-lg">download</span>
              Export PDF
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-lg text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              <span className="material-symbols-outlined text-lg">share</span>
              Share
            </button>
          </div>
        </div>
        {/*  Key Metrics Grid  */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {/*  Credit Score Card  */}
          <div className="bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-blue-600 dark:text-blue-400">
                <span className="material-symbols-outlined">credit_score</span>
              </div>
              <span className="inline-flex items-center text-xs font-medium text-success bg-success/10 px-2 py-0.5 rounded-full">+15 pts</span>
            </div>
            <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-medium mb-1">Credit Score</p>
            <div className="flex items-baseline gap-2">
              <h3 className="text-3xl font-bold">680</h3>
              <span className="text-sm text-text-secondary-light dark:text-text-secondary-dark">/ 850</span>
            </div>
            <div className="mt-3 w-full bg-slate-100 dark:bg-slate-700 rounded-full h-1.5 overflow-hidden">
              <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '80%' }}></div>
            </div>
            <p className="mt-2 text-xs text-text-secondary-light dark:text-text-secondary-dark">Good rating</p>
          </div>
          {/*  DTI Ratio Card  */}
          <div className="bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-danger/5 to-transparent rounded-bl-full"></div>
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-orange-50 dark:bg-orange-900/20 rounded-lg text-orange-600 dark:text-orange-400">
                <span className="material-symbols-outlined">pie_chart</span>
              </div>
              <span className="inline-flex items-center text-xs font-medium text-danger bg-danger/10 px-2 py-0.5 rounded-full">High Risk</span>
            </div>
            <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-medium mb-1">Debt-to-Income (DTI)</p>
            <div className="flex items-baseline gap-2">
              <h3 className="text-3xl font-bold">42%</h3>
            </div>
            <div className="mt-3 w-full bg-slate-100 dark:bg-slate-700 rounded-full h-1.5 overflow-hidden">
              <div className="bg-danger h-1.5 rounded-full" style={{ width: '42%' }}></div>
            </div>
            <p className="mt-2 text-xs text-text-secondary-light dark:text-text-secondary-dark">Recommended: &lt;36%</p>
          </div>
          {/*  Loan Amount  */}
          <div className="bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-lg text-green-600 dark:text-green-400">
                <span className="material-symbols-outlined">payments</span>
              </div>
            </div>
            <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-medium mb-1">Requested Amount</p>
            <h3 className="text-3xl font-bold">$25,000</h3>
            <p className="mt-3 text-sm text-text-secondary-light dark:text-text-secondary-dark">Term: <span className="font-medium text-text-primary-light dark:text-text-primary-dark">36 Months</span></p>
            <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Rate: <span className="font-medium text-text-primary-light dark:text-text-primary-dark">5.4% APR</span></p>
          </div>
          {/*  Overall Probability  */}
          <div className="bg-primary p-6 rounded-xl border border-primary shadow-sm text-white flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute -right-6 -top-6 w-32 h-32 bg-white/10 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
            <div className="absolute -left-6 -bottom-6 w-24 h-24 bg-white/10 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2 opacity-90">
                <span className="material-symbols-outlined text-lg">psychology</span>
                <p className="text-sm font-medium">Approval Chance</p>
              </div>
              <div className="flex items-end gap-2 mb-2">
                <h3 className="text-4xl font-black">65%</h3>
                <span className="text-sm font-medium mb-1 opacity-80">Moderate</span>
              </div>
            </div>
            <div className="relative z-10 mt-2">
              <div className="w-full bg-black/20 rounded-full h-2 overflow-hidden mb-2">
                <div className="bg-white h-2 rounded-full" style={{ width: '65%' }}></div>
              </div>
              <p className="text-xs opacity-80">Requires manual review</p>
            </div>
          </div>
        </div>
        {/*  Main Content Area: Split Layout  */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/*  Left Column: Risk Analysis (2/3 width)  */}
          <div className="lg:col-span-2 space-y-8">
            {/*  Risk Factors Section  */}
            <div className="bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-danger">warning</span>
                Risk Factors Analysis
              </h3>
              <div className="space-y-6">
                {/*  Factor 1  */}
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center p-4 bg-background-light dark:bg-background-dark rounded-lg border border-border-light dark:border-border-dark">
                  <div className="size-12 rounded-full bg-danger/10 flex items-center justify-center flex-shrink-0 text-danger">
                    <span className="material-symbols-outlined">trending_up</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <h4 className="font-bold text-base">High Debt-to-Income Ratio</h4>
                      <span className="text-danger font-bold text-sm">Critical</span>
                    </div>
                    <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mb-3">Your DTI is 42%, which exceeds our automatic approval threshold of 36%.</p>
                    <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-orange-500 to-danger w-[85%] rounded-full"></div>
                    </div>
                  </div>
                </div>
                {/*  Factor 2  */}
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center p-4 bg-background-light dark:bg-background-dark rounded-lg border border-border-light dark:border-border-dark">
                  <div className="size-12 rounded-full bg-warning/10 flex items-center justify-center flex-shrink-0 text-warning">
                    <span className="material-symbols-outlined">history</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <h4 className="font-bold text-base">Credit History Length</h4>
                      <span className="text-warning font-bold text-sm">Moderate</span>
                    </div>
                    <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mb-3">Average age of credit accounts is 2.5 years. Lenders prefer 5+ years.</p>
                    <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full bg-warning w-[45%] rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/*  History Chart Section  */}
            <div className="bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold">Credit Score Trend</h3>
                <select className="bg-background-light dark:bg-background-dark border-border-light dark:border-border-dark rounded-md text-sm px-3 py-1.5 focus:ring-primary focus:border-primary">
                  <option>Last 6 Months</option>
                  <option>Last Year</option>
                  <option>All Time</option>
                </select>
              </div>
              {/*  Simulated Chart using CSS Grids/Flex  */}
              <div className="h-64 w-full flex items-end gap-2 sm:gap-4 justify-between pt-6 border-b border-l border-border-light dark:border-border-dark pl-2 pb-2 relative">
                {/*  Grid Lines  */}
                <div className="absolute top-0 left-0 right-0 h-px bg-border-light dark:bg-border-dark border-dashed opacity-50"></div>
                <div className="absolute top-1/4 left-0 right-0 h-px bg-border-light dark:bg-border-dark border-dashed opacity-50"></div>
                <div className="absolute top-2/4 left-0 right-0 h-px bg-border-light dark:bg-border-dark border-dashed opacity-50"></div>
                <div className="absolute top-3/4 left-0 right-0 h-px bg-border-light dark:bg-border-dark border-dashed opacity-50"></div>
                {/*  Bars  */}
                <div className="w-full bg-primary/20 hover:bg-primary/30 transition-all rounded-t-sm h-[60%] group relative">
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-slate-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">640</div>
                </div>
                <div className="w-full bg-primary/25 hover:bg-primary/35 transition-all rounded-t-sm h-[62%] group relative">
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-slate-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">645</div>
                </div>
                <div className="w-full bg-primary/30 hover:bg-primary/40 transition-all rounded-t-sm h-[58%] group relative">
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-slate-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">630</div>
                </div>
                <div className="w-full bg-primary/40 hover:bg-primary/50 transition-all rounded-t-sm h-[65%] group relative">
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-slate-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">655</div>
                </div>
                <div className="w-full bg-primary/50 hover:bg-primary/60 transition-all rounded-t-sm h-[70%] group relative">
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-slate-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">665</div>
                </div>
                <div className="w-full bg-primary hover:bg-primary-dark transition-all rounded-t-sm h-[78%] group relative">
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-slate-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">680</div>
                </div>
              </div>
              <div className="flex justify-between mt-2 text-xs text-text-secondary-light dark:text-text-secondary-dark px-2">
                <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
              </div>
            </div>
          </div>
          {/*  Right Column: AI Recommendations (1/3 width)  */}
          <div className="lg:col-span-1 space-y-6">
            {/*  AI Recommendations Card  */}
            <div className="bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl p-6 shadow-sm sticky top-24">
              <div className="flex items-center gap-2 mb-6">
                <div className="size-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-md">
                  <span className="material-symbols-outlined text-sm">auto_awesome</span>
                </div>
                <h3 className="text-lg font-bold">AI Recommendations</h3>
              </div>
              <div className="space-y-4">
                {/*  Recommendation 1  */}
                <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/10 border border-green-100 dark:border-green-900/30">
                  <h4 className="font-bold text-green-800 dark:text-green-300 text-sm mb-1">Reduce Debt Load</h4>
                  <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark mb-3">Paying off $3,000 in credit card debt could lower your DTI to 34%.</p>
                  <button className="w-full py-2 bg-white dark:bg-surface-dark border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400 text-xs font-bold rounded shadow-sm hover:bg-green-50 dark:hover:bg-green-900/30 transition-colors">
                    View Repayment Plan
                  </button>
                </div>
                {/*  Recommendation 2  */}
                <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30">
                  <h4 className="font-bold text-blue-800 dark:text-blue-300 text-sm mb-1">Co-signer Option</h4>
                  <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark mb-3">Adding a co-signer with a 720+ credit score increases approval odds to 92%.</p>
                  <button className="w-full py-2 bg-white dark:bg-surface-dark border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-400 text-xs font-bold rounded shadow-sm hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors">
                    Invite Co-signer
                  </button>
                </div>
                {/*  Recommendation 3  */}
                <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <h4 className="font-bold text-slate-800 dark:text-slate-300 text-sm mb-1">Correct Errors</h4>
                  <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark mb-3">We found 2 potential discrepancies in your report.</p>
                  <Link to="#" className="text-primary text-xs font-bold hover:underline flex items-center gap-1" >
                    Review Report <span className="material-symbols-outlined text-xs">arrow_forward</span>
                  </Link>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-border-light dark:border-border-dark">
                <h4 className="text-sm font-bold mb-3">Predicted Loan Terms</h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2 bg-background-light dark:bg-background-dark rounded border border-border-light dark:border-border-dark">
                    <span className="block text-text-secondary-light dark:text-text-secondary-dark mb-1">Interest</span>
                    <span className="font-bold">5.4% - 6.2%</span>
                  </div>
                  <div className="p-2 bg-background-light dark:bg-background-dark rounded border border-border-light dark:border-border-dark">
                    <span className="block text-text-secondary-light dark:text-text-secondary-dark mb-1">Monthly</span>
                    <span className="font-bold">$745 - $790</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/*  Document Section  */}
        <div className="mt-8 mb-12">
          <h3 className="text-xl font-bold mb-4">Supporting Documents</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <div className="group flex items-center gap-3 p-4 bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl cursor-pointer hover:border-primary transition-colors">
              <div className="size-10 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 flex items-center justify-center">
                <span className="material-symbols-outlined">picture_as_pdf</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate group-hover:text-primary transition-colors">Bank_Statements_2023.pdf</p>
                <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">2.4 MB • Uploaded Oct 24</p>
              </div>
            </div>
            <div className="group flex items-center gap-3 p-4 bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl cursor-pointer hover:border-primary transition-colors">
              <div className="size-10 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                <span className="material-symbols-outlined">image</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate group-hover:text-primary transition-colors">ID_Verification_Front.jpg</p>
                <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">1.8 MB • Uploaded Oct 24</p>
              </div>
            </div>
            <div className="group flex items-center gap-3 p-4 bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl cursor-pointer hover:border-primary transition-colors border-dashed bg-transparent">
              <div className="size-10 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 flex items-center justify-center">
                <span className="material-symbols-outlined">add</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">Upload New Document</p>
                <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">PDF, JPG or PNG</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}