import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function BankerAnalysisReport() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display flex flex-col antialiased">
      <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
        {/*  Header  */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-border-light dark:border-border-dark px-10 py-3 bg-surface-light dark:bg-surface-dark sticky top-0 z-50">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-4 text-text-main dark:text-white">
              <div className="size-8 text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-3xl">analytics</span>
              </div>
              <h2 className="text-text-main dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">LoanPredictor Pro</h2>
            </div>
            <div className="hidden md:flex items-center gap-9">
              <Link to="/dashboard" className="text-text-secondary hover:text-primary text-sm font-medium leading-normal transition-colors" >Dashboard</Link>
              <Link to="/analysis-report" className="text-primary text-sm font-bold leading-normal transition-colors" >Analysis</Link>
              <Link to="#" className="text-text-secondary hover:text-primary text-sm font-medium leading-normal transition-colors" >Loan Book</Link>
              <Link to="#" className="text-text-secondary hover:text-primary text-sm font-medium leading-normal transition-colors" >Settings</Link>
            </div>
          </div>
          <div className="flex flex-1 justify-end gap-8">
            <label className="hidden lg:flex flex-col min-w-40 !h-10 max-w-64">
              <div className="flex w-full flex-1 items-stretch rounded-lg h-full bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark overflow-hidden">
                <div className="text-text-secondary flex items-center justify-center pl-4 pr-2">
                  <span className="material-symbols-outlined text-xl">search</span>
                </div>
                <input className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg bg-transparent text-text-main dark:text-white focus:outline-none placeholder:text-text-secondary px-2 text-sm font-normal leading-normal" placeholder="Search loans, borrowers..." />
              </div>
            </label>
            <div className="flex items-center gap-3">
              <button className="relative text-text-secondary hover:text-primary transition-colors">
                <span className="material-symbols-outlined">notifications</span>
                <span className="absolute top-0 right-0 size-2 bg-danger rounded-full border-2 border-surface-light dark:border-surface-dark"></span>
              </button>
              <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 ring-2 ring-primary/20" data-alt="User profile picture" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuDmeceFvjtYncLpOrk_aI-7CFKxxMq8UVmVCEbYyM0nWoK_IbJwBhSHCfqqGMPdfkaz3sRswQU98ZnlMOkxDt7CkJCu6m71SpjkVxjmzN83bNqpX4HgLv9E-TqHlQu_Ih4si2-fVmeqTc3dqWN1dHP3yTEE_S1fNgx629QV7vQ0wsqTLLlFKzzAlc82rpqM917LzT3MwVsTxSzWWC11DDEZM7kbuGSnS4Q__5LyN-29le5U_Z_hB9tgCwu7kLx5PJ79bOzQPnSDgT8")` }}></div>
            </div>
          </div>
        </header>
        <main className="flex-1 px-4 md:px-10 py-8 max-w-[1440px] mx-auto w-full">
          {/*  Page Title & Actions  */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div className="flex flex-col gap-2">
              <h1 className="text-text-main dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">Portfolio Analysis Report</h1>
              <p className="text-text-secondary text-base font-normal leading-normal">Comprehensive health check and predictive insights for Q3 2023</p>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-text-main dark:text-white text-sm font-bold hover:bg-background-light dark:hover:bg-background-dark transition-colors">
                <span className="material-symbols-outlined text-lg">filter_list</span>
                <span>Filter</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-bold hover:bg-primary-dark transition-colors shadow-lg shadow-primary/30">
                <span className="material-symbols-outlined text-lg">download</span>
                <span>Export PDF</span>
              </button>
            </div>
          </div>
          {/*  Stats Grid  */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="flex flex-col gap-2 rounded-xl p-6 border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark shadow-sm">
              <div className="flex justify-between items-start">
                <p className="text-text-secondary text-sm font-medium leading-normal uppercase tracking-wider">Total Loan Book</p>
                <span className="material-symbols-outlined text-primary bg-primary/10 p-1.5 rounded-lg">account_balance_wallet</span>
              </div>
              <div className="flex items-baseline gap-2 mt-2">
                <p className="text-text-main dark:text-white text-3xl font-bold leading-tight">$45.2M</p>
              </div>
              <div className="flex items-center gap-1 text-success text-sm font-medium mt-1">
                <span className="material-symbols-outlined text-base">trending_up</span>
                <span>+5.2%</span>
                <span className="text-text-secondary font-normal ml-1">vs last quarter</span>
              </div>
            </div>
            <div className="flex flex-col gap-2 rounded-xl p-6 border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark shadow-sm">
              <div className="flex justify-between items-start">
                <p className="text-text-secondary text-sm font-medium leading-normal uppercase tracking-wider">Active Loans</p>
                <span className="material-symbols-outlined text-primary bg-primary/10 p-1.5 rounded-lg">contract</span>
              </div>
              <div className="flex items-baseline gap-2 mt-2">
                <p className="text-text-main dark:text-white text-3xl font-bold leading-tight">1,240</p>
              </div>
              <div className="flex items-center gap-1 text-danger text-sm font-medium mt-1">
                <span className="material-symbols-outlined text-base">trending_down</span>
                <span>-1.1%</span>
                <span className="text-text-secondary font-normal ml-1">decrease in volume</span>
              </div>
            </div>
            <div className="flex flex-col gap-2 rounded-xl p-6 border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark shadow-sm">
              <div className="flex justify-between items-start">
                <p className="text-text-secondary text-sm font-medium leading-normal uppercase tracking-wider">Delinquency Rate</p>
                <span className="material-symbols-outlined text-warning bg-warning/10 p-1.5 rounded-lg">warning</span>
              </div>
              <div className="flex items-baseline gap-2 mt-2">
                <p className="text-text-main dark:text-white text-3xl font-bold leading-tight">2.4%</p>
              </div>
              <div className="flex items-center gap-1 text-success text-sm font-medium mt-1">
                <span className="material-symbols-outlined text-base">arrow_downward</span>
                <span>-0.3%</span>
                <span className="text-text-secondary font-normal ml-1">improvement</span>
              </div>
            </div>
            <div className="flex flex-col gap-2 rounded-xl p-6 border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark shadow-sm relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none"></div>
              <div className="flex justify-between items-start relative z-10">
                <p className="text-text-secondary text-sm font-medium leading-normal uppercase tracking-wider">Predicted Risk</p>
                <span className="material-symbols-outlined text-primary bg-primary/10 p-1.5 rounded-lg">query_stats</span>
              </div>
              <div className="flex items-baseline gap-2 mt-2 relative z-10">
                <p className="text-text-main dark:text-white text-3xl font-bold leading-tight">Low</p>
              </div>
              <div className="flex items-center gap-1 text-text-secondary text-sm font-medium mt-1 relative z-10">
                <span className="material-symbols-outlined text-base">horizontal_rule</span>
                <span>Stable outlook</span>
              </div>
            </div>
          </div>
          {/*  Main Charts Section  */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/*  Delinquency Trends  */}
            <div className="rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-6 shadow-sm">
              <div className="flex flex-col gap-2 mb-6">
                <h3 className="text-text-main dark:text-white text-lg font-bold leading-tight">Delinquency Rate Over Time</h3>
                <div className="flex items-center gap-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-text-main dark:text-white">2.4%</span>
                    <span className="text-sm text-text-secondary">Current Rate</span>
                  </div>
                  <span className="text-success text-sm font-medium bg-success/10 px-2 py-1 rounded">-0.3% vs last month</span>
                </div>
              </div>
              <div className="h-64 w-full relative">
                {/*  Chart Mockup  */}
                <div className="absolute inset-0 flex items-end justify-between px-2 pb-6">
                  {/*  Bars  */}
                  <div className="w-8 bg-primary/20 rounded-t-sm h-[40%] group relative hover:bg-primary/40 transition-colors">
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-surface-dark text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">3.2%</div>
                  </div>
                  <div className="w-8 bg-primary/20 rounded-t-sm h-[35%] group relative hover:bg-primary/40 transition-colors">
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-surface-dark text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">2.8%</div>
                  </div>
                  <div className="w-8 bg-primary/20 rounded-t-sm h-[45%] group relative hover:bg-primary/40 transition-colors">
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-surface-dark text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">3.5%</div>
                  </div>
                  <div className="w-8 bg-primary/20 rounded-t-sm h-[30%] group relative hover:bg-primary/40 transition-colors">
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-surface-dark text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">2.5%</div>
                  </div>
                  <div className="w-8 bg-primary/20 rounded-t-sm h-[28%] group relative hover:bg-primary/40 transition-colors">
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-surface-dark text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">2.3%</div>
                  </div>
                  <div className="w-8 bg-primary rounded-t-sm h-[29%] group relative hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20">
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-surface-dark text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">2.4%</div>
                  </div>
                </div>
                {/*  Axis Labels  */}
                <div className="absolute bottom-0 w-full flex justify-between text-xs text-text-secondary px-2">
                  <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span className="font-bold text-primary">Jun</span>
                </div>
                {/*  Grid Lines  */}
                <div className="absolute inset-0 pointer-events-none flex flex-col justify-between pb-6">
                  <div className="w-full h-px bg-border-light dark:bg-border-dark border-dashed border-b border-border-light dark:border-border-dark"></div>
                  <div className="w-full h-px bg-border-light dark:bg-border-dark border-dashed border-b border-border-light dark:border-border-dark"></div>
                  <div className="w-full h-px bg-border-light dark:bg-border-dark border-dashed border-b border-border-light dark:border-border-dark"></div>
                  <div className="w-full h-px bg-border-light dark:bg-border-dark border-dashed border-b border-border-light dark:border-border-dark"></div>
                </div>
              </div>
            </div>
            {/*  Loan Origination  */}
            <div className="rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-6 shadow-sm">
              <div className="flex flex-col gap-2 mb-6">
                <div className="flex justify-between items-start">
                  <h3 className="text-text-main dark:text-white text-lg font-bold leading-tight">Loan Origination Volume</h3>
                  <select className="bg-background-light dark:bg-background-dark border-none text-xs rounded py-1 px-2 text-text-secondary">
                    <option>This Year</option>
                    <option>Last Year</option>
                  </select>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-text-main dark:text-white">520</span>
                    <span className="text-sm text-text-secondary">New Loans</span>
                  </div>
                  <span className="text-success text-sm font-medium bg-success/10 px-2 py-1 rounded">+12% vs last quarter</span>
                </div>
              </div>
              <div className="h-64 w-full relative flex items-end justify-center px-4">
                {/*  Line Chart SVG Representation  */}
                <svg className="w-full h-full overflow-visible" viewbox="0 0 400 200">
                  {/*  Gradient Area  */}
                  <path d="M0,150 C50,140 100,60 150,80 S250,120 300,50 S350,20 400,10 V200 H0 Z" fill="url(#gradient-primary)" opacity="0.15"></path>
                  {/*  Line  */}
                  <path className="text-primary" d="M0,150 C50,140 100,60 150,80 S250,120 300,50 S350,20 400,10" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"></path>
                  {/*  Points  */}
                  <circle className="fill-surface-light dark:fill-surface-dark stroke-primary" cx="0" cy="150" r="4" stroke-width="2"></circle>
                  <circle className="fill-surface-light dark:fill-surface-dark stroke-primary" cx="150" cy="80" r="4" stroke-width="2"></circle>
                  <circle className="fill-surface-light dark:fill-surface-dark stroke-primary" cx="300" cy="50" r="4" stroke-width="2"></circle>
                  <circle className="fill-surface-light dark:fill-surface-dark stroke-primary" cx="400" cy="10" r="4" stroke-width="2"></circle>
                  <defs>
                    <lineargradient id="gradient-primary" x1="0%" x2="0%" y1="0%" y2="100%">
                      <stop className="text-primary" offset="0%" style={{ stopColor: 'currentColor', stopOpacity: '1' }}></stop>
                      <stop className="text-primary" offset="100%" style={{ stopColor: 'currentColor', stopOpacity: '0' }}></stop>
                    </lineargradient>
                  </defs>
                </svg>
                <div className="absolute bottom-0 w-full flex justify-between text-xs text-text-secondary px-0">
                  <span>Q1</span><span>Q2</span><span>Q3</span><span>Q4 (Proj)</span>
                </div>
              </div>
            </div>
          </div>
          {/*  Demographics & Risk Breakdown  */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/*  Demographic Breakdown  */}
            <div className="rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-6 shadow-sm flex flex-col">
              <h3 className="text-text-main dark:text-white text-lg font-bold leading-tight mb-4">Borrower Demographics</h3>
              <div className="flex items-center justify-center py-4 relative">
                {/*  Donut Chart Representation  */}
                <div className="size-48 rounded-full border-[16px] border-primary border-r-transparent border-b-primary/30 rotate-45"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold text-text-main dark:text-white">Total</span>
                  <span className="text-sm text-text-secondary">Borrowers</span>
                </div>
              </div>
              <div className="flex flex-col gap-3 mt-4">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="size-3 rounded-full bg-primary"></span>
                    <span className="text-text-main dark:text-white font-medium">Urban Professionals</span>
                  </div>
                  <span className="text-text-secondary">65%</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="size-3 rounded-full bg-primary/40"></span>
                    <span className="text-text-main dark:text-white font-medium">Small Business Owners</span>
                  </div>
                  <span className="text-text-secondary">25%</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="size-3 rounded-full bg-slate-200 dark:bg-slate-700"></span>
                    <span className="text-text-main dark:text-white font-medium">Others</span>
                  </div>
                  <span className="text-text-secondary">10%</span>
                </div>
              </div>
            </div>
            {/*  Predictive Analytics Table  */}
            <div className="lg:col-span-2 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-6 shadow-sm overflow-hidden flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-text-main dark:text-white text-lg font-bold leading-tight">High Risk Predictions</h3>
                <Link to="/applications-review" className="text-primary text-sm font-bold hover:underline" >View All Risks</Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-border-light dark:border-border-dark">
                      <th className="py-3 px-2 text-xs font-semibold text-text-secondary uppercase tracking-wider">Loan ID</th>
                      <th className="py-3 px-2 text-xs font-semibold text-text-secondary uppercase tracking-wider">Borrower</th>
                      <th className="py-3 px-2 text-xs font-semibold text-text-secondary uppercase tracking-wider">Amount</th>
                      <th className="py-3 px-2 text-xs font-semibold text-text-secondary uppercase tracking-wider">Risk Score</th>
                      <th className="py-3 px-2 text-xs font-semibold text-text-secondary uppercase tracking-wider">Probability</th>
                      <th className="py-3 px-2 text-xs font-semibold text-text-secondary uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    <tr className="group hover:bg-background-light dark:hover:bg-background-dark transition-colors border-b border-border-light/50 dark:border-border-dark/50">
                      <td className="py-4 px-2 font-medium text-text-main dark:text-white">LN-2023-884</td>
                      <td className="py-4 px-2">
                        <div className="flex items-center gap-2">
                          <div className="size-6 rounded-full bg-cover bg-center" data-alt="Portrait of borrower" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuBiGgIG-xMUsr-2DqdOgowv75WcahdGEbMi8dQHzOrslAJxw801-fPun-tPYkAJaapJ_9GJetdt5bDEhoCOwgDc545aOzalZQcwBXvrBLS5pjmD-wGAe0Efr66XKJDOPRKRIOATAQZeNERoxw0cy1FR1n1XTvGwg4wdrQmSXe-wZJ76yVqn2hg8gbizdnSQqUXN_cEeF2By60HdlVOn0IOh494ErJ5-MfbE8Inghbeta_gYhsQH4aYzHsDt7Aj0COKA-jDuuhQc154")` }}></div>
                          <span className="text-text-main dark:text-white">James Wilson</span>
                        </div>
                      </td>
                      <td className="py-4 px-2 text-text-secondary">$45,000</td>
                      <td className="py-4 px-2">
                        <div className="w-full bg-border-light dark:bg-border-dark rounded-full h-1.5 w-24">
                          <div className="bg-danger h-1.5 rounded-full" style={{ width: '85%' }}></div>
                        </div>
                      </td>
                      <td className="py-4 px-2 text-danger font-bold">85%</td>
                      <td className="py-4 px-2"><span className="px-2 py-1 rounded text-xs font-medium bg-danger/10 text-danger">Critical</span></td>
                    </tr>
                    <tr className="group hover:bg-background-light dark:hover:bg-background-dark transition-colors border-b border-border-light/50 dark:border-border-dark/50">
                      <td className="py-4 px-2 font-medium text-text-main dark:text-white">LN-2023-721</td>
                      <td className="py-4 px-2">
                        <div className="flex items-center gap-2">
                          <div className="size-6 rounded-full bg-cover bg-center" data-alt="Portrait of borrower" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuAWVJQBSr2TfvVe53VASnpvLS0KvCXJSumx8vTMQEEYywE-dH0JMJEfy--kMZWIEYeuln5qqJbm4pglJqTpBjD5VISFEBzyjXY3l806zbvqX-SJWyl99YGKy7MYOCS856RUENNdIG-kiAysGxIIRE730dQLTKNmMBobDazFmzXJiKO7S4PQv7IjyF_XzB4V4Y_aHTScL2Yajo8qljv-CVTyRkw4o8Ow3UN6ajMD2H89p2-2uuCwxyKAVVOiuCpdcVIrpEB_-iwV5SM")` }}></div>
                          <span className="text-text-main dark:text-white">Sarah Connor</span>
                        </div>
                      </td>
                      <td className="py-4 px-2 text-text-secondary">$12,500</td>
                      <td className="py-4 px-2">
                        <div className="w-full bg-border-light dark:bg-border-dark rounded-full h-1.5 w-24">
                          <div className="bg-warning h-1.5 rounded-full" style={{ width: '65%' }}></div>
                        </div>
                      </td>
                      <td className="py-4 px-2 text-warning font-bold">65%</td>
                      <td className="py-4 px-2"><span className="px-2 py-1 rounded text-xs font-medium bg-warning/10 text-warning">Watchlist</span></td>
                    </tr>
                    <tr className="group hover:bg-background-light dark:hover:bg-background-dark transition-colors">
                      <td className="py-4 px-2 font-medium text-text-main dark:text-white">LN-2023-559</td>
                      <td className="py-4 px-2">
                        <div className="flex items-center gap-2">
                          <div className="size-6 rounded-full bg-cover bg-center" data-alt="Portrait of borrower" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuAJXguGKu6a1PUGaF6kLleQw4s3ISQHp4TbjssjZbP9ndf80JKW_RNgUImcO1mdOv9m_95iNnk9eCOpKJ4w5rZ2ZFm3ocS-rJDX_fYWOxbQMgSbi5K8eydguooP3rgaaY4AVpYB9n3nmgfUprlGq3N5H0qZOwdNbWFZVyqocl2j-FMq38Dtb4chfc1RTOu4a6mRdAf_xxSpTmJ6Gw0vPkfF574xJ2o3_B_JDjCxu_C05mE5Oho8wV4MM7U4kWtkFnbbg79gdXVI0sw")` }}></div>
                          <span className="text-text-main dark:text-white">Michael Chen</span>
                        </div>
                      </td>
                      <td className="py-4 px-2 text-text-secondary">$128,000</td>
                      <td className="py-4 px-2">
                        <div className="w-full bg-border-light dark:bg-border-dark rounded-full h-1.5 w-24">
                          <div className="bg-warning h-1.5 rounded-full" style={{ width: '58%' }}></div>
                        </div>
                      </td>
                      <td className="py-4 px-2 text-warning font-bold">58%</td>
                      <td className="py-4 px-2"><span className="px-2 py-1 rounded text-xs font-medium bg-warning/10 text-warning">Watchlist</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          {/*  Regional Heatmap Section  */}
          <div className="rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-6 shadow-sm mb-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
              <div>
                <h3 className="text-text-main dark:text-white text-lg font-bold leading-tight">Geographic Risk Distribution</h3>
                <p className="text-text-secondary text-sm mt-1">Concentration of high-risk loans by region</p>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 text-xs font-medium rounded-md bg-primary text-white">Heatmap</button>
                <button className="px-3 py-1.5 text-xs font-medium rounded-md text-text-secondary hover:bg-background-light dark:hover:bg-background-dark">List View</button>
              </div>
            </div>
            <div className="relative w-full h-80 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800">
              {/*  Abstract Map Placeholder  */}
              <img className="w-full h-full object-cover opacity-60 dark:opacity-40" data-alt="Abstract world map background with dark overlay" data-location="World Map" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYkXNHQ425PoqlSufARGVpPd_tYTAIxUOtckBLgd-9m-26HWjclV7x6ICKcT7ljzMlFhy7_ZWXmzwuXS9UOyLug66TELXOeKoyH2oBaNFUAxJWUGWYe5eD_Vs_8zCorfgf0iQFT5qlPevS6rqk8PBW1ENGFT8JWrjBdAlQ-DAIvK2DSoPJ7Sm12kOqPArmz50IOOZRopRs7tJ-8udqpxesGyCDa2FJXu11_hUweD2PUIhTSweUUnaL2KKpGlch54DR3AcxvtmQP2k" />
              {/*  Interactive Points  */}
              <div className="absolute top-[30%] left-[25%] size-4 rounded-full bg-danger border-2 border-white dark:border-surface-dark animate-pulse shadow-lg shadow-danger/50" title="High Risk Area: North America"></div>
              <div className="absolute top-[35%] left-[28%] size-2 rounded-full bg-danger border border-white dark:border-surface-dark"></div>
              <div className="absolute top-[40%] left-[48%] size-3 rounded-full bg-warning border-2 border-white dark:border-surface-dark shadow-lg shadow-warning/50" title="Moderate Risk Area: Europe"></div>
              <div className="absolute top-[60%] left-[75%] size-4 rounded-full bg-success border-2 border-white dark:border-surface-dark shadow-lg shadow-success/50" title="Low Risk Area: Australia"></div>
              {/*  Legend Overlay  */}
              <div className="absolute bottom-4 right-4 bg-surface-light dark:bg-surface-dark p-3 rounded-lg shadow-lg border border-border-light dark:border-border-dark text-xs">
                <div className="flex items-center gap-2 mb-1">
                  <span className="size-2 rounded-full bg-danger"></span>
                  <span className="text-text-main dark:text-white">High Risk (&gt;5%)</span>
                </div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="size-2 rounded-full bg-warning"></span>
                  <span className="text-text-main dark:text-white">Moderate (2-5%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-success"></span>
                  <span className="text-text-main dark:text-white">Low Risk (&lt;2%)</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}