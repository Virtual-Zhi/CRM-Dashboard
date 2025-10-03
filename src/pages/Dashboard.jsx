import { useState, useMemo } from "react";
import "../styles/dashboard.css";

export default function Dashboard({ students }) {
    const [filter, setFilter] = useState("");

    const filtered = useMemo(() => {
        switch (filter) {
            case "not_contacted_7d":
                return students.filter(s => needsFollowUp(s));
            case "high_intent":
                return students.filter(s => s.intentLevel === "High");
            case "needs_essay_help":
                return students.filter(s => ["Applying", "Submitted"].includes(s.status));
            default:
                return students;
        }
    }, [students, filter]);

    const total = filtered.length;
    const active7d = filtered.filter(
        s => Date.now() - new Date(s.lastActive).getTime() < 7 * 24 * 60 * 60 * 1000
    ).length;
    const byStage = filtered.reduce((acc, s) => {
        acc[s.status] = (acc[s.status] || 0) + 1;
        return acc;
    }, {});

    return (
        <div>
            <h1>Dashboard</h1>

            <div className="stat-grid">
                <StatCard title="Students (filtered)" value={total} />
                <StatCard title="Active in last 7 days" value={active7d} />
                <StatCard title="In essay stage" value={filtered.filter(s => ["Applying", "Submitted"].includes(s.status)).length} />
                <StatCard title="Needs follow-up" value={filtered.filter(s => needsFollowUp(s)).length} />
            </div>

            <div className="dashboard-grid">
                <div className="panel">
                    <h3>Stage distribution</h3>
                    <ul className="list">
                        {Object.entries(byStage).map(([stage, count]) => (
                            <li key={stage} className="list-item">
                                <span className="list-label">{stage}</span>
                                <span className="list-value">{count}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="panel">
                    <h3>Quick filters</h3>
                    <div className="quick-filters">
                        <button
                            className={`quick-filter ${filter === "not_contacted_7d" ? "active" : ""}`}
                            onClick={() => setFilter("not_contacted_7d")}
                        >
                            Not contacted in 7 days
                        </button>
                        <button
                            className={`quick-filter ${filter === "high_intent" ? "active" : ""}`}
                            onClick={() => setFilter("high_intent")}
                        >
                            High intent
                        </button>
                        <button
                            className={`quick-filter ${filter === "needs_essay_help" ? "active" : ""}`}
                            onClick={() => setFilter("needs_essay_help")}
                        >
                            Needs essay help
                        </button>
                        <button
                            className={`quick-filter ${filter === "" ? "active" : ""}`}
                            onClick={() => setFilter("")}
                        >
                            No filter
                        </button>
                    </div>
                </div>
            </div>

            <div className="panel">
                <h3>Filtered students</h3>
                <ul className="flat-list">
                    {filtered.map(s => (
                        <li key={s.id}>{s.name} — {s.status}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
}


function StatCard({ title, value }) {
    return (
        <div className="stat-card">
            <div className="stat-title">{title}</div>
            <div className="stat-value">{value}</div>
        </div>
    );
}

function needsFollowUp(student) {
    const lastComm = student.communications?.[student.communications.length - 1];
    const lastTouchTs = new Date(lastComm?.ts || student.lastActive).getTime();
    return Date.now() - lastTouchTs > 7 * 24 * 60 * 60 * 1000;
}
