import { useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "../styles/profile.css";

export default function StudentProfile({ initial }) {
    const { id } = useParams();
    const [data, setData] = useState(initial);
    const student = useMemo(() => data.find(s => s.id === id), [data, id]);

    const [noteText, setNoteText] = useState("");
    const [comm, setComm] = useState({ channel: "email", subject: "", note: "" });
    const [task, setTask] = useState({ title: "", due: "" });

    if (!student) return <div>Student not found.</div>;

    const addNote = () => {
        if (!noteText.trim()) return;
        const next = {
            ...student,
            notes: [...student.notes, { id: crypto.randomUUID(), ts: new Date().toISOString(), text: noteText }]
        };
        setData(prev => prev.map(s => (s.id === id ? next : s)));
        setNoteText("");
    };

    const deleteNote = nid => {
        const next = { ...student, notes: student.notes.filter(n => n.id !== nid) };
        setData(prev => prev.map(s => (s.id === id ? next : s)));
    };

    const logComm = () => {
        if (!comm.subject.trim()) return;
        const next = {
            ...student,
            communications: [
                ...student.communications,
                { id: crypto.randomUUID(), channel: comm.channel, ts: new Date().toISOString(), subject: comm.subject, note: comm.note }
            ]
        };
        setData(prev => prev.map(s => (s.id === id ? next : s)));
        setComm({ channel: "email", subject: "", note: "" });
    };

    const triggerFollowUp = () => {
        alert(`Mock: follow-up ${comm.channel} queued to ${student.name}`);
    };

    const scheduleTask = () => {
        if (!task.title.trim() || !task.due) return;
        const next = {
            ...student,
            tasks: [...student.tasks, { id: crypto.randomUUID(), ts: new Date().toISOString(), title: task.title, due: task.due, status: "open" }]

        };
        setData(prev => prev.map(s => (s.id === id ? next : s)));
        setTask({ title: "", due: "" });

    };

    const markTaskDone = tid => {
        const next = {
            ...student,
            tasks: student.tasks.map(t =>
                t.id === tid ? { ...t, status: t.status === "done" ? "open" : "done" } : t
            )
        };
        setData(prev => prev.map(s => (s.id === id ? next : s)));
    };

    return (
        <div>
            <Link to="/app/students" className="back-link">← Back</Link>
            <h1>{student.name}</h1>

            <div className="profile-grid">
                <div>
                    <section className="panel">
                        <h3>Basic info</h3>
                        <div className="info-grid">
                            <Info label="Email" value={student.email} />
                            <Info label="Phone" value={student.phone} />
                            <Info label="Country" value={student.country} />
                            <Info label="Grade" value={student.grade} />
                            <Info label="Status" value={student.status} />
                            <Info label="Last active" value={new Date(student.lastActive).toLocaleString()} />
                        </div>
                    </section>

                    <section className="panel">
                        <h3>Interaction timeline</h3>
                        {student.interactions.length === 0 ? (
                            <div className="empty">No interactions yet.</div>
                        ) : (
                            <ul className="timeline">
                                {student.interactions.map(i => (
                                    <li key={i.id}>
                                        <div className="timeline-type">{i.type.replace("_", " ")}</div>
                                        <div className="timeline-date">{new Date(i.ts).toLocaleString()}</div>
                                        <div>{i.detail}</div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>

                    <section className="panel">
                        <h3>Communication log</h3>
                        {student.communications.length === 0 ? (
                            <div className="empty">No communications yet.</div>
                        ) : (
                            <ul className="flat-list">
                                {student.communications.map(c => (
                                    <li key={c.id}>
                                        [{c.channel}] {new Date(c.ts).toLocaleString()} — {c.subject}
                                        {c.note ? ` — ${c.note}` : ""}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>

                    <section className="panel">
                        <h3>Internal notes</h3>
                        <div className="row-input">
                            <input
                                placeholder="Add a note…"
                                value={noteText}
                                onChange={e => setNoteText(e.target.value)}
                            />
                            <button className="btn" onClick={addNote}>Add</button>
                        </div>
                        <ul className="flat-list">
                            {student.notes.map(n => (
                                <li key={n.id}>
                                    {new Date(n.ts).toLocaleString()} — {n.text}
                                    <button className="btn btn-danger" onClick={() => deleteNote(n.id)}>Delete</button>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section className="panel">
                        <h3>Tasks & reminders</h3>
                        <div className="row-input">
                            <input
                                placeholder="Task title"
                                value={task.title}
                                onChange={e => setTask({ ...task, title: e.target.value })}
                            />
                            <input
                                type="date"
                                value={task.due}
                                onChange={e => setTask({ ...task, due: e.target.value })}
                            />
                            <button className="btn" onClick={scheduleTask}>Schedule</button>
                        </div>
                        <ul className="flat-list">
                            {student.tasks.map(t => (
                                <li key={t.id} style={{
                                    textDecoration: t.status === 'done' ? 'line-through' : 'none',
                                    color: t.status === 'done' ? '#666' : 'inherit'
                                }}>
                                    {t.title} — due {t.due} — {t.status}
                                    <button
                                        className={`btn btn-success`}
                                        onClick={() => markTaskDone(t.id)}>
                                        {t.status === 'done' ? 'Unmark' : 'Mark Done'}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>

                <div>
                    <section className="panel">
                        <h3>Communication tools</h3>
                        <div className="stack">
                            <select value={comm.channel} onChange={e => setComm({ ...comm, channel: e.target.value })}>
                                <option value="email">Email</option>
                                <option value="sms">SMS</option>
                                <option value="call">Call</option>
                            </select>
                            <input
                                placeholder="Subject / summary"
                                value={comm.subject}
                                onChange={e => setComm({ ...comm, subject: e.target.value })}
                            />
                            <textarea
                                rows={4}
                                placeholder="Notes (optional)"
                                value={comm.note}
                                onChange={e => setComm({ ...comm, note: e.target.value })}
                            />
                            <div className="button-row">
                                <button className="btn" onClick={logComm}>Log communication</button>
                                <button className="btn" onClick={triggerFollowUp}>Trigger follow-up (mock)</button>
                            </div>
                        </div>
                    </section>

                    <section className="panel">
                        <h3>AI summary (mock)</h3>
                        <p className="muted">
                            {student.name} shows {student.intentLevel?.toLowerCase() || "moderate"} intent with
                            recent activity. Prioritize essay review and shortlisting target programs.
                        </p>
                    </section>

                    <section className="panel">
                        <h3>Progress</h3>
                        <ProgressBar stage={student.status} />
                    </section>
                </div>
            </div>
        </div>
    );
}

function Info({ label, value }) {
    return (
        <div className="info-item">
            <div className="info-label">{label}</div>
            <div>{value}</div>
        </div>
    );
}

function ProgressBar({ stage }) {
    const stages = ["Exploring", "Shortlisting", "Applying", "Submitted"];
    const idx = stages.indexOf(stage);
    return (
        <div>
            <div className="progress">
                {stages.map((s, i) => (
                    <div key={s} className={`progress-step ${i <= idx ? "active" : ""}`} title={s} />
                ))}
            </div>
            <div className="progress-label">Current stage: {stage}</div>
        </div>
    );
}
