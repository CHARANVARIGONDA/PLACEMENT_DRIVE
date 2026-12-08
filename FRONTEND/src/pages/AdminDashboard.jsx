import { useState } from "react";
import logo from "../assets/logo.png";

export default function AdminDashboard() {
    const [activeFilter, setActiveFilter] = useState("All Students (2,480)");
    const [searchQuery, setSearchQuery] = useState("");

    const [students, setStudents] = useState([
        {
            id: 1,
            initials: "AV",
            name: "Aditya Verma",
            roll: "21BCE10482",
            branch: "CSE",
            status: "Verified",
            meta: "CSE • CGPA 8.92 • 0 Backlogs • 1 Offer (₹24.5 LPA)",
            action: "Inspect",
            auditType: "verified",
        },
        {
            id: 2,
            initials: "SK",
            name: "Sneha Kulkarni",
            roll: "21BCE10219",
            branch: "CSE",
            status: "Pending CGPA Audit",
            meta: "CSE • CGPA 9.18 • 0 Backlogs • Transcript Uploaded",
            action: "Verify Now",
            auditType: "pending",
        },
        {
            id: 3,
            initials: "RD",
            name: "Rohan Deshmukh",
            roll: "21BEC10844",
            branch: "ECE",
            status: "Verified",
            meta: "ECE • CGPA 8.15 • 0 Backlogs • 12 Applications",
            action: "Inspect",
            auditType: "verified",
        },
        {
            id: 4,
            initials: "KM",
            name: "Kabir Malhotra",
            roll: "21BIT10391",
            branch: "IT",
            status: "1 Active Backlog",
            meta: "IT • CGPA 7.42 • Eligible for Tier-2 Only",
            action: "Review",
            auditType: "warning",
        },
        {
            id: 5,
            initials: "AI",
            name: "Ananya Iyer",
            roll: "21BCE10605",
            branch: "CSE",
            status: "Pending Resume Audit",
            meta: "CSE • CGPA 8.76 • 0 Backlogs • Resume v2.1",
            action: "Verify Now",
            auditType: "pending",
        },
    ]);

    const filters = [
        "All Students (2,480)",
        "Pending Audit (19)",
        "CSE (980)",
        "ECE (620)",
        "IT (490)",
    ];

    const statCards = [
        {
            title: "VERIFIED STUDENTS",
            value: "2,480",
            sub: "96.2% of 2026 batch verified",
            icon: <i className="fa-solid fa-graduation-cap"></i>,
            highlight: false,
        },
        {
            title: "ACTIVE COORDINATORS",
            value: "14",
            sub: "Across 6 engineering depts",
            icon: <i className="fa-solid fa-user-tie"></i>,
            highlight: false,
        },
        {
            title: "PENDING AUDITS",
            value: "19",
            sub: "CGPA & backlog verification",
            icon: <i className="fa-regular fa-clipboard"></i>,
            highlight: true,
        },
        {
            title: "PLACEMENT RATE",
            value: "78.4%",
            sub: "Average CTC: ₹16.8 LPA",
            icon: <i className="fa-solid fa-chart-line"></i>,
            highlight: false,
        },
    ];

    const coordinators = [
        { name: "Dr. Meera Nair", meta: "CSE Lead • 12 Active Drives" },
        { name: "Prof. Arvind Rao", meta: "ECE Lead • 8 Active Drives" },
        { name: "Prof. Kavita Joshi", meta: "IT & FinTech • 6 Active Drives" },
    ];

    const policies = [
        { label: "Super-Dream Upgrade", value: "> ₹30.0 LPA" },
        { label: "Registrar CGPA Lock", value: "Enabled" },
        { label: "Student Registration", value: "Open (2026)" },
    ];

    const handleVerifyStudent = (studentId) => {
        setStudents((prev) =>
            prev.map((s) =>
                s.id === studentId
                    ? { ...s, status: "Verified", action: "Inspect", auditType: "verified" }
                    : s
            )
        );
    };

    const filteredStudents = students.filter((s) => {
        const matchesSearch =
            s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.roll.toLowerCase().includes(searchQuery.toLowerCase());
        if (!matchesSearch) return false;

        if (activeFilter === "All Students (2,480)") return true;
        if (activeFilter === "Pending Audit (19)") return s.auditType === "pending";
        if (activeFilter === "CSE (980)") return s.branch === "CSE";
        if (activeFilter === "ECE (620)") return s.branch === "ECE";
        if (activeFilter === "IT (490)") return s.branch === "IT";
        return true;
    });

    return (
        <div className="bg-[#FBF9F5] w-full min-h-screen px-4 sm:px-8 lg:px-10 py-6 flex flex-col gap-6 box-border">
            {/* 1. Top Header Banner */}
            <div className="w-full bg-gradient-to-r from-[#FFFFFF] via-[#FDFBF8] to-[#FAF2E8] border border-[#EFE9E1] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
                <div className="flex flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                        <span className="px-3 py-1 bg-[#F5F2EB] rounded-full text-[11px] font-semibold text-[#8D471C]">
                            • Institutional Governance
                        </span>
                        <span className="px-3 py-1 bg-[#F5F2EB] rounded-full text-[11px] font-semibold text-[#57534E]">
                            19 Pending Student Audits
                        </span>
                    </div>
                    <h1 className="text-3xl font-extrabold text-[#1A1715] m-0 tracking-tight">
                        Admin Dashboard
                    </h1>
                    <p className="text-xs sm:text-sm text-[#78716C] m-0 max-w-xl">
                        Verify student academic records, manage placement coordinators, and govern campus-wide placement rules.
                    </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                    <button
                        type="button"
                        className="flex items-center gap-2 bg-[#8D471C] hover:bg-[#793C15] text-white text-xs font-bold px-5 py-2.5 rounded-full cursor-pointer transition-colors"
                    >
                        <i className="fa-solid fa-user-plus"></i>
                        <span>Add Coordinator</span>
                    </button>
                    <button
                        type="button"
                        className="flex items-center gap-2 bg-[#FAF8F5] hover:bg-[#F0ECE4] text-[#44403C] border border-[#E2DCD4] text-xs font-semibold px-4 py-2.5 rounded-full cursor-pointer transition-colors"
                    >
                        <i className="fa-solid fa-file-import text-xs"></i>
                        <span>Import Students [CSV]</span>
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
                {/* Left Column: Student Directory & Verification */}
                <div className="lg:col-span-8 bg-white border border-[#EFE9E1] rounded-2xl p-6 shadow-xs flex flex-col gap-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                            <h2 className="text-base font-extrabold text-[#1A1715] m-0">
                                Student Directory &amp; Verification
                            </h2>
                            <p className="text-xs text-[#78716C] mt-0.5 mb-0">
                                Audit CGPA, backlogs, and placement eligibility across branches
                            </p>
                        </div>

                        <div className="flex items-center gap-2 bg-[#FAF6F1] border border-[#E5DFD7] rounded-full px-3.5 py-2 w-full sm:w-64 focus-within:border-[#8D471C]">
                            <i className="fa-solid fa-magnifying-glass text-[#8C7E74] text-xs"></i>
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search roll no or name..."
                                className="bg-transparent border-none outline-none text-xs text-[#1A1715] placeholder-[#8C7E74] w-full"
                            />
                        </div>
                    </div>

                    {/* Filter Pills */}
                    <div className="flex flex-wrap gap-2">
                        {filters.map((filter) => (
                            <button
                                key={filter}
                                type="button"
                                onClick={() => setActiveFilter(filter)}
                                className={`px-3.5 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                                    activeFilter === filter
                                        ? "bg-[#EFE9E1] text-[#1A1715] border border-[#E2D9CE] font-bold"
                                        : "bg-[#FAF6F1] border border-[#E5DFD7] text-[#57534E] hover:bg-[#F0ECE4]"
                                }`}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>

                    {/* Student Rows */}
                    <div className="flex flex-col gap-3">
                        {filteredStudents.map((student) => (
                            <div
                                key={student.id}
                                className="bg-[#FAF8F5] border border-[#F2ECE5] rounded-xl px-4 py-3.5 flex flex-col sm:flex-row sm:items-center gap-3.5"
                            >
                                <div className="w-10 h-10 rounded-full bg-white border border-[#EFE2D6] flex items-center justify-center text-[#8D471C] font-bold text-xs shrink-0">
                                    {student.initials}
                                </div>

                                <div className="flex-1 min-w-0">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="text-sm font-bold text-[#1A1715]">
                                            {student.name}
                                        </span>
                                        <span className="text-[11px] text-[#78716C] font-medium">
                                            {student.roll}
                                        </span>
                                        <span
                                            className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                                                student.auditType === "warning"
                                                    ? "bg-[#FEF2F2] text-[#DC2626] border border-[#FECACA]"
                                                    : student.auditType === "pending"
                                                    ? "bg-[#FAF2EA] text-[#8D471C] border border-[#EFE2D6]"
                                                    : "bg-[#F5F2EB] text-[#57534E] border border-[#E5DFD7]"
                                            }`}
                                        >
                                            {student.status}
                                        </span>
                                    </div>
                                    <p className="text-[11px] text-[#6B625B] mt-0.5 mb-0">
                                        {student.meta}
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        if (student.auditType === "pending") {
                                            handleVerifyStudent(student.id);
                                        }
                                    }}
                                    className={`px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer shrink-0 transition-colors self-start sm:self-center ${
                                        student.auditType === "pending"
                                            ? "bg-[#8D471C] hover:bg-[#793C15] text-white"
                                            : "bg-white hover:bg-[#F0ECE4] text-[#44403C] border border-[#E5DFD7]"
                                    }`}
                                >
                                    {student.action}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Column: Coordinators & Placement Policies */}
                <div className="lg:col-span-4 flex flex-col gap-6">
                    {/* Coordinators Card */}
                    <div className="bg-white border border-[#EFE9E1] rounded-2xl p-6 shadow-xs flex flex-col gap-4">
                        <div className="flex items-start justify-between">
                            <div>
                                <h2 className="text-base font-extrabold text-[#1A1715] m-0">
                                    Coordinators
                                </h2>
                                <p className="text-xs text-[#78716C] mt-0.5 mb-0">
                                    Department TPO Leads
                                </p>
                            </div>
                            <button
                                type="button"
                                className="text-xs font-bold text-[#8D471C] hover:underline bg-transparent border-none cursor-pointer p-0"
                            >
                                + Assign
                            </button>
                        </div>

                        <div className="flex flex-col gap-2.5">
                            {coordinators.map((coord, idx) => (
                                <div
                                    key={idx}
                                    className="bg-[#FAF6F1] border border-[#F2ECE5] rounded-xl px-4 py-3 flex items-center justify-between gap-2"
                                >
                                    <div>
                                        <h4 className="text-xs font-bold text-[#1A1715] m-0">
                                            {coord.name}
                                        </h4>
                                        <p className="text-[11px] text-[#78716C] mt-0.5 mb-0">
                                            {coord.meta}
                                        </p>
                                    </div>
                                    <span className="bg-white border border-[#E5DFD7] text-[#57534E] text-[10px] font-semibold px-2.5 py-0.5 rounded-full">
                                        Active
                                    </span>
                                </div>
                            ))}
                        </div>

                        <button
                            type="button"
                            className="w-full bg-[#8D471C] hover:bg-[#793C15] text-white text-xs font-bold py-2.5 px-4 rounded-full flex items-center justify-center gap-2 cursor-pointer transition-colors"
                        >
                            <i className="fa-solid fa-users-gear"></i>
                            <span>Manage Coordinator Roles</span>
                        </button>
                    </div>

                    {/* Placement Policies Card */}
                    <div className="bg-white border border-[#EFE9E1] rounded-2xl p-6 shadow-xs flex flex-col gap-4">
                        <div className="flex items-start justify-between">
                            <div>
                                <h2 className="text-base font-extrabold text-[#1A1715] m-0">
                                    Placement Policies
                                </h2>
                                <p className="text-xs text-[#78716C] mt-0.5 mb-0">
                                    Global 2025–26 Rules
                                </p>
                            </div>
                            <span className="w-7 h-7 rounded-full bg-[#FAF6F1] border border-[#EFE2D6] flex items-center justify-center text-[#8D471C] text-xs">
                                <i className="fa-solid fa-sliders"></i>
                            </span>
                        </div>

                        <div className="flex flex-col gap-3">
                            {policies.map((pol, idx) => (
                                <div
                                    key={idx}
                                    className="flex items-center justify-between text-xs"
                                >
                                    <span className="text-[#44403C]">{pol.label}</span>
                                    <span className="font-bold text-[#1A1715]">{pol.value}</span>
                                </div>
                            ))}
                        </div>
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
