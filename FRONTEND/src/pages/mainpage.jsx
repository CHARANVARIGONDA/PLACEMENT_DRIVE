import { useState } from "react";
import "./styles/mainpage.css";

export default function Mainpage() {
    const [activeFilter, setActiveFilter] = useState("All Drives (14)");

    const fboxes = [
        {
            title: "ELIGIBLE DRIVES",
            number: "42",
            badge: "+8 new",
            badgeText: "released this week",
            icon: <i className="fa-solid fa-building"></i>
        },
        {
            title: "ACTIVE APPLICATIONS",
            number: "18",
            badge: "•",
            badgeText: "6 currently in interview rounds",
            icon: <i className="fa-solid fa-clipboard-check"></i>
        },
        {
            title: "SHORTLISTED ROUNDS",
            number: "05",
            badgeText: "Next: Tomorrow 10:30 AM (AWS)",
            icon: <i className="fa-solid fa-calendar-check"></i>
        },
        {
            title: "CONFIRMED OFFERS",
            number: "01",
            badgeText: "Package: ₹24.5 LPA (InMobi)",
            icon: <i className="fa-solid fa-award"></i>
        }
    ];

    const timelineSteps = [
        { step: "1", title: "Applied", sub: "Oct 12", completed: true },
        { step: "2", title: "Online OA", sub: "98.5% Score", completed: true },
        { step: "3", title: "Tech 1", sub: "10:30 AM", active: true },
        { step: "4", title: "Tech 2", sub: "Pending", pending: true },
        { step: "5", title: "Bar Raiser", sub: "Offer", pending: true }
    ];

    const filters = [
        "All Drives (14)",
        "Tech & SDE (9)",
        "FinTech (3)",
        "Core & Analytics (2)"
    ];

    const campusDrives = [
        {
            code: "MS",
            name: "Microsoft Corporation",
            match: "92% Match",
            tier: "Tier-1 Super Dream",
            role: "Software Development Engineer 1 • Cloud & Distributed AI Platform",
            ctc: "₹44.0 LPA CTC",
            location: "Hyderabad / Bengaluru",
            deadline: "Deadline: 48h left"
        },
        {
            code: "GS",
            name: "Goldman Sachs",
            match: "88% Match",
            tier: "FinTech Division",
            role: "Quantitative Analyst & Tech Associate • Global Markets Trading Desk",
            ctc: "₹28.0 LPA CTC",
            location: "Bengaluru",
            deadline: "Deadline: 4 days left"
        },
        {
            code: "AT",
            name: "Atlassian",
            match: "95% Top Match",
            tier: "Remote First",
            role: "Graduate Software Engineer • Jira Cloud Microservices Infrastructure",
            ctc: "₹36.5 LPA CTC",
            location: "Remote / Bengaluru",
            deadline: "Deadline: 6 days left"
        }
    ];

    const calendarEvents = [
        {
            day: "THU",
            date: "24",
            title: "Google Pre-Placement Talk (PPT)",
            time: "04:00 PM • Dr. APJ Abdul Kalam Auditorium"
        },
        {
            day: "FRI",
            date: "25",
            title: "Goldman Sachs OA (Proctored)",
            time: "06:00 PM • Online Terminal Lab 3"
        },
        {
            day: "MON",
            date: "28",
            title: "Atlassian Coding Hackathon",
            time: "10:00 AM • Hackerrank Campus Arena"
        }
    ];

    return (
        <div className="mainpage">
            {/* 1. Welcome User Banner */}
            <div className="welcome-banner-card">
                <div className="banner-left">
                    <div className="banner-badges">
                        <span className="tier-badge">• Eligible for Tier-1 Drives</span>
                        <span className="profile-badge">98% Profile Complete</span>
                    </div>
                    <h1 className="banner-title">Welcome back, Aditya</h1>
                    <p className="banner-meta">
                        Computer Science &amp; Engineering • 2026 Batch • Verified CGPA: <strong>8.92 / 10.0</strong>
                    </p>
                </div>
                <div className="banner-actions">
                    <button className="browse-btn">
                        <i className="fa-regular fa-folder-open"></i> Browse Drives (14 New)
                    </button>
                    <button className="pass-btn">
                        <i className="fa-regular fa-file-pdf"></i> Placement Pass [PDF]
                    </button>
                </div>
            </div>

            {/* 2. Top 4 Stats Cards */}
            <div className="first-card">
                {fboxes.map((box, index) => (
                    <div className="box" key={index}>
                        <div className="title">
                            <span className="stat-title-text">{box.title}</span>
                            <span className="stat-icon-wrapper">{box.icon}</span>
                        </div>
                        <div className="number">
                            <h1>{box.number}</h1>
                        </div>
                        <div className="description">
                            <p>
                                {box.badge && <span className="desc-badge">{box.badge}</span>}
                                {box.badgeText}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* 3. Main Split Section: Left & Right Boxes */}
            <div className="second-box">
                {/* ================= LEFT COLUMN ================= */}
                <div className="left-box">
                    {/* A. Amazon AWS SDE Evaluation Card */}
                    <div className="amazon-card">
                        <div className="amazon-header">
                            <div className="identity-circle">
                                <span>A</span>
                            </div>
                            <div className="company-text">
                                <h3 className="company-heading">Amazon AWS • SDE Evaluation</h3>
                                <p className="company-sub">Cloud &amp; Data Lake Platform • Round 3 of 5</p>
                            </div>
                            <div className="scheduled-pill">
                                <span className="pill-dot"></span>
                                <span>Scheduled: Tomorrow 10:30 AM</span>
                            </div>
                        </div>

                        {/* Stepper Timeline */}
                        <div className="stepper-timeline">
                            {timelineSteps.map((s, idx) => (
                                <div className="step-item" key={idx}>
                                    <div className="step-circle-wrapper">
                                        {idx > 0 && <span className={`step-line ${s.completed || s.active ? "filled" : ""}`}></span>}
                                        <div className={`step-circle ${s.completed ? "done" : s.active ? "active" : "pending"}`}>
                                            {s.completed ? <i className="fa-solid fa-check"></i> : s.step}
                                        </div>
                                    </div>
                                    <div className="step-labels">
                                        <span className="step-name">{s.title}</span>
                                        <span className="step-detail">{s.sub}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Interview Pod Join Bar */}
                        <div className="interview-pod-bar">
                            <div className="pod-icon">
                                <i className="fa-solid fa-video"></i>
                            </div>
                            <div className="pod-info">
                                <h4>Amazon Chime Interview Pod #04</h4>
                                <p>Interviewer: SDE III (Principal Platform Engineer)</p>
                            </div>
                            <button className="join-room-btn">
                                Join Room ➔
                            </button>
                        </div>
                    </div>

                    {/* B. Upcoming Campus Drives Section */}
                    <div className="drives-section">
                        <div className="drives-header">
                            <div className="drives-header-left">
                                <h2>Upcoming Campus Drives</h2>
                                <p>Instituted on Institutional Placement Ledger</p>
                            </div>
                            <div className="drives-filters">
                                {filters.map((filter, i) => (
                                    <button
                                        key={i}
                                        className={`filter-pill ${activeFilter === filter ? "active" : ""}`}
                                        onClick={() => setActiveFilter(filter)}
                                    >
                                        {filter}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Company Cards List */}
                        <div className="campus-drives-list">
                            {campusDrives.map((drive, idx) => (
                                <div className="company-card" key={idx}>
                                    <div className="company-avatar">{drive.code}</div>
                                    <div className="company-details">
                                        <div className="comp-title-row">
                                            <h3>{drive.name}</h3>
                                            <span className="match-tag">{drive.match}</span>
                                            <span className="tier-tag">{drive.tier}</span>
                                        </div>
                                        <p className="comp-role-text">{drive.role}</p>
                                        <div className="comp-meta-row">
                                            <span>💵 {drive.ctc}</span>
                                            <span>📍 {drive.location}</span>
                                            <span className="deadline-text">⏰ {drive.deadline}</span>
                                        </div>
                                    </div>
                                    <div className="company-actions">
                                        <button className="apply-btn">Apply Now</button>
                                        <button className="details-btn">View Details</button>
                                    </div>
                                </div>
                            ))}

                            {/* Cisco Assessment Notice Banner */}
                            <div className="assessment-banner">
                                <div className="assess-icon">
                                    <i className="fa-regular fa-circle-check"></i>
                                </div>
                                <div className="assess-info">
                                    <h4>Cisco Systems • Software Engineer Assessment Passed</h4>
                                    <p>Proctored CodeSignal Score: 92/100 • Interview slot releasing soon</p>
                                </div>
                                <a href="#review" className="review-link">Review Results ➔</a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ================= RIGHT COLUMN ================= */}
                <div className="right-box">
                    {/* Card 1: Verification Ledger */}
                    <div className="ledger-card">
                        <div className="right-card-header">
                            <div>
                                <h3>Verification Ledger</h3>
                                <p className="card-sub-p">Dean Office Audit Status</p>
                            </div>
                            <span className="header-icon"><i className="fa-solid fa-sliders"></i></span>
                        </div>

                        <div className="ledger-list">
                            <div className="ledger-row">
                                <span className="ledger-label"><i className="fa-regular fa-circle-check"></i> CGPA Compliance</span>
                                <span className="ledger-val"><strong>8.92</strong> (Min 7.50)</span>
                            </div>
                            <div className="ledger-row">
                                <span className="ledger-label"><i className="fa-regular fa-circle-check"></i> Backlog Registry</span>
                                <span className="ledger-val"><strong>0 Active</strong> • Clean</span>
                            </div>
                            <div className="ledger-row">
                                <span className="ledger-label"><i className="fa-regular fa-circle-check"></i> Attendance Mandate</span>
                                <span className="ledger-val"><strong>86.4%</strong> Passed</span>
                            </div>
                            <div className="ledger-row">
                                <span className="ledger-label"><i className="fa-regular fa-circle-check"></i> Master Resume ATS</span>
                                <span className="ledger-val verified">Verified v3.4</span>
                            </div>
                        </div>

                        <div className="ledger-footer">
                            <i className="fa-solid fa-shield-halved"></i>
                            <span>Digitally cryptographically signed by TPO Registrar</span>
                        </div>
                    </div>

                    {/* Card 2: Placement Calendar */}
                    <div className="calendar-card">
                        <div className="right-card-header">
                            <div>
                                <h3>Placement Calendar</h3>
                                <p className="card-sub-p">This week's schedule</p>
                            </div>
                            <a href="#sync" className="sync-link">Sync iCal</a>
                        </div>

                        <div className="calendar-events-list">
                            {calendarEvents.map((ev, i) => (
                                <div className="cal-event-row" key={i}>
                                    <div className="date-block">
                                        <span className="cal-day">{ev.day}</span>
                                        <span className="cal-date">{ev.date}</span>
                                    </div>
                                    <div className="event-info">
                                        <h4>{ev.title}</h4>
                                        <p>{ev.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Card 3: TPO Cell Directive Notice */}
                    <div className="directive-card">
                        <div className="directive-tag">
                            <span>📢 TPO CELL DIRECTIVE #409</span>
                        </div>
                        <h4 className="directive-title">Mandatory Formal Attire &amp; Photo ID Guidelines</h4>
                        <p className="directive-p">
                            All students shortlisted for Day 1 on-site interviews must carry 3 printed copies of their verified DriveDesk resume ledger and official campus RFID badge.
                        </p>
                        <a href="#circular" className="circular-link">Read Full Circular ↗</a>
                    </div>
                </div>
            </div>

            {/* 4. Bottom Page Footer */}
            <footer className="page-footer">
                <div className="footer-left">
                    <span className="footer-logo">DriveDesk</span>
                    <span className="footer-edition">Placement Cloud 2.0</span>
                </div>
                <div className="footer-links">
                    <a href="#gov">Institutional Governance</a>
                    <span className="dot">•</span>
                    <a href="#acc">Accreditation Standards</a>
                    <span className="dot">•</span>
                    <a href="#privacy">Student Privacy Policy</a>
                </div>
                <div className="footer-right">
                    <span>• SOC2 Certified • AICTE Compliant</span>
                </div>
            </footer>
        </div>
    );
}
