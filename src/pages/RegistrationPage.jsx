import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function RegistrationPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display flex flex-col antialiased">
      {/*  Header  */}
<header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-10 py-4 sticky top-0 z-50">
<div className="flex items-center gap-4 text-slate-900 dark:text-slate-100">
<div className="size-6 text-primary">
<span className="material-symbols-outlined !text-[28px]" data-icon="finance_chip">finance_chip</span>
</div>
<h2 className="text-xl font-bold leading-tight tracking-[-0.015em]">LoanPredict</h2>
</div>
<div className="flex flex-1 justify-end gap-8">
<div className="hidden md:flex items-center gap-9">
<Link to="/" className="text-sm font-medium leading-normal hover:text-primary transition-colors" >Home</Link>
<Link to="#" className="text-sm font-medium leading-normal hover:text-primary transition-colors" >About Us</Link>
<Link to="#" className="text-sm font-medium leading-normal hover:text-primary transition-colors" >Contact</Link>
</div>
<Link to="/dashboard" className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-6 bg-primary hover:bg-primary/90 transition-colors text-white text-sm font-bold leading-normal tracking-[0.015em]">
<span className="truncate">Login</span>
</Link>
</div>
</header>
{/*  Main Content  */}
<main className="flex-1 flex justify-center py-10 px-4 sm:px-6 lg:px-8">
<div className="flex flex-col w-full max-w-[960px] gap-8">
{/*  Hero Text  */}
<div className="flex flex-col gap-3 text-center md:text-left">
<h1 className="text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em] text-slate-900 dark:text-white">
                    Create your account
                </h1>
<p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal max-w-2xl">
                    Join LoanPredict today to manage your loans effectively. Secure, fast, and tailored to your financial needs.
                </p>
</div>
{/*  Registration Form Container  */}
<div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 md:p-8">
{/*  Account Type Selector  */}
<div className="flex flex-col gap-2 mb-8">
<span className="text-sm font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">I am a:</span>
<div className="flex h-12 w-full max-w-[480px] items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 p-1">
<label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-md px-2 transition-all has-[:checked]:bg-white dark:has-[:checked]:bg-slate-700 has-[:checked]:shadow-sm has-[:checked]:text-primary text-slate-500 dark:text-slate-400 text-sm font-bold leading-normal">
<span className="truncate">Borrower</span>
<input checked="" className="invisible w-0" name="account_type" type="radio" value="Borrower"/>
</label>
<label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-md px-2 transition-all has-[:checked]:bg-white dark:has-[:checked]:bg-slate-700 has-[:checked]:shadow-sm has-[:checked]:text-primary text-slate-500 dark:text-slate-400 text-sm font-bold leading-normal">
<span className="truncate">Banker</span>
<input className="invisible w-0" name="account_type" type="radio" value="Banker"/>
</label>
</div>
</div>
{/*  Form Fields  */}
<form className="flex flex-col gap-6" onsubmit="event.preventDefault();">
{/*  Name Row  */}
<div className="flex flex-col md:flex-row gap-6">
<label className="flex flex-col flex-1 gap-2">
<span className="text-slate-900 dark:text-slate-200 text-base font-medium">First Name</span>
<div className="relative">
<input className="form-input flex w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white h-12 px-4 focus:ring-2 focus:ring-primary/20 focus:border-primary placeholder:text-slate-400 dark:placeholder:text-slate-500 text-base transition-shadow" placeholder="Jane" type="text"/>
</div>
</label>
<label className="flex flex-col flex-1 gap-2">
<span className="text-slate-900 dark:text-slate-200 text-base font-medium">Last Name</span>
<div className="relative">
<input className="form-input flex w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white h-12 px-4 focus:ring-2 focus:ring-primary/20 focus:border-primary placeholder:text-slate-400 dark:placeholder:text-slate-500 text-base transition-shadow" placeholder="Doe" type="text"/>
</div>
</label>
</div>
{/*  Contact Row  */}
<div className="flex flex-col md:flex-row gap-6">
<label className="flex flex-col flex-1 gap-2">
<span className="text-slate-900 dark:text-slate-200 text-base font-medium">Email Address</span>
<div className="relative">
<span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" data-icon="mail">mail</span>
<input className="form-input flex w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white h-12 pl-11 pr-4 focus:ring-2 focus:ring-primary/20 focus:border-primary placeholder:text-slate-400 dark:placeholder:text-slate-500 text-base transition-shadow" placeholder="jane.doe@example.com" type="email"/>
</div>
</label>
<label className="flex flex-col flex-1 gap-2">
<span className="text-slate-900 dark:text-slate-200 text-base font-medium">Phone Number</span>
<div className="relative">
<span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" data-icon="call">call</span>
<input className="form-input flex w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white h-12 pl-11 pr-4 focus:ring-2 focus:ring-primary/20 focus:border-primary placeholder:text-slate-400 dark:placeholder:text-slate-500 text-base transition-shadow" placeholder="+1 (555) 000-0000" type="tel"/>
</div>
</label>
</div>
{/*  Password Row  */}
<div className="flex flex-col md:flex-row gap-6">
<label className="flex flex-col flex-1 gap-2">
<span className="text-slate-900 dark:text-slate-200 text-base font-medium">Password</span>
<div className="relative">
<span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" data-icon="lock">lock</span>
<input className="form-input flex w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white h-12 pl-11 pr-4 focus:ring-2 focus:ring-primary/20 focus:border-primary placeholder:text-slate-400 dark:placeholder:text-slate-500 text-base transition-shadow" placeholder="••••••••" type="password"/>
</div>
</label>
<label className="flex flex-col flex-1 gap-2">
<span className="text-slate-900 dark:text-slate-200 text-base font-medium">Confirm Password</span>
<div className="relative">
<span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" data-icon="lock_reset">lock_reset</span>
<input className="form-input flex w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white h-12 pl-11 pr-4 focus:ring-2 focus:ring-primary/20 focus:border-primary placeholder:text-slate-400 dark:placeholder:text-slate-500 text-base transition-shadow" placeholder="••••••••" type="password"/>
</div>
</label>
</div>
{/*  Terms & Submit  */}
<div className="flex flex-col gap-6 mt-4">
<label className="flex items-start gap-3 cursor-pointer group">
<input className="form-checkbox rounded border-slate-300 dark:border-slate-600 text-primary focus:ring-primary dark:bg-slate-800 mt-1 h-4 w-4" type="checkbox"/>
<span className="text-sm text-slate-600 dark:text-slate-400">
                                I agree to the <Link to="#" className="text-primary hover:underline font-medium" >Terms of Service</Link> and <Link to="#" className="text-primary hover:underline font-medium" >Privacy Policy</Link>.
                            </span>
</label>
<Link to="/dashboard" className="flex w-full md:w-auto md:self-start min-w-[200px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-8 bg-primary hover:bg-primary/90 transition-all text-white text-base font-bold shadow-md shadow-primary/20" type="submit">
                            Create Account
                        </Link>
</div>
</form>
<div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 text-center md:text-left">
<p className="text-slate-600 dark:text-slate-400 text-sm">
                        Already have an account? 
                        <Link to="/" className="text-primary font-bold hover:underline" >Log in</Link>
</p>
</div>
</div>
</div>
</main>
{/*  Footer Simple  */}
<footer className="py-6 text-center text-slate-400 text-sm">
<p>© 2023 LoanPredict. All rights reserved.</p>
</footer>
    </div>
  );
}