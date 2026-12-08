import { useState } from "react";
import logo from "../assets/logo.png";

export default function Joblist() {
    const [activeFilter, setActiveFilter] = useState("All Eligible (14)");
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedId, setSelectedId] = useState(1);

    const filters = [
        "All Eligible (14)",
        "Super Dream > 25L (6)",
        "Dream 12-25L (5)",
        "Internship + PPO (3)",
        "Closing in 48h (2)",
    ];

    const [drives, setDrives] = useState([
        {
            id: 1,
            code: "MS",
            name: "Microsoft Corporation",
            match: "92% Match",
            tier: "Tier-1 Super Dream",
            category: "Super Dream > 25L (6)",
            role: "Software Development Engineer 1 • Cloud & Distributed AI",
            shortRole: "Software Development Engineer 1",
            ctc: "₹44.0 LPA CTC",
            ctcShort: "₹44.0 LPA",
            ctcBreakdown: "Base ₹18.0L + RSU + Bonus",
            jobType: "Full-Time",
            location: "Hyderabad / Bengaluru",
            deadline: "48h left",
            deadlineBadge: "Closes in 48h",
            urgent: true,
            status: "inspecting",
            minCgpa: "7.50",
            branches: "CSE, IT, ECE",
            overview:
                "Build highly available cloud microservices and AI inference pipelines across Azure Compute. Collaborate with product teams on design, automated testing, and production telemetry.",
            skills: ["Java / C++", "Distributed Systems", "Azure Cloud", "DSA"],
            rounds: [
                { name: "1. Resume Shortlist & CGPA Filter", date: "Oct 24" },
                { name: "2. Codility Online Assessment (90m)", date: "Oct 26" },
                { name: "3. Technical Rounds (2x) + AA Round", date: "Nov 02" },
            ],
        },
        {
            id: 2,
            code: "AT",
            name: "Atlassian",
            match: "95% Match",
            tier: "Remote First",
            category: "Super Dream > 25L (6)",
            role: "Graduate Software Engineer • Jira Cloud Infrastructure",
            shortRole: "Graduate Software Engineer",
            ctc: "₹36.5 LPA CTC",
            ctcShort: "₹36.5 LPA",
            ctcBreakdown: "Base ₹20.0L + RSU + Relocation",
            jobType: "Full-Time",
            location: "Remote / Bengaluru",
            deadline: "6 days left",
            deadlineBadge: "6 days left",
            urgent: false,
            status: "open",
            minCgpa: "7.00",
            branches: "CSE, IT, AI_DS",
            overview:
                "Design scalable backend services and developer workflows powering Jira Cloud and Confluence. Work in autonomous full-stack teams with strong engineering mentorship.",
            skills: ["Java", "React", "Microservices", "REST APIs"],
            rounds: [
                { name: "1. HackerRank Coding Challenge (90m)", date: "Oct 28" },
                { name: "2. System Design & Code Pairing", date: "Nov 04" },
                { name: "3. Values & Engineering Manager Round", date: "Nov 08" },
            ],
        },
        {
            id: 3,
            code: "GS",
            name: "Goldman Sachs",
            match: "88% Match",
            tier: "FinTech Division",
            category: "Super Dream > 25L (6)",
            role: "Quantitative & Tech Associate • Global Markets Desk",
            shortRole: "Quantitative & Tech Associate",
            ctc: "₹28.0 LPA CTC",
            ctcShort: "₹28.0 LPA",
            ctcBreakdown: "Base ₹22.0L + Performance Bonus",
            jobType: "Full-Time",
            location: "Bengaluru",
            deadline: "4 days left",
            deadlineBadge: "4 days left",
            urgent: false,
            status: "open",
            minCgpa: "7.50",
            branches: "CSE, IT, ECE, EEE",
            overview:
                "Develop low-latency risk analytics platforms and real-time trade execution engines for Global Markets Engineering teams.",
            skills: ["C++ / Python", "Algorithms", "Probability", "SQL"],
            rounds: [
                { name: "1. Aptitude + CS Fundamentals Test", date: "Oct 25" },
                { name: "2. Technical Interviews (2x)", date: "Nov 01" },
                { name: "3. VP & Hiring Committee Review", date: "Nov 05" },
            ],
        },
        {
            id: 4,
            code: "RP",
            name: "Razorpay",
            match: "90% Match",
            tier: "Dream Tier",
            category: "Dream 12-25L (5)",
            role: "Backend Engineer • Real-Time Payments Core",
            shortRole: "Backend Engineer",
            ctc: "₹24.0 LPA CTC",
            ctcShort: "₹24.0 LPA",
            ctcBreakdown: "Base ₹19.0L + ESOPs + Bonus",
            jobType: "Full-Time",
            location: "Bengaluru",
            deadline: "9 days left",
            deadlineBadge: "9 days left",
            urgent: false,
            status: "open",
            minCgpa: "7.00",
            branches: "CSE, IT, ECE",
            overview:
                "Architect fault-tolerant payment gateways handling millions of daily UPI and card transactions with strict SLAs and observability.",
            skills: ["Go / Node.js", "PostgreSQL", "Kafka", "Redis"],
            rounds: [
                { name: "1. Online Coding Assessment", date: "Oct 30" },
                { name: "2. Machine Coding & DB Design", date: "Nov 06" },
                { name: "3. Culture Fit & Tech Deep Dive", date: "Nov 10" },
            ],
        },
        {
            id: 5,
            code: "CS",
            name: "Cisco Systems",
            match: null,
            tier: null,
            category: "Dream 12-25L (5)",
            role: "Network & Cloud Software Engineer • Silicon & OS",
            shortRole: "Network & Cloud Software Engineer",
            ctc: "₹21.5 LPA CTC",
            ctcShort: "₹21.5 LPA",
            ctcBreakdown: "Base ₹16.5L + Bonus + Benefits",
            jobType: "Full-Time",
            location: "Bengaluru",
            deadline: null,
            deadlineBadge: "Applied",
            urgent: false,
            status: "applied",
            minCgpa: "7.00",
            branches: "CSE, IT, ECE, EEE",
            overview:
                "Build next-generation cloud networking control planes, telemetry agents, and high-throughput routing software for enterprise infrastructure.",
            skills: ["C / Python", "Computer Networks", "Linux", "Cloud"],
            rounds: [
                { name: "1. CodeSignal Online Assessment", date: "Completed" },
                { name: "2. Technical Interviews (2x)", date: "Scheduled" },
                { name: "3. HR & Offer Discussion", date: "Pending" },
            ],
        },
    ]);

    const filteredDrives = drives.filter((drive) => {
        const matchesSearch =
            drive.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            drive.role.toLowerCase().includes(searchQuery.toLowerCase());

        if (!matchesSearch) return false;

        if (activeFilter === "All Eligible (14)") return true;
        if (activeFilter === "Closing in 48h (2)") return drive.urgent;
        if (activeFilter === "Internship + PPO (3)") return drive.jobType.includes("Intern");
        return drive.category === activeFilter;
    });

    const selectedDrive =
        drives.find((d) => d.id === selectedId) || filteredDrives[0] || drives[0];

    const handleApply = (driveId) => {
        setDrives((prev) =>
            prev.map((d) => (d.id === driveId ? { ...d, status: "applied" } : d))
        );
    };

    return (
        <div className="bg-[#FBF9F5] w-full min-h-screen px-4 sm:px-8 lg:px-10 py-6 flex flex-col gap-6 box-border">
            {/* 1. Top Header & Search + Filter Card */}
            <div className="w-full flex flex-col gap-4 p-6 sm:p-8 bg-gradient-to-r from-[#FFFFFF] via-[#FDFBF8] to-[#FAF2E8] rounded-2xl border border-[#EFE9E1] shadow-xs">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex flex-col gap-2">
                        {/* Top 2 Pill Badges */}
                        <div className="flex flex-row flex-wrap gap-2.5">
                            <span className="px-3 py-1 bg-[#F5F2EB] rounded-full text-[11px] font-semibold text-[#8D471C]">
                                • 14 Eligible Drives Open
                            </span>
                            <span className="px-3 py-1 bg-[#F5F2EB] rounded-full text-[11px] font-semibold text-[#57534E]">
                                Matched to CSE • 8.92 CGPA
                            </span>
                        </div>

                        {/* Heading & Subtitle */}
                        <h1 className="text-3xl font-extrabold text-[#1A1715] m-0 tracking-tight">
                            Placement Drives
                        </h1>
                        <p className="text-xs sm:text-sm text-[#78716C] m-0 max-w-2xl">
                            Browse verified campus recruitment drives and inspect eligibility criteria, compensation, and interview rounds.
                        </p>
                    </div>

                    {/* Search Bar */}
                    <div className="w-full lg:w-80 shrink-0">
                        <div className="flex items-center gap-2.5 bg-[#FAF6F1] border border-[#E5DFD7] rounded-full px-4 py-2.5 focus-within:border-[#8D471C] transition-colors">
                            <i className="fa-solid fa-magnifying-glass text-[#8C7E74] text-xs"></i>
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search company or role..."
                                className="bg-transparent border-none outline-none text-xs text-[#1A1715] placeholder-[#8C7E74] w-full"
                            />
                        </div>
                    </div>
                </div>

                {/* 5 Filter Buttons */}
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

            {/* 2. Main Split Section: Left Drives List + Right Drive Inspector */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full items-start">
                {/* ================= LEFT COLUMN: Drives List ================= */}
                <div className="lg:col-span-7 flex flex-col gap-3.5">
                    {filteredDrives.length === 0 ? (
                        <div className="bg-white border border-[#EFE9E1] rounded-2xl p-8 text-center text-sm text-[#78716C]">
                            No drives match your current search or filter.
                        </div>
                    ) : (
                        filteredDrives.map((drive) => {
                            const isSelected = selectedDrive?.id === drive.id;
                            return (
                                <div
                                    key={drive.id}
                                    onClick={() => setSelectedId(drive.id)}
                                    className={`w-full bg-[#FFFFFF] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center gap-4 border cursor-pointer transition-all shadow-xs ${
                                        isSelected
                                            ? "border-[#8D471C] ring-1 ring-[#8D471C]/15"
                                            : "border-[#EFE9E1] hover:border-[#D6C7B8]"
                                    }`}
                                >
                                    {/* Left Avatar Box */}
                                    <div className="w-12 h-12 rounded-xl bg-[#FAF4EE] border border-[#EFE2D6] flex items-center justify-center text-[#8D471C] font-bold text-sm shrink-0">
                                        {drive.code}
                                    </div>

                                    {/* Middle Details */}
                                    <div className="flex flex-col gap-1 flex-1 min-w-0">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h2 className="text-base font-bold text-[#1A1715] m-0">
                                                {drive.name}
                                            </h2>

                                            {drive.match && (
                                                <span className="bg-[#FAF2EA] border border-[#EFE2D6] text-[#8D471C] text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                                                    {drive.match}
                                                </span>
                                            )}

                                            {drive.tier && (
                                                <span className="bg-[#F5F2EB] text-[#57534E] text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                                                    {drive.tier}
                                                </span>
                                            )}

                                            {drive.status === "applied" && (
                                                <span className="bg-[#F5F2EB] border border-[#E5DFD7] text-[#57534E] text-[11px] font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                                                    <i className="fa-regular fa-circle-check text-[#8D471C]"></i>
                                                    Applied
                                                </span>
                                            )}
                                        </div>

                                        <p className="text-xs text-[#6B625B] m-0">
                                            {drive.role}
                                        </p>

                                        <div className="flex flex-wrap items-center gap-3.5 text-xs text-[#57534E] font-medium mt-1">
                                            <span className="flex items-center gap-1.5">
                                                <i className="fa-regular fa-credit-card text-[#8D471C]"></i>
                                                {drive.ctc}
                                            </span>
                                            <span className="flex items-center gap-1.5">
                                                <i className="fa-solid fa-location-dot text-[#8D471C]"></i>
                                                {drive.location}
                                            </span>
                                            {drive.deadline && (
                                                <span
                                                    className={`flex items-center gap-1.5 font-semibold ${
                                                        drive.urgent ? "text-[#DC2626]" : "text-[#57534E]"
                                                    }`}
                                                >
                                                    <i className="fa-regular fa-clock"></i>
                                                    {drive.deadline}
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Right Action Buttons */}
                                    <div
                                        className="flex sm:flex-col items-center sm:items-end justify-start gap-2 sm:ml-auto shrink-0"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        {isSelected ? (
                                            <button
                                                type="button"
                                                onClick={() => setSelectedId(drive.id)}
                                                className="px-4 py-1.5 rounded-full bg-[#F5F2EB] border border-[#E5DFD7] text-[#57534E] text-xs font-semibold cursor-pointer"
                                            >
                                                Inspecting
                                            </button>
                                        ) : drive.status !== "applied" ? (
                                            <>
                                                <button
                                                    type="button"
                                                    onClick={() => handleApply(drive.id)}
                                                    className="px-5 py-2 rounded-full bg-[#8D471C] hover:bg-[#793C15] text-white text-xs font-bold cursor-pointer transition-colors"
                                                >
                                                    Apply Now
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => setSelectedId(drive.id)}
                                                    className="px-4 py-1.5 rounded-full bg-[#FAF6F1] hover:bg-[#F0ECE4] border border-[#E5DFD7] text-[#44403C] text-xs font-semibold cursor-pointer transition-colors"
                                                >
                                                    View Details
                                                </button>
                                            </>
                                        ) : (
                                            <button
                                                type="button"
                                                onClick={() => setSelectedId(drive.id)}
                                                className="px-4 py-2 rounded-full bg-[#FAF6F1] hover:bg-[#F0ECE4] border border-[#E5DFD7] text-[#44403C] text-xs font-semibold cursor-pointer transition-colors"
                                            >
                                                View Status
                                            </button>
                                        )}
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>

                {/* ================= RIGHT COLUMN: Selected Drive Inspector ================= */}
                {selectedDrive && (
                    <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#EFE9E1] rounded-2xl p-6 shadow-xs flex flex-col gap-5">
                        {/* Header */}
                        <div className="flex items-start gap-3.5">
                            <div className="w-11 h-11 rounded-xl bg-[#FAF4EE] border border-[#EFE2D6] flex items-center justify-center text-[#8D471C] font-bold text-sm shrink-0">
                                {selectedDrive.code}
                            </div>
                            <div className="flex-1 min-w-0">
                                <h2 className="text-base font-extrabold text-[#1A1715] m-0">
                                    {selectedDrive.name}
                                </h2>
                                <p className="text-xs text-[#78716C] mt-0.5 mb-0">
                                    {selectedDrive.shortRole}
                                </p>
                            </div>
                            <span
                                className={`text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0 ${
                                    selectedDrive.urgent
                                        ? "bg-[#FEF2F2] text-[#DC2626] border border-[#FECACA]"
                                        : "bg-[#FAF2EA] text-[#8D471C] border border-[#EFE2D6]"
                                }`}
                            >
                                {selectedDrive.deadlineBadge}
                            </span>
                        </div>

                        {/* CTC & Job Type Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="bg-[#FAF6F1] border border-[#F2ECE5] rounded-xl p-3.5">
                                <span className="block text-[11px] text-[#78716C] font-medium">
                                    Total CTC
                                </span>
                                <div className="text-lg font-extrabold text-[#1A1715] mt-0.5">
                                    {selectedDrive.ctcShort}
                                </div>
                                <span className="block text-[11px] text-[#78716C] mt-0.5">
                                    {selectedDrive.ctcBreakdown}
                                </span>
                            </div>
                            <div className="bg-[#FAF6F1] border border-[#F2ECE5] rounded-xl p-3.5">
                                <span className="block text-[11px] text-[#78716C] font-medium">
                                    Job Type &amp; Location
                                </span>
                                <div className="text-base font-extrabold text-[#1A1715] mt-0.5">
                                    {selectedDrive.jobType}
                                </div>
                                <span className="block text-[11px] text-[#78716C] mt-0.5">
                                    {selectedDrive.location}
                                </span>
                            </div>
                        </div>

                        {/* Your Eligibility Check */}
                        <div className="bg-[#FAF6F1] border border-[#EFE9E1] rounded-xl p-4 flex flex-col gap-2.5">
                            <h3 className="text-xs font-extrabold text-[#1A1715] m-0">
                                Your Eligibility Check
                            </h3>
                            <div className="flex items-center justify-between text-xs">
                                <span className="text-[#57534E]">
                                    Minimum CGPA: {selectedDrive.minCgpa}
                                </span>
                                <span className="font-semibold text-[#1A1715] flex items-center gap-1.5">
                                    <i className="fa-regular fa-circle-check text-[#8D471C]"></i>
                                    8.92 (Eligible)
                                </span>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                                <span className="text-[#57534E]">Backlog Policy: 0 Active</span>
                                <span className="font-semibold text-[#1A1715] flex items-center gap-1.5">
                                    <i className="fa-regular fa-circle-check text-[#8D471C]"></i>
                                    0 Backlogs
                                </span>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                                <span className="text-[#57534E]">
                                    Branches: {selectedDrive.branches}
                                </span>
                                <span className="font-semibold text-[#1A1715] flex items-center gap-1.5">
                                    <i className="fa-regular fa-circle-check text-[#8D471C]"></i>
                                    CSE Matched
                                </span>
                            </div>
                        </div>

                        {/* Role Overview */}
                        <div className="flex flex-col gap-2.5">
                            <h3 className="text-xs font-extrabold text-[#1A1715] m-0">
                                Role Overview
                            </h3>
                            <p className="text-xs text-[#57534E] leading-relaxed m-0">
                                {selectedDrive.overview}
                            </p>
                            <div className="flex flex-wrap gap-2 mt-1">
                                {selectedDrive.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="bg-[#FAF6F1] border border-[#EFE9E1] text-[#44403C] text-[11px] font-semibold px-2.5 py-1 rounded-full"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Selection Process */}
                        <div className="flex flex-col gap-2.5">
                            <h3 className="text-xs font-extrabold text-[#1A1715] m-0">
                                Selection Process
                            </h3>
                            <div className="flex flex-col gap-2">
                                {selectedDrive.rounds.map((round, i) => (
                                    <div
                                        key={i}
                                        className="bg-[#FAF6F1] border border-[#F2ECE5] rounded-xl px-3.5 py-2.5 flex items-center justify-between text-xs"
                                    >
                                        <span className="font-semibold text-[#1A1715]">
                                            {round.name}
                                        </span>
                                        <span className="text-[11px] text-[#78716C] font-medium">
                                            {round.date}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Bottom CTA Buttons */}
                        <div className="flex flex-col gap-2.5 pt-1">
                            {selectedDrive.status === "applied" ? (
                                <button
                                    type="button"
                                    disabled
                                    className="w-full bg-[#F5F2EB] border border-[#E5DFD7] text-[#57534E] text-xs font-bold py-3 px-4 rounded-full flex items-center justify-center gap-2"
                                >
                                    <i className="fa-regular fa-circle-check text-[#8D471C]"></i>
                                    <span>Applied with Master Resume (v3.4)</span>
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    onClick={() => handleApply(selectedDrive.id)}
                                    className="w-full bg-[#8D471C] hover:bg-[#793C15] text-white text-xs font-bold py-3 px-4 rounded-full flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-xs"
                                >
                                    <i className="fa-regular fa-paper-plane"></i>
                                    <span>Apply with Master Resume (v3.4)</span>
                                </button>
                            )}
                            <button
                                type="button"
                                className="w-full bg-[#FAF8F5] hover:bg-[#F0ECE4] text-[#292524] border border-[#E5DFD7] text-xs font-semibold py-2.5 px-4 rounded-full flex items-center justify-center gap-2 cursor-pointer transition-colors"
                            >
                                <i className="fa-solid fa-download text-xs"></i>
                                <span>Download Job Description [PDF]</span>
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* 3. Bottom Page Footer */}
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
