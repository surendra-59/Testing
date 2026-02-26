import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function UserKYCVerification() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display flex flex-col antialiased">
      <div className="layout-container flex h-full grow flex-col">
        {/*  Header  */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 bg-white dark:bg-[#15202b] px-10 py-3 sticky top-0 z-50">
          <div className="flex items-center gap-4">
            <div className="size-8 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-3xl">account_balance</span>
            </div>
            <h2 className="text-slate-900 dark:text-white text-xl font-bold leading-tight tracking-tight">LoanPredict</h2>
          </div>
          <div className="flex flex-1 justify-end gap-8">
            <nav className="flex items-center gap-9 hidden md:flex">
              <Link to="/dashboard" className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary text-sm font-medium leading-normal transition-colors" >Dashboard</Link>
              <Link to="#" className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary text-sm font-medium leading-normal transition-colors" >My Loans</Link>
              <Link to="#" className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary text-sm font-medium leading-normal transition-colors" >Profile</Link>
            </nav>
            <div className="flex items-center gap-4">
              <div className="size-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden relative" data-alt="User profile avatar placeholder">
                <span className="material-symbols-outlined absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500">person</span>
              </div>
              <Link to="#" className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-primary hover:bg-blue-600 text-white text-sm font-bold leading-normal transition-colors">
                <span className="truncate">Log Out</span>
              </Link>
            </div>
          </div>
        </header>
        {/*  Main Content Area  */}
        <main className="flex-1 flex justify-center py-8 px-4 sm:px-6 lg:px-8">
          <div className="w-full max-w-[960px] flex flex-col gap-6">
            {/*  Breadcrumb & Title  */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <Link to="/" className="hover:text-primary transition-colors" >Home</Link>
                <span className="material-symbols-outlined text-xs">chevron_right</span>
                <Link to="#" className="hover:text-primary transition-colors" >Loan Application</Link>
                <span className="material-symbols-outlined text-xs">chevron_right</span>
                <span className="text-slate-900 dark:text-slate-100 font-medium">KYC Verification</span>
              </div>
              <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-2">Identity Verification</h1>
              <p className="text-slate-500 dark:text-slate-400">Complete the steps below to verify your identity and proceed with your loan application.</p>
            </div>
            {/*  Progress Stepper  */}
            <div className="w-full bg-white dark:bg-[#15202b] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-primary">Step 1 of 3</span>
                <span className="text-sm font-medium text-slate-500 dark:text-slate-400">33% Completed</span>
              </div>
              <div className="h-2 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: '33%' }}></div>
              </div>
              <div className="grid grid-cols-3 mt-4 text-center">
                <div className="flex flex-col items-center gap-1">
                  <div className="flex items-center justify-center size-8 rounded-full bg-primary text-white text-sm font-bold">1</div>
                  <span className="text-xs font-semibold text-primary">Identity</span>
                </div>
                <div className="flex flex-col items-center gap-1 opacity-50">
                  <div className="flex items-center justify-center size-8 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400 text-sm font-bold">2</div>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Address</span>
                </div>
                <div className="flex flex-col items-center gap-1 opacity-50">
                  <div className="flex items-center justify-center size-8 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400 text-sm font-bold">3</div>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Review</span>
                </div>
              </div>
            </div>
            {/*  Form Section  */}
            <div className="bg-white dark:bg-[#15202b] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-8">
              <form className="flex flex-col gap-8" onsubmit="event.preventDefault();">
                {/*  Personal Details  */}
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">badge</span>
                    Personal Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <label className="flex flex-col gap-2">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Full Legal Name</span>
                      <input className="form-input w-full rounded-lg border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-primary focus:ring-primary h-12" placeholder="As shown on ID" type="text" />
                    </label>
                    <label className="flex flex-col gap-2">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Date of Birth</span>
                      <input className="form-input w-full rounded-lg border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-primary focus:ring-primary h-12" type="date" />
                    </label>
                    <label className="flex flex-col gap-2">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Government ID Number</span>
                      <input className="form-input w-full rounded-lg border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-primary focus:ring-primary h-12" placeholder="e.g. A12345678" type="text" />
                    </label>
                    <label className="flex flex-col gap-2">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Issuing Country</span>
                      <select className="form-select w-full rounded-lg border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:border-primary focus:ring-primary h-12">
                        <option>Select Country</option>
                        <option>United States</option>
                        <option>Canada</option>
                        <option>United Kingdom</option>
                        <option>Australia</option>
                      </select>
                    </label>
                  </div>
                </div>
                <hr className="border-slate-100 dark:border-slate-800" />
                {/*  Document Upload  */}
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">cloud_upload</span>
                    Document Upload
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Please upload a clear color scan of your government-issued ID (Driver's License, Passport, or National ID).</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/*  Front Side Upload  */}
                    <div className="relative group">
                      <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-xl cursor-pointer bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-primary dark:hover:border-primary transition-all" htmlFor="front-id">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <span className="material-symbols-outlined text-4xl text-slate-400 mb-2 group-hover:text-primary transition-colors">id_card</span>
                          <p className="mb-2 text-sm text-slate-500 dark:text-slate-400"><span className="font-semibold text-primary">Click to upload</span> Front Side</p>
                          <p className="text-xs text-slate-400 dark:text-slate-500">SVG, PNG, JPG or PDF (MAX. 5MB)</p>
                        </div>
                        <input className="hidden" id="front-id" type="file" />
                      </label>
                    </div>
                    {/*  Back Side Upload  */}
                    <div className="relative group">
                      <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-xl cursor-pointer bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-primary dark:hover:border-primary transition-all" htmlFor="back-id">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <span className="material-symbols-outlined text-4xl text-slate-400 mb-2 group-hover:text-primary transition-colors">branding_watermark</span>
                          <p className="mb-2 text-sm text-slate-500 dark:text-slate-400"><span className="font-semibold text-primary">Click to upload</span> Back Side</p>
                          <p className="text-xs text-slate-400 dark:text-slate-500">SVG, PNG, JPG or PDF (MAX. 5MB)</p>
                        </div>
                        <input className="hidden" id="back-id" type="file" />
                      </label>
                    </div>
                  </div>
                </div>
                <hr className="border-slate-100 dark:border-slate-800" />
                {/*  Declaration  */}
                <div className="bg-primary/5 dark:bg-primary/10 p-5 rounded-lg border border-primary/20">
                  <div className="flex items-start gap-3">
                    <div className="flex h-6 items-center">
                      <input className="h-5 w-5 rounded border-slate-300 dark:border-slate-600 text-primary focus:ring-primary bg-white dark:bg-slate-800" id="declaration" type="checkbox" />
                    </div>
                    <div className="text-sm">
                      <label className="font-medium text-slate-900 dark:text-white" htmlFor="declaration">I declare that the information provided is accurate.</label>
                      <p className="text-slate-500 dark:text-slate-400 mt-1">I understand that any false information may lead to the rejection of my loan application and potential legal consequences. I authorize LoanPredict to verify my identity against the documents provided.</p>
                    </div>
                  </div>
                </div>
                {/*  Action Buttons  */}
                <div className="flex items-center justify-between pt-4">
                  <Link to="#" className="px-6 py-3 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors" type="button">
                    Save for Later
                  </Link>
                  <Link to="#" className="px-8 py-3 rounded-lg bg-primary hover:bg-blue-600 text-white font-bold shadow-md shadow-blue-500/20 transition-all flex items-center gap-2" type="submit">
                    Next Step
                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </Link>
                </div>
              </form>
            </div>
            {/*  Footer/Help Info  */}
            <div className="flex justify-center text-center pb-8">
              <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md">
                Your data is encrypted and secure. We comply with all banking regulations regarding data privacy.
                <Link to="#" className="text-primary hover:underline" >Privacy Policy</Link>
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}