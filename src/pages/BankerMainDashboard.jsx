import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function BankerMainDashboard() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display flex flex-col antialiased">
      <div className="relative flex h-screen w-full overflow-hidden">
        {/*  Sidebar  */}
        <aside className="flex w-64 flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-all duration-300">
          <div className="flex h-16 items-center gap-3 px-6 border-b border-slate-100 dark:border-slate-800">
            <div className="bg-primary/10 rounded-full p-1.5">
              <span className="material-symbols-outlined text-primary" style={{ fontSize: '24px' }}>account_balance</span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-slate-900 dark:text-white text-base font-bold leading-none">SecureBank</h1>
              <p className="text-slate-500 dark:text-slate-400 text-xs font-normal mt-1">Banker Portal</p>
            </div>
          </div>
          <div className="flex flex-1 flex-col justify-between overflow-y-auto px-4 py-6">
            <nav className="flex flex-col gap-2">
              <Link to="/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary/10 text-primary" >
                <span className="material-symbols-outlined fill-1" style={{ fontSize: '20px' }}>dashboard</span>
                <p className="text-sm font-semibold">Dashboard</p>
              </Link>
              <div className="pt-4 pb-2 px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Lending</div>
              <Link to="/applications-review" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors" >
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>description</span>
                <p className="text-sm font-medium">Loan Applications</p>
                <span className="ml-auto bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 text-xs font-bold px-2 py-0.5 rounded-full">12</span>
              </Link>
              <Link to="/kyc" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors" >
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>verified_user</span>
                <p className="text-sm font-medium">KYC Reviews</p>
              </Link>
              <Link to="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors" >
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>check_circle</span>
                <p className="text-sm font-medium">Approvals</p>
              </Link>
              <div className="pt-4 pb-2 px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Management</div>
              <Link to="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors" >
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>group</span>
                <p className="text-sm font-medium">Customers</p>
              </Link>
              <Link to="/analysis-report" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors" >
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>analytics</span>
                <p className="text-sm font-medium">Reports</p>
              </Link>
            </nav>
            <div className="flex flex-col gap-2 border-t border-slate-100 dark:border-slate-800 pt-4">
              <Link to="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors" >
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>settings</span>
                <p className="text-sm font-medium">Settings</p>
              </Link>
              <Link to="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors" >
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>help</span>
                <p className="text-sm font-medium">Support</p>
              </Link>
            </div>
          </div>
        </aside>
        {/*  Main Content  */}
        <main className="flex-1 flex flex-col h-full overflow-hidden bg-background-light dark:bg-background-dark">
          {/*  Header  */}
          <header className="flex h-16 items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-8">
            <div className="flex items-center gap-4">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Overview</h2>
            </div>
            <div className="flex items-center gap-6">
              {/*  Search  */}
              <div className="hidden md:flex relative w-64">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 material-symbols-outlined" style={{ fontSize: '20px' }}>search</span>
                <input className="w-full h-10 pl-10 pr-4 rounded-lg bg-slate-50 dark:bg-slate-800 border-none text-sm focus:ring-2 focus:ring-primary/50 text-slate-900 dark:text-slate-100 placeholder-slate-400" placeholder="Search loans, clients..." type="text" />
              </div>
              {/*  Actions  */}
              <div className="flex items-center gap-2">
                <Link to="#" className="relative p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 rounded-lg transition-colors">
                  <span className="material-symbols-outlined" style={{ fontSize: '22px' }}>notifications</span>
                  <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 border-2 border-white dark:border-slate-900"></span>
                </Link>
                <button className="p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 rounded-lg transition-colors">
                  <span className="material-symbols-outlined" style={{ fontSize: '22px' }}>mail</span>
                </button>
              </div>
              {/*  Profile  */}
              <div className="h-8 w-px bg-slate-200 dark:bg-slate-700"></div>
              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Alex Morgan</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Senior Loan Officer</p>
                </div>
                <div className="h-10 w-10 rounded-full bg-slate-200 bg-cover bg-center border-2 border-white dark:border-slate-700 shadow-sm" data-alt="Portrait of Alex Morgan, senior loan officer" style={{ backgroundImage: `url("https://placehold.co/100x100")` }}></div>
              </div>
            </div>
          </header>
          {/*  Scrollable Content  */}
          <div className="flex-1 overflow-y-auto p-8">
            <div className="max-w-7xl mx-auto space-y-8">
              {/*  Welcome Section  */}
              <div className="flex justify-between items-end">
                <div>
                  <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Good Morning, Alex</h1>
                  <p className="text-slate-500 dark:text-slate-400 mt-1">Here's what's happening with your loan portfolio today.</p>
                </div>
                <div className="flex gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                    <span className="material-symbols-outlined text-slate-500" style={{ fontSize: '18px' }}>download</span>
                    Export Report
                  </button>
                  <Link to="/loan-application"  className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg text-sm font-semibold transition-colors shadow-sm shadow-primary/30">
                    <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>add</span>
                    New Application
                  </Link>
                </div>
              </div>
              {/*  Stats Cards  */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/*  Active Loans  */}
                <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden group">
                  <div className="absolute right-0 top-0 h-24 w-24 bg-primary/5 rounded-full -mr-6 -mt-6 group-hover:scale-110 transition-transform duration-500"></div>
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-2 bg-primary/10 rounded-lg text-primary">
                        <span className="material-symbols-outlined">monetization_on</span>
                      </div>
                      <span className="flex items-center text-emerald-600 text-xs font-bold bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-full">
                        +12% <span className="material-symbols-outlined ml-1" style={{ fontSize: '14px' }}>trending_up</span>
                      </span>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Total Active Loans</p>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">1,245</h3>
                    <p className="text-xs text-slate-400 mt-2">Volume: $45.2M</p>
                  </div>
                </div>
                {/*  Monthly Default Rate  */}
                <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden group">
                  <div className="absolute right-0 top-0 h-24 w-24 bg-red-50 dark:bg-red-900/10 rounded-full -mr-6 -mt-6 group-hover:scale-110 transition-transform duration-500"></div>
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-2 bg-red-50 dark:bg-red-900/20 rounded-lg text-red-500">
                        <span className="material-symbols-outlined">warning</span>
                      </div>
                      <span className="flex items-center text-emerald-600 text-xs font-bold bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-full">
                        -0.5% <span className="material-symbols-outlined ml-1" style={{ fontSize: '14px' }}>trending_down</span>
                      </span>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Monthly Default Rate</p>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">2.4%</h3>
                    <p className="text-xs text-slate-400 mt-2">Below industry avg (3.1%)</p>
                  </div>
                </div>
                {/*  Pending Applications  */}
                <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden group">
                  <div className="absolute right-0 top-0 h-24 w-24 bg-orange-50 dark:bg-orange-900/10 rounded-full -mr-6 -mt-6 group-hover:scale-110 transition-transform duration-500"></div>
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-2 bg-orange-50 dark:bg-orange-900/20 rounded-lg text-orange-500">
                        <span className="material-symbols-outlined">pending_actions</span>
                      </div>
                      <span className="flex items-center text-orange-600 text-xs font-bold bg-orange-50 dark:bg-orange-900/20 px-2 py-1 rounded-full">
                        8 Urgent
                      </span>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Pending Applications</p>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">38</h3>
                    <div className="flex gap-2 mt-3">
                      <Link to="/applications-review" className="text-xs font-semibold text-primary hover:underline" >View Queue -&gt;</Link>
                    </div>
                  </div>
                </div>
              </div>
              {/*  Main Charts Area  */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/*  Chart Section  */}
                <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">Default Rate Trend</h3>
                      <p className="text-sm text-slate-500">Last 6 Months performance analysis</p>
                    </div>
                    <select className="bg-slate-50 dark:bg-slate-800 border-none text-sm rounded-lg px-3 py-2 text-slate-600 dark:text-slate-300 font-medium cursor-pointer focus:ring-0">
                      <option>Last 6 Months</option>
                      <option>Last Year</option>
                      <option>All Time</option>
                    </select>
                  </div>
                  {/*  Graph Visualization (SVG)  */}
                  <div className="relative h-64 w-full">
                    <svg className="w-full h-full" preserveaspectratio="none" viewbox="0 0 800 300">
                      {/*  Grid Lines  */}
                      <line className="dark:stroke-slate-800" stroke="#e2e8f0" stroke-dasharray="4 4" stroke-width="1" x1="0" x2="800" y1="250" y2="250"></line>
                      <line className="dark:stroke-slate-800" stroke="#e2e8f0" stroke-dasharray="4 4" stroke-width="1" x1="0" x2="800" y1="190" y2="190"></line>
                      <line className="dark:stroke-slate-800" stroke="#e2e8f0" stroke-dasharray="4 4" stroke-width="1" x1="0" x2="800" y1="130" y2="130"></line>
                      <line className="dark:stroke-slate-800" stroke="#e2e8f0" stroke-dasharray="4 4" stroke-width="1" x1="0" x2="800" y1="70" y2="70"></line>
                      {/*  Area Fill  */}
                      <defs>
                        <lineargradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0%" stop-color="#137fec" stop-opacity="0.2"></stop>
                          <stop offset="100%" stop-color="#137fec" stop-opacity="0"></stop>
                        </lineargradient>
                      </defs>
                      <path d="M0,220 C100,220 150,150 200,160 C250,170 300,200 400,180 C500,160 550,100 650,110 C720,117 750,140 800,130 V300 H0 Z" fill="url(#chartGradient)"></path>
                      {/*  Line  */}
                      <path d="M0,220 C100,220 150,150 200,160 C250,170 300,200 400,180 C500,160 550,100 650,110 C720,117 750,140 800,130" fill="none" stroke="#137fec" stroke-linecap="round" stroke-width="3"></path>
                      {/*  Points  */}
                      <circle className="fill-white stroke-primary stroke-2" cx="200" cy="160" r="4"></circle>
                      <circle className="fill-white stroke-primary stroke-2" cx="400" cy="180" r="4"></circle>
                      <circle className="fill-white stroke-primary stroke-2" cx="650" cy="110" r="4"></circle>
                    </svg>
                    {/*  X Axis Labels  */}
                    <div className="flex justify-between mt-2 text-xs text-slate-400 font-medium px-2">
                      <span>Aug</span>
                      <span>Sep</span>
                      <span>Oct</span>
                      <span>Nov</span>
                      <span>Dec</span>
                      <span>Jan</span>
                    </div>
                  </div>
                </div>
                {/*  Quick Actions / Mini List  */}
                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 flex flex-col">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Quick Tasks</h3>
                  <div className="flex-1 flex flex-col gap-4">
                    <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 bg-blue-100 dark:bg-blue-900/30 rounded text-blue-600 dark:text-blue-400">
                            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>verified_user</span>
                          </div>
                          <span className="font-semibold text-sm">KYC Reviews</span>
                        </div>
                        <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 rounded-full dark:bg-blue-900/50 dark:text-blue-300">5 New</span>
                      </div>
                      <p className="text-xs text-slate-500 mb-3">Verify identity documents for high-value loan applicants.</p>
                      <Link to="/applications-review" className="w-full py-1.5 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/20 dark:hover:bg-blue-900/40 rounded transition-colors">Start Review</Link>
                    </div>
                    <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 bg-emerald-100 dark:bg-emerald-900/30 rounded text-emerald-600 dark:text-emerald-400">
                            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>check_circle</span>
                          </div>
                          <span className="font-semibold text-sm">Approvals</span>
                        </div>
                        <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-0.5 rounded-full dark:bg-emerald-900/50 dark:text-emerald-300">3 Pending</span>
                      </div>
                      <p className="text-xs text-slate-500 mb-3">Final approval needed for loans &gt;$50k.</p>
                      <button className="w-full py-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-900/20 dark:hover:bg-emerald-900/40 rounded transition-colors">Review Approvals</button>
                    </div>
                  </div>
                </div>
              </div>
              {/*  Recent Activity Table  */}
              <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Applications</h3>
                  <Link to="/applications-review" className="text-sm font-semibold text-primary hover:text-primary/80" >View All</Link>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm text-slate-600 dark:text-slate-400">
                    <thead className="bg-slate-50 dark:bg-slate-800 text-xs uppercase font-semibold text-slate-500">
                      <tr>
                        <th className="px-6 py-4">Applicant</th>
                        <th className="px-6 py-4">Loan Type</th>
                        <th className="px-6 py-4">Amount</th>
                        <th className="px-6 py-4">Risk Score</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full bg-slate-200 bg-cover bg-center" data-alt="Portrait of Sarah Jenkins" style={{ backgroundImage: `url("https://placehold.co/100x100")` }}></div>
                            <div>
                              <p className="font-bold text-slate-900 dark:text-white">Sarah Jenkins</p>
                              <p className="text-xs text-slate-500">ID: #L-2023-001</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">Home Mortgage</td>
                        <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">$450,000</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-16 bg-slate-200 rounded-full overflow-hidden">
                              <div className="h-full bg-emerald-500 w-[85%]"></div>
                            </div>
                            <span className="text-xs font-medium text-emerald-600">Low</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400">
                            In Review
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <Link to="#" className="text-slate-400 hover:text-primary transition-colors">
                            <span className="material-symbols-outlined">more_vert</span>
                          </Link>
                        </td>
                      </tr>
                      <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full bg-slate-200 bg-cover bg-center" data-alt="Portrait of Michael Ross" style={{ backgroundImage: `url("https://placehold.co/100x100")` }}></div>
                            <div>
                              <p className="font-bold text-slate-900 dark:text-white">Michael Ross</p>
                              <p className="text-xs text-slate-500">ID: #L-2023-045</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">Personal Loan</td>
                        <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">$15,000</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-16 bg-slate-200 rounded-full overflow-hidden">
                              <div className="h-full bg-orange-500 w-[45%]"></div>
                            </div>
                            <span className="text-xs font-medium text-orange-600">Medium</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
                            Processing
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="text-slate-400 hover:text-primary transition-colors">
                            <span className="material-symbols-outlined">more_vert</span>
                          </button>
                        </td>
                      </tr>
                      <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full bg-slate-200 bg-cover bg-center" data-alt="Portrait of Emma Wilson" style={{ backgroundImage: `url("https://placehold.co/100x100")` }}></div>
                            <div>
                              <p className="font-bold text-slate-900 dark:text-white">Emma Wilson</p>
                              <p className="text-xs text-slate-500">ID: #L-2023-089</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">Small Business</td>
                        <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">$85,000</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-16 bg-slate-200 rounded-full overflow-hidden">
                              <div className="h-full bg-red-500 w-[20%]"></div>
                            </div>
                            <span className="text-xs font-medium text-red-600">High</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400">
                            Flagged
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="text-slate-400 hover:text-primary transition-colors">
                            <span className="material-symbols-outlined">more_vert</span>
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}