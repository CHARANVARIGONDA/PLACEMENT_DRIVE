import { useState } from "react";
import logo from "../assets/logo.png";

export default function MyApplications() {
    const [activeFilter, setActiveFilter] = useState("All Applied (18)");

    const filters = [
        "All Applied (18)",
        "In Interview (6)",
        "Shortlisted (5)",
        "Offered (1)",
        "Closed (6)",
    ];

    const statCards = [
        {
            title: "TOTAL APPLIED",
            value: "18",
            sub: "6 currently in active rounds",
            icon: <i className="fa-regular fa-file-lines"></i>,
            highlight: false,
        },
        {
            title: "ASSESSMENTS CLEARED",
            value: "11",
            sub: "88% OA pass rate this season",
            icon: <i className="fa-regular fa-clipboard"></i>,
            highlight: false,
        },
        {
            title: "SHORTLISTED",
            value: "05",
            sub: "Next: Tomorrow 10:30 AM (AWS)",
            icon: <i className="fa-regular fa-calendar"></i>,
            highlight: false,
        },
        {
            title: "CONFIRMED OFFERS",
            value: "01",
            sub: "₹24.5 LPA CTC (InMobi)",
            icon: <i className="fa-solid fa-award"></i>,
            highlight: true,
        },
    ];

    const applications = [
        {
            id: 1,
            code: "AWS",
            name: "Amazon AWS",
            statusBadge: "In Interview • Round 3 of 5",
            category: "In Interview (6)",
            role: "SDE 1 • Cloud & Data Lake Platform • ₹38.0 LPA CTC",
            meta: "Applied Oct 12 • Resume v3.4 • OA Score: 98.5%",
            actionLabel: "Join Tech 1",
            primaryAction: true,
            stages: [
                { label: "Applied", state: "Done", active: false },
                { label: "Online OA", state: "98.5%", active: false },
                { label: "Tech 1", state: "Tomorrow", active: true },
                { label: "Tech 2", state: "Pending", active: false },
                { label: "Bar Raiser", state: "Pending", active: false },
            ],
        },
        {
            id: 2,
            code: "IM",
            name: "InMobi",
            statusBadge: "Offer Accepted",
            category: "Offered (1)",
            offered: true,
            role: "Software Engineer • AdTech Core • ₹24.5 LPA CTC",
            meta: "Applied Sep 28 • Offer Extended Oct 18 • Bengaluru",
            actionLabel: "Offer Letter",
            primaryAction: false,
        },
        {
            id: 3,
            code: "CS",
            name: "Cisco Systems",
            statusBadge: "OA Passed • Slot Pending",
            category: "Shortlisted (5)",
            role: "Network & Cloud SDE • ₹21.5 LPA CTC",
            meta: "Applied Oct 15 • CodeSignal Score: 92/100 • Interview slot releasing soon",
            actionLabel: "View Details",
            primaryAction: false,
        },
        {
            id: 4,
            code: "FK",
            name: "Flipkart",
            statusBadge: "Shortlisted for OA",
            category: "Shortlisted (5)",
            role: "SDE 1 • Supply Chain Platform • ₹32.5 LPA CTC",
            meta: "Applied Oct 19 • Online Coding Assessment on Oct 27 at 06:00 PM",
            actionLabel: "OA Guidelines",
            primaryAction: false,
        },
        {
            id: 5,
            code: "OR",
            name: "Oracle",
            statusBadge: "Closed • Tech Round 2",
            category: "Closed (6)",
            role: "Member of Technical Staff • ₹19.8 LPA CTC",
            meta: "Applied Sep 14 • Completed 2 rounds • Process concluded Oct 02",
            actionLabel: null,
            primaryAction: false,
        },
    ];

    const filteredApps =
        activeFilter === "All Applied (18)"
            ? applications
            : applications.filter((app) => app.category === activeFilter);

    return (
        <div className="bg-[#FBF9F5] w-full min-h-screen px-4 sm:px-8 lg:px-10 py-6 flex flex-col gap-6 box-border">
            {/* 1. Top Header Card */}
            <div className="w-full flex flex-col gap-4 p-6 sm:p-8 bg-gradient-to-r from-[#FFFFFF] via-[#FDFBF8] to-[#FAF2E8] rounded-2xl border border-[#EFE9E1] shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-col gap-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                            <span className="px-3 py-1 bg-[#F5F2EB] rounded-full text-[11px] font-semibold text-[#8D471C]">
                                • 18 Total Applications
                            </span>
                            <span className="px-3 py-1 bg-[#F5F2EB] rounded-full text-[11px] font-semibold text-[#57534E]">
                                Resume v3.4 Attached
                            </span>
                        </div>
                        <h1 className="text-3xl font-extrabold text-[#1A1715] m-0 tracking-tight">
                            My Applications
                        </h1>
                        <p className="text-xs sm:text-sm text-[#78716C] m-0">
                            Track applied campus drives, assessment scores, interview stages, and confirmed offers in real time.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="flex items-center gap-2 bg-[#FAF8F5] hover:bg-[#F0ECE4] text-[#44403C] border border-[#E2DCD4] text-xs font-semibold px-4 py-2.5 rounded-full cursor-pointer shrink-0 transition-colors self-start sm:self-center"
                    >
                        <i className="fa-solid fa-download text-xs"></i>
                        <span>Export Log [CSV]</span>
                    </button>
                </div>

                {/* Filter Pills */}
                <div className="flex flex-row flex-wrap gap-2.5 pt-1">
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            type="button"
                            onClick={() => setActiveFilter(filter)}
                            className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                                activeFilter === filter
                                    ? "bg-[#EFE9E1] text-[#1A1715] border border-[#E2D9CE] font-bold"
                                    : "bg-[#FAF6F1] border border-[#E5DFD7] text-[#57534E] hover:bg-[#F0ECE4]"
                            }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </div>

            {/* 2. Top 4 Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {statCards.map((stat, idx) => (
                    <div
                        key={idx}
                        className="bg-white border border-[#EFE9E1] rounded-2xl p-5 flex flex-col justify-between shadow-xs"
                    >
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold tracking-wider text-[#6B625B]">
                                {stat.title}
                            </span>
                            <span className="w-8 h-8 rounded-full bg-[#FAF5EE] text-[#8D471C] flex items-center justify-center text-xs">
                                {stat.icon}
                            </span>
                        </div>
                        <div
                            className={`text-3xl font-extrabold my-2.5 ${
                                stat.highlight ? "text-[#8D471C]" : "text-[#1A1715]"
                            }`}
                        >
                            {stat.value}
                        </div>
                        <p className="text-xs text-[#78716C] m-0">{stat.sub}</p>
                    </div>
                ))}
            </div>

            {/* 3. Main Split Section */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full items-start">
                {/* Left Column: Application Cards */}
                <div className="lg:col-span-8 flex flex-col gap-4">
                    {filteredApps.map((app) => (
                        <div
                            key={app.id}
                            className="bg-white border border-[#EFE9E1] rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col gap-4"
                        >
                            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-[#FAF4EE] border border-[#EFE2D6] flex items-center justify-center text-[#8D471C] font-bold text-xs shrink-0">
                                    {app.code}
                                </div>

                                <div className="flex-1 min-w-0 flex flex-col gap-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h2 className="text-base font-bold text-[#1A1715] m-0">
                                            {app.name}
                                        </h2>
                                        <span
                                            className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1 ${
                                                app.offered
                                                    ? "bg-[#FAF2EA] border border-[#EFE2D6] text-[#8D471C]"
                                                    : "bg-[#F5F2EB] border border-[#E5DFD7] text-[#57534E]"
                                            }`}
                                        >
                                            {app.offered && <i className="fa-solid fa-award text-[10px]"></i>}
                                            {app.statusBadge}
                                        </span>
                                    </div>
                                    <p className="text-xs text-[#44403C] font-medium m-0">
                                        {app.role}
                                    </p>
                                    <p className="text-[11px] text-[#78716C] m-0">{app.meta}</p>
                                </div>

                                {app.actionLabel && (
                                    <button
                                        type="button"
                                        className={`px-4 py-2 rounded-full text-xs font-bold cursor-pointer shrink-0 transition-colors self-start sm:self-center ${
                                            app.primaryAction
                                                ? "bg-[#8D471C] hover:bg-[#793C15] text-white"
                                                : "bg-[#FAF6F1] hover:bg-[#F0ECE4] text-[#292524] border border-[#E5DFD7]"
                                        }`}
                                    >
                                        {app.actionLabel}
                                    </button>
                                )}
                            </div>

                            {/* Optional 5-stage progress row (for Amazon AWS) */}
                            {app.stages && (
                                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-1">
                                    {app.stages.map((st, idx) => (
                                        <div
                                            key={idx}
                                            className={`rounded-xl py-2.5 px-2 text-center border ${
                                                st.active
                                                    ? "bg-[#FAF2EA] border-[#D6C7B8]"
                                                    : "bg-[#FAF8F5] border-[#F2ECE5]"
                                            }`}
                                        >
                                            <span
                                                className={`block text-[11px] font-semibold ${
                                                    st.active ? "text-[#8D471C]" : "text-[#57534E]"
                                                }`}
                                            >
                                                {st.label}
                                            </span>
                                            <span
                                                className={`block text-[10px] mt-0.5 ${
                                                    st.active
                                                        ? "font-bold text-[#1A1715]"
                                                        : "text-[#78716C]"
                                                }`}
                                            >
                                                {st.state}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Right Column: Next Interview + Active Offer + TPO Upgrade Rule */}
                <div className="lg:col-span-4 flex flex-col gap-5">
                    {/* Next Interview */}
                    <div className="bg-white border border-[#EFE9E1] rounded-2xl p-6 shadow-xs flex flex-col gap-4">
                        <div className="flex items-start justify-between">
                            <div>
                                <h2 className="text-base font-extrabold text-[#1A1715] m-0">
                                    Next Interview
                                </h2>
                                <p className="text-xs text-[#78716C] mt-0.5 mb-0">
                                    Confirmed Calendar Slot
                                </p>
                            </div>
                            <span className="w-8 h-8 rounded-lg bg-[#FAF6F1] border border-[#EFE2D6] flex items-center justify-center text-[#8D471C] text-xs">
                                <i className="fa-solid fa-video"></i>
                            </span>
                        </div>

                        <div className="bg-[#FAF6F1] border border-[#F2ECE5] rounded-xl p-4 flex flex-col gap-1">
                            <h4 className="text-xs font-bold text-[#1A1715] m-0">
                                Amazon AWS • Tech Round 1
                            </h4>
                            <p className="text-xs text-[#57534E] m-0">
                                Tomorrow, 10:30 AM – 11:30 AM
                            </p>
                            <p className="text-[11px] text-[#78716C] m-0">
                                Chime Interview Pod #04
                            </p>
                        </div>

                        <button
                            type="button"
                            className="w-full bg-[#8D471C] hover:bg-[#793C15] text-white text-xs font-bold py-2.5 px-4 rounded-full cursor-pointer transition-colors"
                        >
                            Open Interview Room ➔
                        </button>
                    </div>

                    {/* Active Offer */}
                    <div className="bg-white border border-[#EFE9E1] rounded-2xl p-6 shadow-xs flex flex-col gap-4">
                        <div className="flex items-start justify-between">
                            <div>
                                <h2 className="text-base font-extrabold text-[#1A1715] m-0">
                                    Active Offer
                                </h2>
                                <p className="text-xs text-[#78716C] mt-0.5 mb-0">
                                    Signed &amp; Recorded by TPO
                                </p>
                            </div>
                            <span className="bg-[#FAF2EA] border border-[#EFE2D6] text-[#8D471C] text-[10px] font-bold px-2.5 py-1 rounded-full">
                                Accepted
                            </span>
                        </div>

                        <div className="bg-[#FAF6F1] border border-[#F2ECE5] rounded-xl p-4 flex flex-col gap-1">
                            <span className="text-xs font-bold text-[#1A1715]">
                                InMobi • Software Engineer
                            </span>
                            <span className="text-base font-extrabold text-[#8D471C]">
                                ₹24.5 LPA CTC
                            </span>
                            <span className="text-[11px] text-[#78716C]">
                                Accepted Oct 18 • Joining July 2026
                            </span>
                        </div>

                        <button
                            type="button"
                            className="w-full bg-[#FAF8F5] hover:bg-[#F0ECE4] text-[#292524] border border-[#E5DFD7] text-xs font-semibold py-2.5 px-4 rounded-full flex items-center justify-center gap-2 cursor-pointer transition-colors"
                        >
                            <i className="fa-regular fa-file-lines"></i>
                            <span>Download Offer Letter [PDF]</span>
                        </button>
                    </div>

                    {/* TPO Upgrade Rule */}
                    <div className="bg-[#FAF6F1] border border-[#EFE4D2] rounded-2xl p-5 flex flex-col gap-2">
                        <div className="flex items-center gap-2 text-[11px] font-extrabold text-[#8D471C] tracking-wider">
                            <i className="fa-solid fa-shield-halved"></i>
                            <span>TPO UPGRADE RULE</span>
                        </div>
                        <p className="text-xs text-[#57534E] leading-relaxed m-0">
                            With one confirmed offer at ₹24.5 LPA, you remain eligible for 1 Super-Dream upgrade drive above ₹30.0 LPA CTC.
                        </p>
                    </div>
                </div>
            </div>

            {/* 4. Bottom Page Footer */}
            <footer className="flex flex-col gap-4 pt-6 pb-2 border-t border-[#EFE6DC] text-[11px] text-[#8C7E74]">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-2.5">
                        <img src={logo} alt="DriveDesk" className="w-6 h-6 object-contain" />
                        <span className="font-extrabold text-[#1A1715] text-xs">DriveDesk</span>
                        <span className="text-[11px] text-[#78716C]">Placement Cloud 2.0</span>
                    </div>
                    <div className="flex flex-col items-center gap-1.5">
                        <div className="flex flex-wrap items-center justify-center gap-3">
                            <a href="#gov" className="text-[#6B625B] hover:underline no-underline">
                                Institutional Governance
                            </a>
                            <span className="text-[#D1C7BD]">•</span>
                            <a href="#acc" className="text-[#6B625B] hover:underline no-underline">
                                Accreditation Standards
                            </a>
                            <span className="text-[#D1C7BD]">•</span>
                            <a href="#privacy" className="text-[#6B625B] hover:underline no-underline">
                                Student Privacy Policy
                            </a>
                        </div>
                        <a href="#support" className="text-[#6B625B] hover:underline no-underline">
                            Campus Support
                        </a>
                    </div>
                    <div>• SOC2 Certified • AICTE Compliant</div>
                </div>
                <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-[10px] text-[#A8A29E] pt-3 border-t border-[#F4EFE9]">
                    <span>© 2025 DriveDesk Placement Platform. Built for University Placement Offices.</span>
                    <span>System Status: Optimal • Release v2.4.1</span>
                </div>
            </footer>
        </div>
    );
}
