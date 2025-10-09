import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/students.css";

export default function Students({ students }) {
    const [q, setQ] = useState("");
    const [status, setStatus] = useState("");
    const [country, setCountry] = useState("");
    const [quick, setQuick] = useState("");
    const navigate = useNavigate();

    const filtered = useMemo(() => {
        return students.filter(s => {
            const matchesQ =
                s.name.toLowerCase().includes(q.toLowerCase()) ||
                s.email.toLowerCase().includes(q.toLowerCase());
            const matchesStatus = status ? s.status === status : true;
            const matchesCountry = country ? s.country === country : true;
            const matchesQuick =
                quick === "not_contacted_7d"
                    ? notContactedIn7Days(s)
                    : quick === "high_intent"
                        ? s.intentLevel === "High"
                        : quick === "needs_essay_help"
                            ? ["Applying", "Submitted"].includes(s.status)
                            : true;
            return matchesQ && matchesStatus && matchesCountry && matchesQuick;
        });
    }, [students, q, status, country, quick]);

    const countries = Array.from(new Set(students.map(s => s.country)));
    const statuses = ["Exploring", "Shortlisting", "Applying", "Submitted"];

    return (
        <div>
            <h1>Students</h1>

            <div className="filters">
                <input
                    className="filter-input"
                    placeholder="Search name or email"
                    value={q}
                    onChange={e => setQ(e.target.value)}
                />
                <select className="filter-select" value={status} onChange={e => setStatus(e.target.value)}>
                    <option value="">All statuses</option>
                    {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <select className="filter-select" value={country} onChange={e => setCountry(e.target.value)}>
                    <option value="">All countries</option>
                    {countries.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <select className="filter-select" value={quick} onChange={e => setQuick(e.target.value)}>
                    <option value="">Quick filters</option>
                    <option value="not_contacted_7d">Not contacted in 7 days</option>
                    <option value="high_intent">High intent</option>
                    <option value="needs_essay_help">Needs essay help</option>
                </select>
            </div>

            <div className="table-wrap panel">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Country</th>
                            <th>Status</th>
                            <th>Last active</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map(s => (
                            <tr key={s.id} className="row" onClick={() => navigate(`/app/students/${s.id}`)}>
                                <td>{s.name}</td>
                                <td>{s.email}</td>
                                <td>{s.country}</td>
                                <td>{s.status}</td>
                                <td>{new Date(s.lastActive).toLocaleString()}</td>
                            </tr>
                        ))}
                        {filtered.length === 0 && (
                            <tr>
                                <td colSpan={5} className="empty-row">No students found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function notContactedIn7Days(s) {
    const lastComm = s.communications?.[s.communications.length - 1];
    const ts = new Date(lastComm?.ts || s.lastActive).getTime();
    return Date.now() - ts > 7 * 24 * 60 * 60 * 1000;
}
