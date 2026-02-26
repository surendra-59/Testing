import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function BankerApplicationReview() {
    const navigate = useNavigate();
    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display flex flex-col antialiased">
            <div className="flex h-screen w-full overflow-hidden bg-background-light">
                {/*  Sidebar  */}
                <div className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 h-full justify-between p-4">
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-3 px-2 py-2">
                            <div className="bg-center bg-no-repeat bg-cover rounded-full h-10 w-10 bg-primary/10 flex items-center justify-center text-primary" data-alt="LoanWise Logo">
                                <span className="material-symbols-outlined text-2xl">account_balance</span>
                            </div>
                            <div className="flex flex-col">
                                <h1 className="text-slate-900 text-base font-bold leading-normal">LoanWise</h1>
                                <p className="text-slate-500 text-xs font-normal leading-normal">Banker Portal</p>
                            </div>
                        </div>
                        <div className="flex flex-col gap-1 mt-4">
                            <Link to="/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-primary transition-colors group" >
                                <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors">dashboard</span>
                                <span className="text-sm font-medium">Dashboard</span>
                            </Link>
                            <Link to="/applications-review" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary/10 text-primary" >
                                <span className="material-symbols-outlined fill-1">description</span>
                                <span className="text-sm font-medium">Applications</span>
                            </Link>
                            <Link to="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-primary transition-colors group" >
                                <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors">group</span>
                                <span className="text-sm font-medium">Customers</span>
                            </Link>
                            <Link to="/analysis-report" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-primary transition-colors group" >
                                <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors">bar_chart</span>
                                <span className="text-sm font-medium">Reports</span>
                            </Link>
                        </div>
                    </div>
                    <div className="flex flex-col gap-2">
                        <Link to="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-primary transition-colors group" >
                            <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors">settings</span>
                            <span className="text-sm font-medium">Settings</span>
                        </Link>
                        <div className="flex items-center gap-3 px-3 py-4 border-t border-slate-100 mt-2">
                            <div className="h-8 w-8 rounded-full bg-slate-200 bg-cover bg-center" data-alt="Banker Profile Picture" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuCgLrfQ9yahQROXfhku3DeCLrlxfHYTQBN2ncX0rc-qH7LSC35v_5iS82mKmfS7mhttqgqR87mBuz8Flh8qAOCrijBEJUAdbUSOoqZ_urrlCKnmUQIgFCdX-is50oFUnHDGgsQUu6-20upSkXbvtOAOCy-96XTifBkQQRr9QJQFsrHwG8ZsYMJKu9QhUS1j2RH9Ft471PdJR6ECCoXdGB3iEt4fywy2nn_nw6S1eHX-raK4WcbXARiwCmBGrDidz7IiT4T4VhYRnMs")` }}></div>
                            <div className="flex flex-col">
                                <p className="text-sm font-medium text-slate-900">Alex Morgan</p>
                                <p className="text-xs text-slate-500">Senior Loan Officer</p>
                            </div>
                        </div>
                    </div>
                </div>
                {/*  Main Content  */}
                <div className="flex-1 flex flex-col h-full overflow-hidden bg-background-light">
                    {/*  Top Bar  */}
                    <header className="h-16 flex items-center justify-between px-6 bg-white border-b border-slate-200 shrink-0">
                        <h2 className="text-xl font-bold text-slate-900">Application Review</h2>
                        <div className="flex items-center gap-4">
                            <button className="relative p-2 text-slate-400 hover:text-primary transition-colors">
                                <span className="material-symbols-outlined">notifications</span>
                                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 border border-white"></span>
                            </button>
                            <div className="h-8 w-px bg-slate-200 mx-1"></div>
                            <Link to="/loan-application"  className="flex items-center gap-2 px-3 py-1.5 bg-primary text-white text-sm font-medium rounded-lg hover:bg-blue-600 transition-colors shadow-sm shadow-blue-200">
                                <span className="material-symbols-outlined text-[20px]">add</span>
                                <span>New Application</span>
                            </Link>
                        </div>
                    </header>
                    {/*  Scrollable Content  */}
                    <main className="flex-1 overflow-y-auto p-6">
                        <div className="max-w-[1400px] mx-auto flex flex-col gap-6">
                            {/*  Stats Overview  */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-2">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-slate-500 text-sm font-medium">Pending Review</p>
                                            <h3 className="text-2xl font-bold text-slate-900 mt-1">24</h3>
                                        </div>
                                        <div className="p-2 bg-orange-50 text-orange-600 rounded-lg">
                                            <span className="material-symbols-outlined">pending_actions</span>
                                        </div>
                                    </div>
                                    <p className="text-green-600 text-xs font-medium flex items-center gap-1">
                                        <span className="material-symbols-outlined text-[16px]">trending_up</span>
                                        +2% since yesterday
                                    </p>
                                </div>
                                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-2">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-slate-500 text-sm font-medium">High Risk Flagged</p>
                                            <h3 className="text-2xl font-bold text-slate-900 mt-1">5</h3>
                                        </div>
                                        <div className="p-2 bg-red-50 text-red-600 rounded-lg">
                                            <span className="material-symbols-outlined">warning</span>
                                        </div>
                                    </div>
                                    <p className="text-red-600 text-xs font-medium flex items-center gap-1">
                                        <span className="material-symbols-outlined text-[16px]">trending_up</span>
                                        +1 new today
                                    </p>
                                </div>
                                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-2">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-slate-500 text-sm font-medium">Approved Today</p>
                                            <h3 className="text-2xl font-bold text-slate-900 mt-1">12</h3>
                                        </div>
                                        <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                                            <span className="material-symbols-outlined">check_circle</span>
                                        </div>
                                    </div>
                                    <p className="text-green-600 text-xs font-medium flex items-center gap-1">
                                        <span className="material-symbols-outlined text-[16px]">trending_up</span>
                                        On track
                                    </p>
                                </div>
                                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-2">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-slate-500 text-sm font-medium">Avg. Processing Time</p>
                                            <h3 className="text-2xl font-bold text-slate-900 mt-1">1.2 Days</h3>
                                        </div>
                                        <div className="p-2 bg-blue-50 text-primary rounded-lg">
                                            <span className="material-symbols-outlined">schedule</span>
                                        </div>
                                    </div>
                                    <p className="text-green-600 text-xs font-medium flex items-center gap-1">
                                        <span className="material-symbols-outlined text-[16px]">trending_down</span>
                                        -0.5h improvement
                                    </p>
                                </div>
                            </div>
                            {/*  Filters & Action Bar  */}
                            <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                                <div className="flex items-center gap-2 w-full md:w-auto">
                                    <div className="relative w-full md:w-64">
                                        <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400">search</span>
                                        <input className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" placeholder="Search applicant, loan ID..." type="text" />
                                    </div>
                                </div>
                                <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
                                    <button className="px-4 py-2 bg-slate-100 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap">
                                        All Status
                                    </button>
                                    <button className="px-4 py-2 bg-white border border-slate-200 text-slate-600 text-sm font-medium rounded-lg hover:border-primary hover:text-primary transition-colors flex items-center gap-1 whitespace-nowrap">
                                        Risk Level
                                        <span className="material-symbols-outlined text-[18px]">arrow_drop_down</span>
                                    </button>
                                    <button className="px-4 py-2 bg-white border border-slate-200 text-slate-600 text-sm font-medium rounded-lg hover:border-primary hover:text-primary transition-colors flex items-center gap-1 whitespace-nowrap">
                                        Date Range
                                        <span className="material-symbols-outlined text-[18px]">calendar_today</span>
                                    </button>
                                    <button className="ml-2 px-4 py-2 bg-white border border-slate-200 text-slate-600 text-sm font-medium rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-2">
                                        <span className="material-symbols-outlined text-[18px]">filter_list</span>
                                        Filter
                                    </button>
                                </div>
                            </div>
                            {/*  Main Grid: List + Detail View  */}
                            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
                                {/*  Applicant List  */}
                                <div className="xl:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                                    <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
                                        <h3 className="text-lg font-bold text-slate-900">Recent Applications</h3>
                                        <Link to="/applications-review"  className="text-primary text-sm font-medium hover:underline">View All</Link>
                                    </div>
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left text-sm">
                                            <thead className="bg-slate-50 text-slate-500 font-medium">
                                                <tr>
                                                    <th className="px-6 py-3">Applicant</th>
                                                    <th className="px-6 py-3">Loan Details</th>
                                                    <th className="px-6 py-3">Risk Score</th>
                                                    <th className="px-6 py-3">Status</th>
                                                    <th className="px-6 py-3 text-right">Action</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-100">
                                                {/*  Row 1: Active/Selected  */}
                                                <tr className="bg-primary/5 hover:bg-primary/5 cursor-pointer transition-colors border-l-4 border-l-primary">
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="h-10 w-10 rounded-full bg-slate-200 bg-cover bg-center" data-alt="Applicant John Doe" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuDasGPOo7HORRZZ20q9BxeLALM10Qkl0iNgRQZ_y7YYscPMWgtvoPh60Ub85pXinP_7CL10aJIwDuabmC_g-wLSF_NzEBAyT0Sonfn7luAypOWp_dG7DPGJDZspuydNh27RMKGZanaglIBmvwLWKG1L0MNuUHbH312_hc2aFkrrvm_p_CQrII0P9FBpjpIylOmI0ABo2eUyDmVM9ns8K_EdxaVm9_iQi9xtSkb-JHaHCpqxrQctlHiOY_vAV_u7Tv0iB8K7RyZ_S6w")` }}></div>
                                                            <div>
                                                                <p className="font-bold text-slate-900">John Doe</p>
                                                                <p className="text-xs text-slate-500">ID: LN-8832</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <p className="font-medium text-slate-900">$15,000</p>
                                                        <p className="text-xs text-slate-500">Personal Loan</p>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-2">
                                                            <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
                                                                <div className="h-full bg-green-500 w-[92%]"></div>
                                                            </div>
                                                            <span className="text-green-600 font-bold">92</span>
                                                        </div>
                                                        <span className="text-[10px] text-slate-400">Low Risk</span>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                                            In Review
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 text-right">
                                                        <button className="text-slate-400 hover:text-primary">
                                                            <span className="material-symbols-outlined">chevron_right</span>
                                                        </button>
                                                    </td>
                                                </tr>
                                                {/*  Row 2  */}
                                                <tr className="hover:bg-slate-50 cursor-pointer transition-colors border-l-4 border-l-transparent">
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="h-10 w-10 rounded-full bg-slate-200 bg-cover bg-center" data-alt="Applicant Sarah Smith" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuCHu4qmejc99jytmB9UvomUZiOw9iBMncOk0rZroEk7ONBz80o457wIdB9ZkjyrMCnMNWFz-HNEjKDmnZzsqGqTqrqGa4dvjm3mykAQAtPUEi1iWyPWLesxyiC9uLXh2HtbSmb-Ctf-hA3iapVo-Ar70oDhRb-twHcCgd-YIKdVHRUfYPpOUXg2RiQcaz7lzgpoklbp_BJFgaJ2O-2RWuaCLlakb59Ulh54g_ZDXlPy3T3EtjjNOf2cDpL6kLxJjrtnr-7ktzd7B_s")` }}></div>
                                                            <div>
                                                                <p className="font-bold text-slate-900">Sarah Smith</p>
                                                                <p className="text-xs text-slate-500">ID: LN-8833</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <p className="font-medium text-slate-900">$50,000</p>
                                                        <p className="text-xs text-slate-500">Home Equity</p>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-2">
                                                            <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
                                                                <div className="h-full bg-orange-500 w-[65%]"></div>
                                                            </div>
                                                            <span className="text-orange-600 font-bold">65</span>
                                                        </div>
                                                        <span className="text-[10px] text-slate-400">Medium Risk</span>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                                            New
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 text-right">
                                                        <button className="text-slate-400 hover:text-primary">
                                                            <span className="material-symbols-outlined">chevron_right</span>
                                                        </button>
                                                    </td>
                                                </tr>
                                                {/*  Row 3  */}
                                                <tr className="hover:bg-slate-50 cursor-pointer transition-colors border-l-4 border-l-transparent">
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="h-10 w-10 rounded-full bg-slate-200 bg-cover bg-center" data-alt="Applicant Michael Brown" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuC5Hn3bEbE3g4W9wlkvqZBOVhNgUPotPGBlHJEUWQtwEPaYgRpwkrPTa1CUL8hUGjmy1T32KDjvCAmakILYL2mcyCdf_Et3xbZYQupjzqD0-ejNStriM1Q7dx0oT8hjnuUTr-XCINa2VHnuNnXm-OxaPP-MTP0Ct0_6nRjj7_kZ_ddvZcLr-Vf_o18gK4B9X9w2RM7ApSsbgURLxIig1vtPxRmkokhcwwwndGfSmok5_rjjsbmkjBfN2Sifjatty8TRP3Xd1lq-Jlo")` }}></div>
                                                            <div>
                                                                <p className="font-bold text-slate-900">Michael Brown</p>
                                                                <p className="text-xs text-slate-500">ID: LN-8834</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <p className="font-medium text-slate-900">$120,000</p>
                                                        <p className="text-xs text-slate-500">Business Loan</p>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-2">
                                                            <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
                                                                <div className="h-full bg-red-500 w-[34%]"></div>
                                                            </div>
                                                            <span className="text-red-600 font-bold">34</span>
                                                        </div>
                                                        <span className="text-[10px] text-slate-400">High Risk</span>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                                            Flagged
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 text-right">
                                                        <button className="text-slate-400 hover:text-primary">
                                                            <span className="material-symbols-outlined">chevron_right</span>
                                                        </button>
                                                    </td>
                                                </tr>
                                                {/*  Row 4  */}
                                                <tr className="hover:bg-slate-50 cursor-pointer transition-colors border-l-4 border-l-transparent">
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="h-10 w-10 rounded-full bg-slate-200 bg-cover bg-center" data-alt="Applicant Emily Davis" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuD584cNY1FDuxV74hhmYkDuGgDvu71h_G-KR-qpaAs62KgHKq6GGxAqxplMn2cWmLjDoYCTttYYfMk-uIgG1wr8yBAPr3L_SEvd3ahgvC4u_p-LzHQMOnGYBVQO28krBxpRiJbNMQPKylNzEnI4DYcey40DZqhl0dsy-dcH6W_3uXXsk9L4r6IDDq-h46jgZC7K0NWRrD1Rp4TmjEjN8mCKIkDmAhafg7OitlTM5Va9kisQNnCWVkL7L3TOPA-7qOYOgpYNv1rFcq4")` }}></div>
                                                            <div>
                                                                <p className="font-bold text-slate-900">Emily Davis</p>
                                                                <p className="text-xs text-slate-500">ID: LN-8835</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <p className="font-medium text-slate-900">$5,000</p>
                                                        <p className="text-xs text-slate-500">Emergency</p>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-2">
                                                            <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
                                                                <div className="h-full bg-green-500 w-[98%]"></div>
                                                            </div>
                                                            <span className="text-green-600 font-bold">98</span>
                                                        </div>
                                                        <span className="text-[10px] text-slate-400">Low Risk</span>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                            Approved
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 text-right">
                                                        <button className="text-slate-400 hover:text-primary">
                                                            <span className="material-symbols-outlined">chevron_right</span>
                                                        </button>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                    <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/50 flex justify-center">
                                        <Link to="/applications-review"  className="text-sm text-slate-500 hover:text-primary font-medium flex items-center gap-1">
                                            Load More Applications
                                            <span className="material-symbols-outlined text-[16px]">expand_more</span>
                                        </Link>
                                    </div>
                                </div>
                                {/*  Detail Panel (Sticky on larger screens)  */}
                                <div className="xl:col-span-1 flex flex-col gap-4">
                                    <div className="bg-white rounded-xl border border-slate-200 shadow-lg p-6 sticky top-0">
                                        {/*  Header  */}
                                        <div className="flex justify-between items-start mb-6">
                                            <div className="flex items-center gap-4">
                                                <div className="h-16 w-16 rounded-full bg-slate-200 bg-cover bg-center border-2 border-white shadow-sm" data-alt="Applicant John Doe Profile" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuCFdu5Jf9EBZW2-5v0S9-_oDDbZkfwJjIlgpugni4xwOAUzlTdFYaarE038R0C1O37d_Fp5nkiZN-WtgDA7txWv14pEEXS67ZnLE6x5eRIMLXmWwCZLkSm4baGRDM1f_2j56tG5PBXQiGv_pV9AhCdlooG6hWra2JSlIq4Y7ZdoiC3cskmZ8wQ7272ZuSKOGwdUQYAd7tzCl2DMAghs62VC-XEPuawmTJDP404-zk2PvAd3Z-g-DuFJwAGit0lYCL2Lw-qgEhlN2k0")` }}></div>
                                                <div>
                                                    <h2 className="text-xl font-bold text-slate-900">John Doe</h2>
                                                    <p className="text-sm text-slate-500">San Francisco, CA</p>
                                                    <div className="flex items-center gap-2 mt-1">
                                                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-green-100 text-green-700 border border-green-200">
                                                            <span className="material-symbols-outlined text-[12px] mr-1">verified</span> KYC Verified
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                            <button className="text-slate-400 hover:text-slate-600">
                                                <span className="material-symbols-outlined">more_vert</span>
                                            </button>
                                        </div>
                                        {/*  Prediction Score Card  */}
                                        <div className="bg-slate-50 rounded-lg p-4 border border-slate-100 mb-6">
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">AI Risk Prediction</span>
                                                <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-0.5 rounded-full">Low Risk</span>
                                            </div>
                                            <div className="flex items-end gap-2 mb-2">
                                                <span className="text-4xl font-black text-slate-900">92</span>
                                                <span className="text-sm text-slate-500 mb-1">/ 100</span>
                                            </div>
                                            <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden mb-2">
                                                <div className="h-full bg-gradient-to-r from-green-400 to-green-600 w-[92%]"></div>
                                            </div>
                                            <p className="text-xs text-slate-500 leading-relaxed">
                                                High repayment probability based on credit history and income stability. <Link to="#" className="text-primary hover:underline" >View analysis</Link>
                                            </p>
                                        </div>
                                        {/*  Loan Details  */}
                                        <div className="space-y-4 mb-6">
                                            <h4 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">Loan Request</h4>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <p className="text-xs text-slate-500">Amount</p>
                                                    <p className="text-base font-semibold text-slate-900">$15,000</p>
                                                </div>
                                                <div>
                                                    <p className="text-xs text-slate-500">Term</p>
                                                    <p className="text-base font-semibold text-slate-900">24 Months</p>
                                                </div>
                                                <div>
                                                    <p className="text-xs text-slate-500">Interest Rate</p>
                                                    <p className="text-base font-semibold text-slate-900">5.4%</p>
                                                </div>
                                                <div>
                                                    <p className="text-xs text-slate-500">Purpose</p>
                                                    <p className="text-base font-semibold text-slate-900">Personal</p>
                                                </div>
                                            </div>
                                        </div>
                                        {/*  Documents  */}
                                        <div className="space-y-3 mb-6">
                                            <h4 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">Documents</h4>
                                            <div className="flex items-center justify-between p-3 border border-slate-200 rounded-lg hover:border-primary/50 transition-colors group cursor-pointer">
                                                <div className="flex items-center gap-3">
                                                    <div className="bg-red-50 text-red-500 p-2 rounded">
                                                        <span className="material-symbols-outlined text-[20px]">picture_as_pdf</span>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-medium text-slate-900 group-hover:text-primary transition-colors">Bank Statement.pdf</p>
                                                        <p className="text-xs text-slate-500">Added 2 days ago</p>
                                                    </div>
                                                </div>
                                                <span className="material-symbols-outlined text-slate-400 text-[20px]">visibility</span>
                                            </div>
                                            <div className="flex items-center justify-between p-3 border border-slate-200 rounded-lg hover:border-primary/50 transition-colors group cursor-pointer">
                                                <div className="flex items-center gap-3">
                                                    <div className="bg-blue-50 text-blue-500 p-2 rounded">
                                                        <span className="material-symbols-outlined text-[20px]">image</span>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-medium text-slate-900 group-hover:text-primary transition-colors">ID Card Front.jpg</p>
                                                        <p className="text-xs text-slate-500">Added 2 days ago</p>
                                                    </div>
                                                </div>
                                                <span className="material-symbols-outlined text-slate-400 text-[20px]">visibility</span>
                                            </div>
                                        </div>
                                        {/*  Banker Notes & Actions  */}
                                        <div className="space-y-4">
                                            <h4 className="text-sm font-bold text-slate-900">Banker Notes</h4>
                                            <textarea className="w-full text-sm p-3 border border-slate-200 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary min-h-[100px] resize-none" placeholder="Add internal notes for this application..."></textarea>
                                            <div className="grid grid-cols-2 gap-3 pt-2">
                                                <button className="flex items-center justify-center gap-2 py-2.5 px-4 border border-red-200 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg font-bold text-sm transition-colors">
                                                    <span className="material-symbols-outlined text-[20px]">close</span>
                                                    Reject
                                                </button>
                                                <button className="flex items-center justify-center gap-2 py-2.5 px-4 bg-primary hover:bg-blue-600 text-white rounded-lg font-bold text-sm transition-colors shadow-lg shadow-blue-200">
                                                    <span className="material-symbols-outlined text-[20px]">check</span>
                                                    Approve
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
}