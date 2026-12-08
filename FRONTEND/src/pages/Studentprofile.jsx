import { useState, useRef } from "react";

export default function Studentprofile() {
    const fileInputRef = useRef(null);
    const [resumeInfo, setResumeInfo] = useState({
        name: "Aditya_Verma_SDE_v3.4.pdf",
        size: "248 KB",
        updated: "Updated 3 days ago",
        url: null,
    });
    const [uploading, setUploading] = useState(false);
    const [resumeMsg, setResumeMsg] = useState({ type: "", text: "" });
    const [skills, setSkills] = useState([
        "Java",
        "TypeScript",
        "React & Next.js",
        "Node.js",
        "PostgreSQL",
        "AWS Cloud",
        "Docker & Kubernetes",
        "System Design",
    ]);
    const [addingSkill, setAddingSkill] = useState(false);
    const [newSkill, setNewSkill] = useState("");

    const statCards = [
        {
            heading: "CUMULATIVE CGPA",
            icon: <i className="fa-solid fa-graduation-cap"></i>,
            value: "8.92",
            badge: "Top 8%",
            description: "out of 10.0 scale",
        },
        {
            heading: "ACTIVE BACKLOGS",
            icon: <i className="fa-regular fa-circle-check"></i>,
            value: "00",
            description: "• 0 history of arrears • Clean",
        },
        {
            heading: "ACADEMIC BRANCH",
            icon: <i className="fa-solid fa-microchip"></i>,
            value: "CSE",
            description: "Computer Science & Engg.",
        },
        {
            heading: "GRADUATION BATCH",
            icon: <i className="fa-regular fa-calendar"></i>,
            value: "2026",
            description: "Semester 7 • Final Year",
        },
    ];

    const personalDetails = [
        { label: "Full Legal Name", value: "Aditya Verma" },
        { label: "University Roll Number", value: "21BCE10482" },
        { label: "College Email", value: "aditya.verma2022@vitstudent.ac.in" },
        { label: "Personal Email", value: "aditya.verma.dev@gmail.com" },
        { label: "Mobile Number", value: "+91 98765 43210" },
        { label: "Date of Birth", value: "14 August 2004" },
        { label: "Preferred Work Location", value: "Bengaluru, Hyderabad, Pune" },
        { label: "Current Campus Residence", value: "Men's Hostel Block Q • Room 412" },
    ];

    const academicRecords = [
        {
            label: "Class X (CBSE)",
            score: "96.4%",
            meta: "2020 • Delhi Public School",
        },
        {
            label: "Class XII (CBSE)",
            score: "94.8%",
            meta: "2022 • PCM + CS",
        },
        {
            label: "B.Tech Credits",
            score: "138 / 160",
            meta: "0 Active Backlogs",
        },
    ];

    const semesterSgpa = [
        { sem: "Sem 1", sgpa: "8.74" },
        { sem: "Sem 2", sgpa: "8.85" },
        { sem: "Sem 3", sgpa: "8.90" },
        { sem: "Sem 4", sgpa: "9.05" },
        { sem: "Sem 5", sgpa: "8.98" },
        { sem: "Sem 6", sgpa: "9.02" },
    ];

    const certifications = [
        {
            icon: <i className="fa-solid fa-award"></i>,
            title: "AWS Certified Cloud Practitioner",
            meta: "Issued May 2025 • Credential Verified",
        },
        {
            icon: <i className="fa-solid fa-code"></i>,
            title: "Meta Back-End Developer Specialization",
            meta: "Issued Jan 2025 • Coursera Honors",
        },
    ];

    const eligibilityItems = [
        { label: "CGPA Threshold", value: "8.92 (Passed)" },
        { label: "Backlog Registry", value: "0 Active • Clean" },
        { label: "TPO Attendance", value: "86.4% Passed" },
        { label: "Placement Policy", value: "Signed" },
    ];

    const externalProfiles = [
        {
            icon: <i className="fa-brands fa-github"></i>,
            name: "GitHub",
            url: "github.com/adityaverma-dev",
        },
        {
            icon: <i className="fa-brands fa-linkedin"></i>,
            name: "LinkedIn",
            url: "linkedin.com/in/adityaverma26",
        },
        {
            icon: <i className="fa-solid fa-laptop-code"></i>,
            name: "LeetCode",
            url: "480+ Solved • Rating 1,842",
        },
    ];

    const handleAddSkill = (e) => {
        e.preventDefault();
        const trimmed = newSkill.trim();
        if (trimmed && !skills.includes(trimmed)) {
            setSkills([...skills, trimmed]);
        }
        setNewSkill("");
        setAddingSkill(false);
    };
    const uploadResume = async (file) => {
        setUploading(true);
        setResumeMsg({ type: "", text: "" });

        try {
            const formData = new FormData();
            formData.append("resume", file);

            const response = await fetch("http://localhost:3000/api/upload-resume", {
                method: "POST",
                credentials: "include",
                body: formData,
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to upload resume.");
            }

            const sizeInKb = Math.max(1, Math.round(file.size / 1024));
            setResumeInfo({
                name: file.name,
                size: `${sizeInKb} KB`,
                updated: "Updated just now",
                url: data.fileUrl || URL.createObjectURL(file),
            });
            setResumeMsg({ type: "success", text: "Resume uploaded successfully!" });
        } catch (err) {
            setResumeMsg({
                type: "error",
                text: err.message || "Could not connect to upload server.",
            });
        } finally {
            setUploading(false);
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0]; // Grab the 1st selected file
        if (!file) return;

        // 1. Quick Frontend Validation (good UX before hitting server)
        if (file.type !== "application/pdf") {
            setResumeMsg({ type: "error", text: "Only PDF files are allowed!" });
            e.target.value = "";
            return;
        }

        if (file.size > 2 * 1024 * 1024) { // 2 MB in bytes
            setResumeMsg({ type: "error", text: "File must be under 2 MB!" });
            e.target.value = "";
            return;
        }

        uploadResume(file);
        e.target.value = "";
    };

    const handlePreviewPdf = () => {
        if (resumeInfo.url) {
            window.open(resumeInfo.url, "_blank", "noopener,noreferrer");
        } else {
            setResumeMsg({
                type: "error",
                text: "Upload a PDF first to preview it here.",
            });
        }
    };

    return (
        <div className="w-full min-h-screen bg-[#FAF2EA] px-4 sm:px-8 lg:px-12 py-6 box-border flex flex-col gap-6">
            {/* 1. Top Profile Header Card */}
            <div className="w-full bg-gradient-to-r from-[#FFFFFF] to-[#FCF7F1] border border-[#EFE9E1] rounded-2xl px-6 sm:px-9 py-6 flex flex-col md:flex-row md:items-center gap-5 shadow-xs">
                {/* Avatar */}
                <div className="w-16 h-16 rounded-full bg-[#FAF2EA] border border-[#EFE2D6] flex items-center justify-center text-[#8D471C] font-bold text-xl shrink-0">
                    AV
                </div>

                {/* Identity Info */}
                <div className="flex flex-col gap-1">
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="bg-[#FAF2EA] border border-[#EFE2D6] text-[#8D471C] text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                            • TPO Verified Profile
                        </span>
                        <span className="bg-[#F5F2EE] text-[#6B625B] text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                            98% Complete
                        </span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1A1715] m-0 tracking-tight">
                        Aditya Verma
                    </h1>
                    <p className="text-xs sm:text-sm text-[#78716C] m-0">
                        Roll No: <strong className="text-[#1A1715]">21BCE10482</strong> • B.Tech Computer Science &amp; Engineering • 2026 Batch
                    </p>
                </div>

                {/* Right Action Buttons */}
                <div className="flex items-center gap-3 md:ml-auto shrink-0">
                    <button
                        type="button"
                        className="flex items-center gap-2 bg-[#8D471C] hover:bg-[#793C15] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full cursor-pointer transition-colors shadow-xs"
                    >
                        <i className="fa-solid fa-pencil text-xs"></i>
                        <span>Edit Profile</span>
                    </button>
                    <button
                        type="button"
                        className="flex items-center gap-2 bg-[#FAF8F5] hover:bg-[#F0ECE4] text-[#44403C] border border-[#E2DCD4] text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full cursor-pointer transition-colors"
                    >
                        <i className="fa-solid fa-download text-xs"></i>
                        <span>Resume [PDF]</span>
                    </button>
                </div>
            </div>

            {/* 2. Top 4 Stat Cards Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {statCards.map((card, index) => (
                    <div
                        key={index}
                        className="bg-white border border-[#EFE9E1] rounded-2xl p-5 flex flex-col justify-between shadow-xs"
                    >
                        <div className="flex items-center justify-between">
                            <h3 className="text-[11px] font-bold tracking-wider text-[#6B625B] m-0">
                                {card.heading}
                            </h3>
                            <span className="w-8 h-8 rounded-full bg-[#FAF5EE] text-[#8D471C] flex items-center justify-center text-sm">
                                {card.icon}
                            </span>
                        </div>

                        <div className="text-3xl font-extrabold text-[#1A1715] my-3">
                            {card.value}
                        </div>

                        <p className="text-xs text-[#78716C] m-0 flex items-center gap-1.5">
                            {card.badge && (
                                <span className="bg-[#FAF2EA] text-[#8D471C] font-bold px-2 py-0.5 rounded-full text-[11px]">
                                    {card.badge}
                                </span>
                            )}
                            <span>{card.description}</span>
                        </p>
                    </div>
                ))}
            </div>

            {/* 3. Main Split Section: Left (flex-[2]) & Right (flex-[1]) */}
            <div className="flex flex-col lg:flex-row gap-6 w-full">
                {/* ================= LEFT COLUMN ================= */}
                <div className="lg:flex-[2] flex flex-col gap-6">
                    {/* A. Personal & Contact Details Card */}
                    <div className="bg-white border border-[#EFE9E1] rounded-2xl p-6 shadow-xs">
                        <div className="flex items-start justify-between gap-4 mb-5">
                            <div>
                                <h2 className="text-base font-extrabold text-[#1A1715] m-0">
                                    Personal &amp; Contact Details
                                </h2>
                                <p className="text-xs text-[#78716C] mt-0.5 mb-0">
                                    Synced with University Registrar &amp; Placement Cell
                                </p>
                            </div>
                            <button
                                type="button"
                                className="bg-[#FAF8F5] hover:bg-[#F0ECE4] text-[#44403C] border border-[#E5DFD7] text-xs font-semibold px-3 py-1.5 rounded-full cursor-pointer shrink-0 transition-colors"
                            >
                                Update Contact
                            </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            {personalDetails.map((item, idx) => (
                                <div
                                    key={idx}
                                    className="bg-[#FAF6F1] border border-[#F2ECE5] rounded-xl px-4 py-3"
                                >
                                    <span className="block text-[11px] text-[#78716C] font-medium">
                                        {item.label}
                                    </span>
                                    <span className="block text-sm font-semibold text-[#1A1715] mt-0.5 break-all">
                                        {item.value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* B. Academic Record Card */}
                    <div className="bg-white border border-[#EFE9E1] rounded-2xl p-6 shadow-xs">
                        <div className="flex items-start justify-between gap-4 mb-5">
                            <div>
                                <h2 className="text-base font-extrabold text-[#1A1715] m-0">
                                    Academic Record
                                </h2>
                                <p className="text-xs text-[#78716C] mt-0.5 mb-0">
                                    Verified transcripts &amp; pre-university scores
                                </p>
                            </div>
                            <span className="bg-[#FAF6F1] border border-[#EFE2D6] text-[#8D471C] text-[11px] font-semibold px-3 py-1 rounded-full flex items-center gap-1.5 shrink-0">
                                <i className="fa-regular fa-circle-check"></i>
                                Registrar Locked
                            </span>
                        </div>

                        {/* Class X, XII & B.Tech Credits */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-5">
                            {academicRecords.map((rec, idx) => (
                                <div
                                    key={idx}
                                    className="bg-[#FAF6F1] border border-[#F2ECE5] rounded-xl p-4"
                                >
                                    <span className="block text-[11px] text-[#78716C] font-medium">
                                        {rec.label}
                                    </span>
                                    <div className="text-xl font-extrabold text-[#1A1715] my-1">
                                        {rec.score}
                                    </div>
                                    <span className="block text-[11px] text-[#78716C]">
                                        {rec.meta}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* Semester-wise SGPA Progression */}
                        <div>
                            <h4 className="text-xs font-bold text-[#57534E] mb-3 mt-0">
                                Semester-wise SGPA Progression
                            </h4>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
                                {semesterSgpa.map((item, idx) => (
                                    <div
                                        key={idx}
                                        className="bg-[#FAF6F1] border border-[#F2ECE5] rounded-xl py-3 px-2 text-center"
                                    >
                                        <span className="block text-[10px] text-[#78716C] font-medium">
                                            {item.sem}
                                        </span>
                                        <span className="block text-base font-extrabold text-[#1A1715] mt-0.5">
                                            {item.sgpa}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* C. Technical Skills & Certifications Card */}
                    <div className="bg-white border border-[#EFE9E1] rounded-2xl p-6 shadow-xs">
                        <div className="flex items-start justify-between gap-4 mb-4">
                            <div>
                                <h2 className="text-base font-extrabold text-[#1A1715] m-0">
                                    Technical Skills &amp; Certifications
                                </h2>
                                <p className="text-xs text-[#78716C] mt-0.5 mb-0">
                                    Indexed for recruiter shortlisting &amp; role matching
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setAddingSkill(!addingSkill)}
                                className="bg-[#FAF8F5] hover:bg-[#F0ECE4] text-[#44403C] border border-[#E5DFD7] text-xs font-semibold px-3 py-1.5 rounded-full cursor-pointer shrink-0 transition-colors"
                            >
                                + Add Skill
                            </button>
                        </div>

                        {/* Optional Inline Add Skill Input */}
                        {addingSkill && (
                            <form onSubmit={handleAddSkill} className="flex gap-2 mb-4">
                                <input
                                    type="text"
                                    value={newSkill}
                                    onChange={(e) => setNewSkill(e.target.value)}
                                    placeholder="e.g. GraphQL, Python..."
                                    autoFocus
                                    className="flex-1 bg-[#FAF6F1] border border-[#E5DFD7] rounded-xl px-3 py-1.5 text-xs outline-none focus:border-[#8D471C]"
                                />
                                <button
                                    type="submit"
                                    className="bg-[#8D471C] text-white text-xs font-semibold px-3.5 py-1.5 rounded-xl cursor-pointer"
                                >
                                    Save
                                </button>
                            </form>
                        )}

                        {/* Skill Chips */}
                        <div className="flex flex-wrap gap-2 mb-5">
                            {skills.map((skill, idx) => (
                                <span
                                    key={idx}
                                    className="bg-[#FAF6F1] border border-[#EFE9E1] text-[#292524] text-xs font-semibold px-3 py-1.5 rounded-full"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>

                        {/* Certifications Row */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            {certifications.map((cert, idx) => (
                                <div
                                    key={idx}
                                    className="bg-[#FAF6F1] border border-[#F2ECE5] rounded-xl p-3.5 flex items-center gap-3"
                                >
                                    <div className="w-9 h-9 rounded-full bg-white border border-[#EFE2D6] flex items-center justify-center text-[#8D471C] text-sm shrink-0">
                                        {cert.icon}
                                    </div>
                                    <div>
                                        <h4 className="text-xs font-bold text-[#1A1715] m-0">
                                            {cert.title}
                                        </h4>
                                        <p className="text-[11px] text-[#78716C] mt-0.5 mb-0">
                                            {cert.meta}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ================= RIGHT COLUMN ================= */}
                <div className="lg:flex-[1] flex flex-col gap-6">
                    {/* 1. Master Resume Card */}
                    <div className="bg-white border border-[#EFE9E1] rounded-2xl p-6 shadow-xs flex flex-col gap-4">
                        <div className="flex items-start justify-between gap-2">
                            <div>
                                <h2 className="text-base font-extrabold text-[#1A1715] m-0">
                                    Master Resume
                                </h2>
                                <p className="text-xs text-[#78716C] mt-0.5 mb-0">
                                    Attached to active drive applications
                                </p>
                            </div>
                            <span className="bg-[#FAF2EA] border border-[#EFE2D6] text-[#8D471C] text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0">
                                94/100 ATS
                            </span>
                        </div>

                        {/* Resume File Box */}
                        <div className="bg-[#FAF6F1] border border-[#EFE9E1] rounded-xl p-3.5 flex items-center gap-3">
                            <div className="w-9 h-9 rounded-lg bg-white border border-[#EFE2D6] flex items-center justify-center text-[#8D471C] text-sm shrink-0">
                                <i className="fa-regular fa-file-lines"></i>
                            </div>
                            <div className="min-w-0">
                                <h4 className="text-xs font-bold text-[#1A1715] m-0 truncate">
                                    {resumeInfo.name}
                                </h4>
                                <p className="text-[11px] text-[#78716C] mt-0.5 mb-0">
                                    {resumeInfo.size} • {resumeInfo.updated}
                                </p>
                            </div>
                        </div>

                        {/* Hidden File Input */}
                        <input
                            type="file"
                            accept="application/pdf"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            className="hidden"
                        />

                        {/* Upload Status Message */}
                        {resumeMsg.text && (
                            <div
                                className={`text-[11px] font-medium px-3 py-2 rounded-lg border ${
                                    resumeMsg.type === "error"
                                        ? "bg-[#FEF2F2] text-[#991B1B] border-[#FCA5A5]"
                                        : "bg-[#F0FDF4] text-[#166534] border-[#86EFAC]"
                                }`}
                            >
                                {resumeMsg.text}
                            </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex flex-col gap-2.5">
                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                disabled={uploading}
                                className="w-full bg-[#8D471C] hover:bg-[#793C15] disabled:opacity-60 text-white text-xs font-bold py-2.5 px-4 rounded-full flex items-center justify-center gap-2 cursor-pointer transition-colors"
                            >
                                <i className="fa-solid fa-upload"></i>
                                <span>{uploading ? "Uploading..." : "Upload New Resume"}</span>
                            </button>
                            <button
                                type="button"
                                onClick={handlePreviewPdf}
                                className="w-full bg-[#FAF8F5] hover:bg-[#F0ECE4] text-[#292524] border border-[#E5DFD7] text-xs font-semibold py-2.5 px-4 rounded-full flex items-center justify-center gap-2 cursor-pointer transition-colors"
                            >
                                <i className="fa-regular fa-eye"></i>
                                <span>Preview Active PDF</span>
                            </button>
                        </div>

                        {/* Info Box */}
                        <div className="bg-[#FAF6F1] border border-[#F2ECE5] rounded-xl p-3 flex items-start gap-2.5 text-[11px] text-[#78716C]">
                            <i className="fa-regular fa-circle-question text-[#8D471C] mt-0.5"></i>
                            <span>
                                PDF format only (max 2 MB). Updates sync automatically to upcoming drives.
                            </span>
                        </div>
                    </div>

                    {/* 2. Eligibility Status Card */}
                    <div className="bg-white border border-[#EFE9E1] rounded-2xl p-6 shadow-xs">
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <h2 className="text-base font-extrabold text-[#1A1715] m-0">
                                    Eligibility Status
                                </h2>
                                <p className="text-xs text-[#78716C] mt-0.5 mb-0">
                                    Placement Cell Compliance
                                </p>
                            </div>
                            <span className="w-7 h-7 rounded-full bg-[#FAF6F1] border border-[#EFE2D6] flex items-center justify-center text-[#8D471C] text-xs">
                                <i className="fa-solid fa-shield-halved"></i>
                            </span>
                        </div>

                        <div className="flex flex-col gap-3">
                            {eligibilityItems.map((item, idx) => (
                                <div
                                    key={idx}
                                    className="flex items-center justify-between text-xs"
                                >
                                    <span className="flex items-center gap-2 text-[#44403C]">
                                        <i className="fa-regular fa-circle-check text-[#8D471C]"></i>
                                        {item.label}
                                    </span>
                                    <span className="font-semibold text-[#1A1715]">
                                        {item.value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* 3. External Profiles Card */}
                    <div className="bg-white border border-[#EFE9E1] rounded-2xl p-6 shadow-xs">
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <h2 className="text-base font-extrabold text-[#1A1715] m-0">
                                    External Profiles
                                </h2>
                                <p className="text-xs text-[#78716C] mt-0.5 mb-0">
                                    Visible to campus recruiters
                                </p>
                            </div>
                            <button
                                type="button"
                                className="text-xs font-semibold text-[#8D471C] hover:underline bg-transparent border-none cursor-pointer p-0"
                            >
                                Edit Links
                            </button>
                        </div>

                        <div className="flex flex-col gap-3">
                            {externalProfiles.map((prof, idx) => (
                                <a
                                    key={idx}
                                    href="#profile"
                                    className="bg-[#FAF6F1] hover:bg-[#F3EDE5] border border-[#F2ECE5] rounded-xl px-4 py-3 flex items-center gap-3 no-underline transition-colors"
                                >
                                    <span className="text-[#57534E] text-base">
                                        {prof.icon}
                                    </span>
                                    <div className="min-w-0 flex-1">
                                        <span className="block text-xs font-bold text-[#1A1715]">
                                            {prof.name}
                                        </span>
                                        <span className="block text-[11px] text-[#78716C] truncate">
                                            {prof.url}
                                        </span>
                                    </div>
                                    <span className="text-xs text-[#8D471C] font-bold">↗</span>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* 4. Bottom Page Footer */}
            <footer className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-6 pb-2 border-t border-[#EFE6DC] text-[11px] text-[#8C7E74]">
                <div className="flex items-center gap-2">
                    <span className="font-extrabold text-[#1A1715]">DriveDesk</span>
                    <span>Placement Cloud 2.0</span>
                </div>
                <div className="flex items-center gap-3">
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
                <div>• SOC2 Certified • AICTE Compliant</div>
            </footer>
        </div>
    );
}
