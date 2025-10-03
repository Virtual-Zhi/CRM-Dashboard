export const students = [
    {
        id: "stu_001",
        name: "Aisha Khan",
        email: "aisha.khan@example.com",
        phone: "+1-617-555-0142",
        country: "United States",
        grade: "12",
        status: "Applying",
        lastActive: "2025-09-28T15:12:00Z",
        intentLevel: "High",
        interactions: [
            { id: "i1", type: "login", ts: "2025-09-20T09:02:00Z", detail: "Logged in" },
            { id: "i2", type: "ai_question", ts: "2025-09-21T10:15:00Z", detail: "Asked: 'How to structure Common App essay?'" },
            { id: "i3", type: "document_upload", ts: "2025-09-25T19:40:00Z", detail: "Uploaded: transcript.pdf" },
        ],
        communications: [
            { id: "c1", channel: "email", ts: "2025-09-22T12:00:00Z", subject: "Essay resources", note: "Sent links to essay guides" },
            { id: "c2", channel: "sms", ts: "2025-09-26T08:30:00Z", subject: "Reminder", note: "Session at 3pm ET" },
        ],
        notes: [
            { id: "n1", ts: "2025-09-23T14:05:00Z", text: "Strong STEM focus; considering MIT, Stanford." },
        ],
        tasks: [
            { id: "t1", ts: "2025-09-27T09:00:00Z", title: "Follow up on essay draft", due: "2025-10-02", status: "open" },
        ],
    },
    {
        id: "stu_002",
        name: "Diego Morales",
        email: "diego.morales@example.com",
        phone: "+52-55-5555-0177",
        country: "Mexico",
        grade: "11",
        status: "Shortlisting",
        lastActive: "2025-09-18T11:02:00Z",
        intentLevel: "Medium",
        interactions: [{ id: "i4", type: "login", ts: "2025-09-10T07:02:00Z", detail: "Logged in" }],
        communications: [],
        notes: [],
        tasks: [],
    },
    {
        id: "stu_003",
        name: "Emily Chen",
        email: "emily.chen@example.com",
        phone: "+44-20-7946-0958",
        country: "United Kingdom",
        grade: "12",
        status: "Interviewing",
        lastActive: "2025-09-27T17:45:00Z",
        intentLevel: "High",
        interactions: [
            { id: "i5", type: "login", ts: "2025-09-15T08:00:00Z", detail: "Logged in" },
            { id: "i6", type: "ai_question", ts: "2025-09-16T09:30:00Z", detail: "Asked: 'Tips for Oxbridge interviews?'" }
        ],
        communications: [
            { id: "c3", channel: "email", ts: "2025-09-17T10:00:00Z", subject: "Interview prep", note: "Sent interview resources" }
        ],
        notes: [
            { id: "n2", ts: "2025-09-18T11:00:00Z", text: "Interested in PPE at Oxford." }
        ],
        tasks: [
            { id: "t2", ts: "2025-09-19T12:00:00Z", title: "Schedule mock interview", due: "2025-09-25", status: "open" }
        ]
    },
    {
        id: "stu_004",
        name: "Raj Patel",
        email: "raj.patel@example.com",
        phone: "+91-22-5555-0199",
        country: "India",
        grade: "12",
        status: "Applying",
        lastActive: "2025-09-26T13:20:00Z",
        intentLevel: "Medium",
        interactions: [
            { id: "i7", type: "login", ts: "2025-09-12T07:45:00Z", detail: "Logged in" }
        ],
        communications: [
            { id: "c4", channel: "sms", ts: "2025-09-13T09:00:00Z", subject: "Application deadline", note: "Reminder sent" }
        ],
        notes: [
            { id: "n3", ts: "2025-09-14T10:30:00Z", text: "Prefers US universities." }
        ],
        tasks: [
            { id: "t3", ts: "2025-09-15T11:00:00Z", title: "Review application essays", due: "2025-09-20", status: "open" }
        ]
    },
    {
        id: "stu_005",
        name: "Sofia Rossi",
        email: "sofia.rossi@example.com",
        phone: "+39-06-5555-0211",
        country: "Italy",
        grade: "11",
        status: "Shortlisting",
        lastActive: "2025-09-25T16:10:00Z",
        intentLevel: "Low",
        interactions: [
            { id: "i8", type: "login", ts: "2025-09-10T08:30:00Z", detail: "Logged in" }
        ],
        communications: [],
        notes: [
            { id: "n4", ts: "2025-09-11T09:00:00Z", text: "Interested in art schools." }
        ],
        tasks: []
    },
    {
        id: "stu_006",
        name: "Lucas Müller",
        email: "lucas.muller@example.com",
        phone: "+49-30-5555-0233",
        country: "Germany",
        grade: "12",
        status: "Interviewing",
        lastActive: "2025-09-24T14:05:00Z",
        intentLevel: "High",
        interactions: [
            { id: "i9", type: "login", ts: "2025-09-09T07:00:00Z", detail: "Logged in" }
        ],
        communications: [
            { id: "c5", channel: "email", ts: "2025-09-10T08:00:00Z", subject: "Interview tips", note: "Sent tips for technical interviews" }
        ],
        notes: [
            { id: "n5", ts: "2025-09-11T09:30:00Z", text: "Applying for CS programs." }
        ],
        tasks: [
            { id: "t4", ts: "2025-09-12T10:00:00Z", title: "Prepare portfolio", due: "2025-09-18", status: "open" }
        ]
    },
    {
        id: "stu_007",
        name: "Fatima Al-Farsi",
        email: "fatima.alfarsi@example.com",
        phone: "+971-4-5555-0255",
        country: "UAE",
        grade: "11",
        status: "Shortlisting",
        lastActive: "2025-09-23T12:30:00Z",
        intentLevel: "Medium",
        interactions: [
            { id: "i10", type: "login", ts: "2025-09-08T06:30:00Z", detail: "Logged in" }
        ],
        communications: [],
        notes: [],
        tasks: []
    },
    {
        id: "stu_008",
        name: "Tomoko Sato",
        email: "tomoko.sato@example.com",
        phone: "+81-3-5555-0277",
        country: "Japan",
        grade: "12",
        status: "Applying",
        lastActive: "2025-09-22T11:15:00Z",
        intentLevel: "High",
        interactions: [
            { id: "i11", type: "login", ts: "2025-09-07T05:45:00Z", detail: "Logged in" }
        ],
        communications: [
            { id: "c6", channel: "email", ts: "2025-09-08T07:00:00Z", subject: "Essay feedback", note: "Provided feedback on draft" }
        ],
        notes: [
            { id: "n6", ts: "2025-09-09T08:15:00Z", text: "Strong extracurriculars." }
        ],
        tasks: [
            { id: "t5", ts: "2025-09-10T09:00:00Z", title: "Submit final essay", due: "2025-09-15", status: "open" }
        ]
    },
    {
        id: "stu_009",
        name: "Pierre Dubois",
        email: "pierre.dubois@example.com",
        phone: "+33-1-5555-0299",
        country: "France",
        grade: "12",
        status: "Interviewing",
        lastActive: "2025-09-21T10:00:00Z",
        intentLevel: "Medium",
        interactions: [
            { id: "i12", type: "login", ts: "2025-09-06T04:30:00Z", detail: "Logged in" }
        ],
        communications: [
            { id: "c7", channel: "sms", ts: "2025-09-07T06:00:00Z", subject: "Interview schedule", note: "Confirmed interview date" }
        ],
        notes: [],
        tasks: [
            { id: "t6", ts: "2025-09-08T07:00:00Z", title: "Prepare interview answers", due: "2025-09-13", status: "open" }
        ]
    },
    {
        id: "stu_010",
        name: "Chloe Smith",
        email: "chloe.smith@example.com",
        phone: "+61-2-5555-0311",
        country: "Australia",
        grade: "11",
        status: "Shortlisting",
        lastActive: "2025-09-20T09:45:00Z",
        intentLevel: "Low",
        interactions: [
            { id: "i13", type: "login", ts: "2025-09-05T03:15:00Z", detail: "Logged in" }
        ],
        communications: [],
        notes: [
            { id: "n7", ts: "2025-09-06T04:00:00Z", text: "Interested in environmental science." }
        ],
        tasks: []
    },
    {
        id: "stu_011",
        name: "Ahmed Hassan",
        email: "ahmed.hassan@example.com",
        phone: "+20-2-5555-0333",
        country: "Egypt",
        grade: "12",
        status: "Applying",
        lastActive: "2025-09-19T08:30:00Z",
        intentLevel: "Medium",
        interactions: [
            { id: "i14", type: "login", ts: "2025-09-04T02:00:00Z", detail: "Logged in" }
        ],
        communications: [
            { id: "c8", channel: "email", ts: "2025-09-05T03:00:00Z", subject: "Application checklist", note: "Sent checklist" }
        ],
        notes: [],
        tasks: [
            { id: "t7", ts: "2025-09-06T04:00:00Z", title: "Complete checklist", due: "2025-09-10", status: "open" }
        ]
    },
    {
        id: "stu_012",
        name: "Maria Garcia",
        email: "maria.garcia@example.com",
        phone: "+34-91-5555-0355",
        country: "Spain",
        grade: "11",
        status: "Shortlisting",
        lastActive: "2025-09-18T07:15:00Z",
        intentLevel: "Low",
        interactions: [
            { id: "i15", type: "login", ts: "2025-09-03T01:30:00Z", detail: "Logged in" }
        ],
        communications: [],
        notes: [
            { id: "n8", ts: "2025-09-04T02:00:00Z", text: "Interested in business programs." }
        ],
        tasks: []
    }
];
