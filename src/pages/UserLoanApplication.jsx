import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function UserLoanApplication() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display flex flex-col antialiased">
      <div className="flex min-h-screen w-full flex-row">
        {/*  Sidebar  */}
        <aside className="w-80 min-w-[320px] bg-white dark:bg-[#1a2632] border-r border-slate-200 dark:border-slate-800 flex flex-col h-screen fixed left-0 top-0 z-10 overflow-y-auto">
          <div className="p-6 flex flex-col h-full justify-between">
            <div className="flex flex-col gap-8">
              {/*  User Profile Header  */}
              <div className="flex gap-3 items-center">
                <div className="bg-center bg-no-repeat bg-cover rounded-full h-12 w-12 border-2 border-slate-100 dark:border-slate-700 shadow-sm" data-alt="User profile picture" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuD_TKBfyoVsogsZGGN8kXvIi8S8IWtvxn9V2SKUy4rreqL1Bh-fZZhRk7O7QZKeZfc1ah-eSSHEoCQr23Oa1xxTPrUh009JcmwauC37Sdsx2LVP6nVOahkxacWnBquhvdaHQe2nXDFMAnJHdaf5E7KWW-SwaGwjS9sc6Xs3gCg-JJt2i5e-P5__TkB9IRS_yqX4y6MGv0wnxkvzQxzYrqRLeA1ZHLx_UNzvUZIqwqU5rq8teOijb20YH6aW4Fh5sIWEwqihFuTg_Dw")` }}></div>
                <div className="flex flex-col">
                  <h1 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight">Loan Predictor</h1>
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">User Dashboard</p>
                </div>
              </div>
              {/*  Navigation  */}
              <nav className="flex flex-col gap-2">
                <Link to="/loan-application" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/10 dark:bg-primary/20 transition-colors group" >
                  <span className="material-symbols-outlined text-primary" style={{ fontSize: '24px' }}>description</span>
                  <p className="text-primary font-semibold text-sm">Apply Loan</p>
                </Link>
                <Link to="/kyc" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group" >
                  <span className="material-symbols-outlined text-slate-500 dark:text-slate-400 group-hover:text-primary transition-colors" style={{ fontSize: '24px' }}>verified_user</span>
                  <p className="text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white font-medium text-sm">KYC Status</p>
                </Link>
                <Link to="/loan-prediction" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group" >
                  <span className="material-symbols-outlined text-slate-500 dark:text-slate-400 group-hover:text-primary transition-colors" style={{ fontSize: '24px' }}>monitoring</span>
                  <p className="text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white font-medium text-sm">My Predictions</p>
                </Link>
                <Link to="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group" >
                  <span className="material-symbols-outlined text-slate-500 dark:text-slate-400 group-hover:text-primary transition-colors" style={{ fontSize: '24px' }}>person</span>
                  <p className="text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white font-medium text-sm">Profile</p>
                </Link>
              </nav>
            </div>
            {/*  Bottom Action  */}
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
              <Link to="/loan-prediction" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 w-full transition-colors group">
                <span className="material-symbols-outlined text-slate-400 group-hover:text-red-500" style={{ fontSize: '24px' }}>logout</span>
                <p className="text-slate-500 group-hover:text-red-600 font-medium text-sm">Sign Out</p>
              </Link>
            </div>
          </div>
        </aside>
        {/*  Main Content  */}
        <main className="flex-1 ml-80 min-h-screen">
          <div className="max-w-5xl mx-auto px-8 py-10">
            {/*  Header Section  */}
            <div className="flex flex-col gap-2 mb-10">
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">Apply for a Loan</h2>
              <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl">Complete the form below to get an instant loan prediction based on your credit profile.</p>
            </div>
            {/*  Form Container  */}
            <form className="bg-white dark:bg-[#1a2632] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
              {/*  Section 1: Personal Information  */}
              <div className="p-8 border-b border-slate-100 dark:border-slate-700/50">
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>badge</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Personal Information</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Age</label>
                    <input className="w-full h-12 px-4 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary placeholder:text-slate-400 transition-all outline-none" placeholder="e.g. 34" type="number" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Number of Dependents</label>
                    <div className="relative">
                      <input className="w-full h-12 px-4 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary placeholder:text-slate-400 transition-all outline-none" placeholder="e.g. 2" type="number" />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 material-symbols-outlined" style={{ fontSize: '20px' }}>family_restroom</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Marital Status</label>
                    <select className="w-full h-12 px-4 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none appearance-none">
                      <option disabled="" selected="" value="">Select status</option>
                      <option value="single">Single</option>
                      <option value="married">Married</option>
                      <option value="divorced">Divorced</option>
                      <option value="widowed">Widowed</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Education Level</label>
                    <select className="w-full h-12 px-4 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none appearance-none">
                      <option disabled="" selected="" value="">Select education</option>
                      <option value="high_school">High School</option>
                      <option value="bachelors">Bachelor's Degree</option>
                      <option value="masters">Master's Degree</option>
                      <option value="phd">PhD</option>
                    </select>
                  </div>
                </div>
              </div>
              {/*  Section 2: Financial Details  */}
              <div className="p-8 border-b border-slate-100 dark:border-slate-700/50 bg-slate-50/50 dark:bg-slate-800/20">
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-8 w-8 rounded-lg bg-green-500/10 flex items-center justify-center text-green-600">
                    <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>account_balance_wallet</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Financial Details</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Annual Income ($)</label>
                    <input className="w-full h-12 px-4 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary placeholder:text-slate-400 transition-all outline-none" placeholder="e.g. 85000" type="number" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Employment Type</label>
                    <select className="w-full h-12 px-4 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none appearance-none">
                      <option disabled="" selected="" value="">Select employment</option>
                      <option value="full_time">Full-time</option>
                      <option value="part_time">Part-time</option>
                      <option value="self_employed">Self-employed</option>
                      <option value="unemployed">Unemployed</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Months Employed</label>
                    <input className="w-full h-12 px-4 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary placeholder:text-slate-400 transition-all outline-none" placeholder="e.g. 36" type="number" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Do you have a Mortgage?</label>
                    <div className="flex gap-4 h-12 items-center">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input className="w-5 h-5 text-primary border-slate-300 focus:ring-primary" name="mortgage" type="radio" value="yes" />
                        <span className="text-slate-700 dark:text-slate-300">Yes</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input checked="" className="w-5 h-5 text-primary border-slate-300 focus:ring-primary" name="mortgage" type="radio" value="no" />
                        <span className="text-slate-700 dark:text-slate-300">No</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
              {/*  Section 3: Loan Configuration  */}
              <div className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-8 w-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-600">
                    <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>payments</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Loan Configuration</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className="flex flex-col gap-2 col-span-1 md:col-span-3">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Requested Loan Amount</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                      <input className="w-full h-14 pl-8 pr-4 text-xl font-bold rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary placeholder:text-slate-300 transition-all outline-none" placeholder="50,000" type="number" />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Loan Term (Months)</label>
                    <select className="w-full h-12 px-4 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none">
                      <option>12 Months</option>
                      <option>24 Months</option>
                      <option>36 Months</option>
                      <option>48 Months</option>
                      <option>60 Months</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Interest Rate (%)</label>
                    <input className="w-full h-12 px-4 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary placeholder:text-slate-400 transition-all outline-none" placeholder="e.g. 5.5" step="0.1" type="number" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Credit Score</label>
                    <input className="w-full h-12 px-4 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary placeholder:text-slate-400 transition-all outline-none" placeholder="e.g. 750" type="number" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Debt-to-Income (DTI) Ratio</label>
                    <input className="w-full h-12 px-4 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary placeholder:text-slate-400 transition-all outline-none" placeholder="e.g. 0.35" step="0.01" type="number" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Has Cosigner?</label>
                    <div className="flex gap-4 h-12 items-center">
                      <label className="flex items-center gap-2 cursor-pointer bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 w-full hover:border-primary dark:hover:border-primary transition-colors">
                        <input className="w-4 h-4 text-primary border-slate-300 focus:ring-primary" name="cosigner" type="radio" value="yes" />
                        <span className="text-slate-700 dark:text-slate-300 font-medium">Yes</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 w-full hover:border-primary dark:hover:border-primary transition-colors">
                        <input checked="" className="w-4 h-4 text-primary border-slate-300 focus:ring-primary" name="cosigner" type="radio" value="no" />
                        <span className="text-slate-700 dark:text-slate-300 font-medium">No</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
              {/*  Footer / Submit  */}
              <div className="px-8 py-6 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-4">
                <Link to="#" className="px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors" type="button">
                  Save Draft
                </Link>
                <Link to="/loan-prediction" className="px-8 py-3 rounded-xl bg-primary hover:bg-blue-600 text-white font-bold shadow-lg shadow-blue-500/20 transition-all flex items-center gap-2" type="button">
                  <span>Submit Application</span>
                  <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>arrow_forward</span>
                </Link>
              </div>
            </form>
            <div className="mt-8 text-center">
              <p className="text-slate-400 text-sm">By submitting this form, you agree to our Terms of Service and Privacy Policy regarding credit checks.</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}