import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display flex flex-col antialiased">
      {/*  Top Navigation  */}
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 py-3 lg:px-10 sticky top-0 z-50">
        <div className="flex items-center gap-3 text-slate-900 dark:text-white">
          <div className="size-8 flex items-center justify-center bg-primary/10 rounded-lg text-primary">
            <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>analytics</span>
          </div>
          <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">Loan Predictor</h2>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden sm:block text-sm text-slate-500 dark:text-slate-400 font-medium">Don't have an account?</span>
          <Link to="/register" className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-primary/10 hover:bg-primary/20 transition-colors text-primary text-sm font-bold leading-normal tracking-[0.015em]">
            <span className="truncate">Register</span>
          </Link>
        </div>
      </header>
      {/*  Main Content  */}
      <main className="flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-[480px] flex flex-col gap-6">
          {/*  Header Section  */}
          <div className="text-center space-y-2">
            <h1 className="text-slate-900 dark:text-white text-[32px] font-bold leading-tight tracking-tight">Welcome Back</h1>
            <p className="text-slate-500 dark:text-slate-400 text-base font-normal">Please sign in to access your loan dashboard.</p>
          </div>
          {/*  Login Card  */}
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
            <form className="flex flex-col gap-5">
              {/*  Email Input  */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-200" htmlFor="email">Email Address</label>
                <div className="relative">
                  <input className="w-full h-11 rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white px-4 text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-slate-400" id="email" placeholder="name@company.com" type="email" />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                    <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>mail</span>
                  </div>
                </div>
              </div>
              {/*  Password Input  */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-200" htmlFor="password">Password</label>
                  <Link to="#" className="text-xs font-semibold text-primary hover:text-primary/80 transition-colors" >Forgot Password?</Link>
                </div>
                <div className="relative">
                  <input className="w-full h-11 rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white px-4 text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-slate-400" id="password" placeholder="••••••••" type="password" />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 cursor-pointer hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
                    <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>visibility_off</span>
                  </div>
                </div>
              </div>
              {/*  Remember Me  */}
              <div className="flex items-center gap-2">
                <input className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary/20 cursor-pointer" id="remember" type="checkbox" />
                <label className="text-sm text-slate-600 dark:text-slate-300 cursor-pointer select-none" htmlFor="remember">Remember me for 30 days</label>
              </div>
              {/*  Submit Button  */}
              <Link to="/dashboard" className="mt-2 w-full h-11 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 group" type="button">
                <span>Sign In</span>
                <span className="material-symbols-outlined group-hover:translate-x-0.5 transition-transform" style={{ fontSize: '20px' }}>arrow_forward</span>
              </Link>
            </form>
            {/*  Divider  */}
            <div className="relative flex py-6 items-center">
              <div className="flex-grow border-t border-slate-200 dark:border-slate-700"></div>
              <span className="flex-shrink-0 mx-4 text-slate-400 text-xs font-semibold uppercase">Or continue with</span>
              <div className="flex-grow border-t border-slate-200 dark:border-slate-700"></div>
            </div>
            {/*  Social Login  */}
            <div className="grid grid-cols-2 gap-3">
              <Link to="#" className="flex items-center justify-center gap-2 h-10 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 text-sm font-semibold" type="button">
                <img alt="Google" className="w-5 h-5" data-alt="Google Logo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOeRTTfLdtLQ0VIK5hUGG4982LMaAUHpFC6a1vFnRis5Pq4-d0remfayxivBaiLM1iBH0lALVjT3YFdRzz-lo46DsqvEQuCeRXNk0POWX0FEyguI_YNwF975fTWsy55JPbbxw-Gh197q7g-eePvKvqkaW-RTMpBR7oAfxy26_MFFqmJKQhjPs845VEinpKEdPfREOEu6Co5uk9nwnGz0KEiXREILge8ui_XbROF0sfH22XxFgcLHBsGqCkx0k8YxN9gtVO2p7pmSk" />
                <span>Google</span>
              </Link>
              <Link to="#" className="flex items-center justify-center gap-2 h-10 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 text-sm font-semibold" type="button">
                <img alt="Microsoft" className="w-5 h-5" data-alt="Microsoft Logo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAt0BBofdLE5V0e9-ZFoDyUWE1GbETWfJWsaVQb9d0FTRrSuNqW9Y64prLONsCMIlDSlORluHbsuyrI5I-iAdwrZTYmIOlIEGfXByrlvm_36TGvehLFF9_qRoplSoOvoI9E4em_ArFkqxz3UJbkWKvfKGB8jtJY5o-DNkW-fWLcAw_4AHFwPOAhe_TQ9nwI07KhEOa8Vt2uNy1CqP5Vs33Zy43BYRJofdd9sce76vfT4T2eAfPwCn9KDVrUcYpHemT2bxxrWdkUPds" />
                <span>Microsoft</span>
              </Link>
            </div>
          </div>
          {/*  Footer Links  */}
          <div className="flex justify-center gap-6 text-sm text-slate-500 dark:text-slate-400">
            <Link to="#" className="hover:text-primary transition-colors" >Privacy Policy</Link>
            <Link to="#" className="hover:text-primary transition-colors" >Terms of Service</Link>
            <Link to="#" className="hover:text-primary transition-colors" >Help Center</Link>
          </div>
        </div>
      </main>
      {/*  Decorative Elements (Background)  */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        {/*  Abstract gradient blob  */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
      </div>
    </div>
  );
}