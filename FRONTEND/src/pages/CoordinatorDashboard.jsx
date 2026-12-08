import { useState } from "react";
import logo from "../assets/logo.png";

export default function CoordinatorDashboard() {
    const [activeFilter, setActiveFilter] = useState("All (12)");
    const [managedDrives, setManagedDrives] = useState([
        {
            id: 1,
            code: "MS",
            name: "Microsoft Corporation",
            status: "Open",
            details: "SDE 1 • ₹44.0 LPA CTC • Min CGPA 7.50 • CSE, IT, ECE",
            meta: "312 Applicants  •  Deadline: 48h left",
            action: "Applicants",
        },
        {
            id: 2,
            code: "AWS",
            name: "Amazon AWS",
            status: "In Interview",
            details: "SDE 1 • ₹38.0 LPA CTC • Tech Round 1 Tomorrow",
            meta: "428 Applied • 42 Shortlisted  •  6 Chime Pods",
            action: "Shortlist",
        },
        {
            id: 3,
            code: "AT",
            name: "Atlassian",
            status: "Open",
            details: "Graduate SWE • ₹36.5 LPA CTC • Min CGPA 8.00 • CSE, IT",
            meta: "264 Applicants  •  Deadline: 6 days left",
            action: "Applicants",
        },
        {
            id: 4,
            code: "GS",
            name: "Goldman Sachs",
            status: "OA Scheduled",
            details: "Quant & Tech Associate • ₹28.0 LPA CTC • Friday 06:00 PM",
            meta: "198 Applicants  •  Terminal Lab 3",
            action: "Applicants",
        },
    ]);

    const [form, setForm] = useState({
        companyName: "",
        roleTitle: "",
        ctc: "",
        location: "",
        minCgpa: "7.50",
        maxBacklogs: "0",
        deadline: "",
    });
    const [selectedBranches, setSelectedBranches] = useState(["CSE", "IT", "ECE"]);
    const [publishMsg, setPublishMsg] = useState("");

    const allBranches = ["CSE", "IT", "ECE", "EEE", "MECH"];

    const statCards = [
        {
            title: "ACTIVE DRIVES",
            value: "12",
            sub: "3 closing within 48 hours",
            icon: <i className="fa-regular fa-building"></i>,
            highlight: false,
        },
        {
            title: "TOTAL APPLICANTS",
            value: "1,420",
            sub: "Across 2026 graduating batch",
            icon: <i className="fa-solid fa-users"></i>,
            highlight: false,
        },
        {
            title: "PENDING SHORTLISTS",
            value: "04",
            sub: "Awaiting recruiter sign-off",
            icon: <i className="fa-regular fa-clipboard"></i>,
            highlight: true,
        },
        {
            title: "INTERVIEWS TODAY",
            value: "28",
            sub: "6 active campus & online pods",
            icon: <i className="fa-regular fa-calendar-check"></i>,
            highlight: false,
        },
    ];

    const toggleBranch = (branch) => {
        setSelectedBranches((prev) =>
            prev.includes(branch) ? prev.filter((b) => b !== branch) : [...prev, branch]
        );
    };

    const handlePublish = (e) => {
        e.preventDefault();
        if (!form.companyName.trim() || !form.roleTitle.trim()) return;

        const code = form.companyName
            .trim()
            .split(" ")
            .map((w) => w[0])
            .join("")
            .slice(0, 3)
            .toUpperCase();

        const newDrive = {
            id: Date.now(),
            code,
            name: form.companyName.trim(),
            status: "Open",
            details: `${form.roleTitle.trim()} • ${form.ctc || "₹24.0 LPA"} CTC • Min CGPA ${form.minCgpa} • ${selectedBranches.join(", ")}`,
            meta: `0 Applicants  •  Deadline: ${form.deadline || "Upcoming"}`,
            action: "Applicants",
        };

        setManagedDrives([newDrive, ...managedDrives]);
        setForm({
            companyName: "",
            roleTitle: "",
            ctc: "",
            location: "",
            minCgpa: "7.50",
            maxBacklogs: "0",
            deadline: "",
        });
        setPublishMsg("Placement drive published to eligible students!");
        setTimeout(() => setPublishMsg(""), 3000);
    };

    const filteredDrives = managedDrives.filter((d) => {
        if (activeFilter === "All (12)") return true;
        if (activeFilter === "Open (7)") return d.status === "Open";
        if (activeFilter === "Interviews (5)") return d.status !== "Open";
        return true;
    });

    return (
        <div className="bg-[#FBF9F5] w-full min-h-screen px-4 sm:px-8 lg:px-10 py-6 flex flex-col gap-6 box-border">
            {/* 1. Top Header Banner */}
            <div className="w-full bg-gradient-to-r from-[#FFFFFF] via-[#FDFBF8] to-[#FAF2E8] border border-[#EFE9E1] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
                <div className="flex flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                        <span className="px-3 py-1 bg-[#F5F2EB] rounded-full text-[11px] font-semibold text-[#8D471C]">
                            • Placement Season 2025–26
                        </span>
                        <span className="px-3 py-1 bg-[#F5F2EB] rounded-full text-[11px] font-semibold text-[#57534E]">
                            12 Active Drives Managed
                        </span>
                    </div>
                    <h1 className="text-3xl font-extrabold text-[#1A1715] m-0 tracking-tight">
                        Coordinator Dashboard
                    </h1>
                    <p className="text-xs sm:text-sm text-[#78716C] m-0 max-w-xl">
                        Create new campus placement drives, review student shortlists, and coordinate interview schedules.
                    </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                    <button
                        type="button"
                        className="flex items-center gap-2 bg-[#8D471C] hover:bg-[#793C15] text-white text-xs font-bold px-5 py-2.5 rounded-full cursor-pointer transition-colors"
                    >
                        <i className="fa-solid fa-plus"></i>
                        <span>Create New Drive</span>
                    </button>
                    <button
                        type="button"
                        className="flex items-center gap-2 bg-[#FAF8F5] hover:bg-[#F0ECE4] text-[#44403C] border border-[#E2DCD4] text-xs font-semibold px-4 py-2.5 rounded-full cursor-pointer transition-colors"
                    >
                        <i className="fa-solid fa-download text-xs"></i>
                        <span>Export Report [CSV]</span>
                    </button>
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
                {/* Left Column: Managed Placement Drives */}
                <div className="lg:col-span-7 flex flex-col gap-4">
                    <div>
                        <h2 className="text-base font-extrabold text-[#1A1715] m-0">
                            Managed Placement Drives
                        </h2>
                        <p className="text-xs text-[#78716C] mt-0.5 mb-3">
                            Inspect applicant counts, update cutoffs, or publish shortlists
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {["All (12)", "Open (7)", "Interviews (5)"].map((tab) => (
                                <button
                                    key={tab}
                                    type="button"
                                    onClick={() => setActiveFilter(tab)}
                                    className={`px-3.5 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                                        activeFilter === tab
                                            ? "bg-[#EFE9E1] text-[#1A1715] border border-[#E2D9CE] font-bold"
                                            : "bg-[#FAF6F1] border border-[#E5DFD7] text-[#57534E] hover:bg-[#F0ECE4]"
                                    }`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col gap-3.5">
                        {filteredDrives.map((drive) => (
                            <div
                                key={drive.id}
                                className="bg-white border border-[#EFE9E1] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center gap-4 shadow-xs"
                            >
                                <div className="w-11 h-11 rounded-xl bg-[#FAF4EE] border border-[#EFE2D6] flex items-center justify-center text-[#8D471C] font-bold text-xs shrink-0">
                                    {drive.code}
                                </div>

                                <div className="flex-1 min-w-0 flex flex-col gap-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h3 className="text-sm font-bold text-[#1A1715] m-0">
                                            {drive.name}
                                        </h3>
                                        <span className="bg-[#FAF2EA] border border-[#EFE2D6] text-[#8D471C] text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                                            {drive.status}
                                        </span>
                                    </div>
                                    <p className="text-xs text-[#44403C] m-0">{drive.details}</p>
                                    <p className="text-[11px] text-[#78716C] m-0">{drive.meta}</p>
                                </div>

                                <div className="flex items-center gap-2 shrink-0">
                                    <button
                                        type="button"
                                        className="px-4 py-1.5 rounded-full bg-[#8D471C] hover:bg-[#793C15] text-white text-xs font-bold cursor-pointer transition-colors"
                                    >
                                        {drive.action}
                                    </button>
                                    <button
                                        type="button"
                                        className="px-3.5 py-1.5 rounded-full bg-[#FAF6F1] hover:bg-[#F0ECE4] border border-[#E5DFD7] text-[#44403C] text-xs font-semibold cursor-pointer transition-colors"
                                    >
                                        Edit
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Column: Create New Drive Form */}
                <div className="lg:col-span-5 bg-white border border-[#EFE9E1] rounded-2xl p-6 shadow-xs">
                    <div className="mb-4">
                        <h2 className="text-base font-extrabold text-[#1A1715] m-0">
                            Create New Drive
                        </h2>
                        <p className="text-xs text-[#78716C] mt-0.5 mb-0">
                            Publish a verified recruitment drive to eligible students
                        </p>
                    </div>

                    {publishMsg && (
                        <div className="mb-4 bg-[#F0FDF4] border border-[#86EFAC] text-[#166534] text-xs font-semibold px-3 py-2 rounded-xl">
                            {publishMsg}
                        </div>
                    )}

                    <form onSubmit={handlePublish} className="flex flex-col gap-3.5">
                        <div>
                            <label className="block text-[11px] font-bold text-[#44403C] mb-1">
                                Company Name
                            </label>
                            <input
                                type="text"
                                placeholder="e.g. Stripe India"
                                value={form.companyName}
                                onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                                required
                                className="w-full bg-[#FAF6F1] border border-[#E5DFD7] rounded-xl px-3.5 py-2.5 text-xs text-[#1A1715] outline-none focus:border-[#8D471C]"
                            />
                        </div>

                        <div>
                            <label className="block text-[11px] font-bold text-[#44403C] mb-1">
                                Job Role Title
                            </label>
                            <input
                                type="text"
                                placeholder="e.g. Software Engineer, New Grad"
                                value={form.roleTitle}
                                onChange={(e) => setForm({ ...form, roleTitle: e.target.value })}
                                required
                                className="w-full bg-[#FAF6F1] border border-[#E5DFD7] rounded-xl px-3.5 py-2.5 text-xs text-[#1A1715] outline-none focus:border-[#8D471C]"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-[11px] font-bold text-[#44403C] mb-1">
                                    CTC Package
                                </label>
                                <input
                                    type="text"
                                    placeholder="₹34.0 LPA"
                                    value={form.ctc}
                                    onChange={(e) => setForm({ ...form, ctc: e.target.value })}
                                    className="w-full bg-[#FAF6F1] border border-[#E5DFD7] rounded-xl px-3.5 py-2.5 text-xs text-[#1A1715] outline-none focus:border-[#8D471C]"
                                />
                            </div>
                            <div>
                                <label className="block text-[11px] font-bold text-[#44403C] mb-1">
                                    Location
                                </label>
                                <input
                                    type="text"
                                    placeholder="Bengaluru"
                                    value={form.location}
                                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                                    className="w-full bg-[#FAF6F1] border border-[#E5DFD7] rounded-xl px-3.5 py-2.5 text-xs text-[#1A1715] outline-none focus:border-[#8D471C]"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-[11px] font-bold text-[#44403C] mb-1">
                                    Minimum CGPA
                                </label>
                                <input
                                    type="text"
                                    value={form.minCgpa}
                                    onChange={(e) => setForm({ ...form, minCgpa: e.target.value })}
                                    className="w-full bg-[#FAF6F1] border border-[#E5DFD7] rounded-xl px-3.5 py-2.5 text-xs text-[#1A1715] outline-none focus:border-[#8D471C]"
                                />
                            </div>
                            <div>
                                <label className="block text-[11px] font-bold text-[#44403C] mb-1">
                                    Max Active Backlogs
                                </label>
                                <input
                                    type="text"
                                    value={form.maxBacklogs}
                                    onChange={(e) => setForm({ ...form, maxBacklogs: e.target.value })}
                                    className="w-full bg-[#FAF6F1] border border-[#E5DFD7] rounded-xl px-3.5 py-2.5 text-xs text-[#1A1715] outline-none focus:border-[#8D471C]"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-[11px] font-bold text-[#44403C] mb-1.5">
                                Eligible Branches
                            </label>
                            <div className="flex flex-wrap gap-2">
                                {allBranches.map((branch) => {
                                    const active = selectedBranches.includes(branch);
                                    return (
                                        <button
                                            key={branch}
                                            type="button"
                                            onClick={() => toggleBranch(branch)}
                                            className={`px-3 py-1 rounded-full text-[11px] font-semibold cursor-pointer transition-colors ${
                                                active
                                                    ? "bg-[#EFE9E1] border border-[#D6C7B8] text-[#8D471C]"
                                                    : "bg-[#FAF6F1] border border-[#E5DFD7] text-[#78716C]"
                                            }`}
                                        >
                                            {branch} {active && "✓"}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div>
                            <label className="block text-[11px] font-bold text-[#44403C] mb-1">
                                Application Deadline
                            </label>
                            <input
                                type="text"
                                placeholder="30 Oct 2025, 11:59 PM"
                                value={form.deadline}
                                onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                                className="w-full bg-[#FAF6F1] border border-[#E5DFD7] rounded-xl px-3.5 py-2.5 text-xs text-[#1A1715] outline-none focus:border-[#8D471C]"
                            />
                        </div>

                        <div className="flex flex-col gap-2 pt-2">
                            <button
                                type="submit"
                                className="w-full bg-[#8D471C] hover:bg-[#793C15] text-white text-xs font-bold py-2.5 px-4 rounded-full cursor-pointer transition-colors"
                            >
                                Publish Placement Drive
                            </button>
                            <button
                                type="button"
                                className="w-full bg-[#FAF8F5] hover:bg-[#F0ECE4] text-[#44403C] border border-[#E5DFD7] text-xs font-semibold py-2.5 px-4 rounded-full cursor-pointer transition-colors"
                            >
                                Save as Draft
                            </button>
                        </div>
                    </form>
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
