// Check authentication
async function checkAuth() {
    const res = await fetch('http://localhost:5000/api/my-courses', { credentials: 'include' });
    if (res.status === 401) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}
checkAuth().then(ok => {
    if (ok) loadRealCourses();
});

async function loadRealCourses() {
    const res = await fetch('http://localhost:5000/api/my-courses', { credentials: 'include' });
    const courses = await res.json();
    const container = document.getElementById('courseContainer');
    if (!container) return;
    container.innerHTML = '';
    courses.forEach(c => {
        const card = document.createElement('article');
        card.className = 'course-card';
        card.setAttribute('data-course', c.id);
        card.innerHTML = `
            <div class="card-accent-bar"></div>
            <div class="card-inner">
                <div class="card-meta"><span class="delivery-badge">${c.lecturer.includes('Online')?'Online':'In-Person'}</span><span class="venue-tag">📚 ${c.course_code}</span></div>
                <h3 class="course-title">${c.title}</h3>
                <p class="lecturer-name">👨‍🏫 ${c.lecturer}</p>
                <div class="card-progress"><div class="progress-bar-bg"><div class="progress-bar-fill" style="width:${c.progress}%"></div></div><div class="progress-text"><span>Progress</span><span>${c.progress}%</span></div></div>
                <div class="card-routing-tabs"><button class="routing-tab">Expand View ↗</button></div>
            </div>
        `;
        container.appendChild(card);
    });
}
document.addEventListener('DOMContentLoaded', function() {

    // ── DATA ──
    const courseData = [
        { id: 'ooasp', name: 'Object-Oriented Analysis & Scripting', code: 'CS301', lecturer: 'Prof. E. Anakwa / Mr. A. Buckman',
            delivery: 'In-Person', venue: 'C5 / CIB', accent: '', day: 'TUE', slot: 0, time: '8:30–10:00',
            weekTopic: 'Design Patterns: Factory & Singleton in Java',
            quizzes: [{ name: 'Quiz 4 – OOP Design Patterns', due: 'June 10, 2026' }, { name: 'Quiz 3 – UML Diagrams',
                due: 'Completed' }],
            assignments: [{ name: 'OOP Practical – Inheritance & Polymorphism', due: 'June 14, 2026',
                urgent: false }] },
        { id: 'cloud', name: 'Cloud Computing & Java Programming', code: 'CS405', lecturer: 'Mr. N. Abdul Kareem / Mr. Benedict',
            delivery: 'Online / In-Person', venue: 'Virtual / C1B', accent: 'green', day: 'THU', slot: 0,
            time: '8:30–10:00', weekTopic: 'AWS Lambda & Serverless Architecture',
            quizzes: [{ name: 'Quiz 5 – Cloud Deployment Models', due: 'June 12, 2026' }],
            assignments: [{ name: 'Cloud Architecture Diagram Submission', due: 'June 18, 2026', urgent: false }] },
        { id: 'automata', name: 'Automata & Operating Systems Theory', code: 'CS303/CS302',
            lecturer: 'Dr. Prince Amoako / Mr. Marcus', delivery: 'In-Person', venue: 'C1A / C14', accent: 'amber',
            day: 'FRI', slot: 4, time: '14:30–16:00', weekTopic: 'Turing Machines & Halting Problem',
            quizzes: [{ name: 'Quiz 6 – DFA/NFA Construction', due: 'June 11, 2026' }],
            assignments: [{ name: 'Automata Proof Set 4', due: 'June 16, 2026', urgent: false }] },
        { id: 'networks', name: 'Computer Networks', code: 'CS304', lecturer: 'Mr. Micheal Obiri',
            delivery: 'In-Person', venue: 'C14', accent: '', day: 'WED', slot: 5, time: '16:00–17:30',
            weekTopic: 'TCP Congestion Control Algorithms',
            quizzes: [{ name: 'Quiz 4 – OSI Model Layers', due: 'June 09, 2026' }],
            assignments: [{ name: 'Lab 3: Socket Programming Sandbox', due: 'Tonight, 11:59 PM', urgent: true }] },
        { id: 'dbms', name: 'Database Management Systems', code: 'CS202', lecturer: 'Mr. Anthony Sackey',
            delivery: 'In-Person', venue: 'C1C', accent: 'amber', day: 'THU', slot: 3, time: '13:00–14:30',
            weekTopic: 'Normalization up to BCNF',
            quizzes: [{ name: 'Quiz 5 – SQL Joins & Subqueries', due: 'June 13, 2026' }],
            assignments: [{ name: 'SQL Query Design Portfolio', due: 'June 08, 2026', urgent: false }] },
        { id: 'swe', name: 'Fundamental Software Engineering', code: 'CS305', lecturer: 'Mr. Kumah-Baku Eric',
            delivery: 'In-Person', venue: 'C15', accent: '', day: 'FRI', slot: 1, time: '10:00–11:30',
            weekTopic: 'Agile Methodology & Scrum Framework',
            quizzes: [{ name: 'Quiz 3 – SDLC Models', due: 'June 15, 2026' }],
            assignments: [{ name: 'SRS Document Draft', due: 'June 20, 2026', urgent: false }] },
        { id: 'scripting', name: 'Scripting Languages', code: 'CS306', lecturer: 'Mr. Augustus Buckman',
            delivery: 'In-Person', venue: 'CIB', accent: '', day: 'TUE', slot: 2, time: '11:30–13:00',
            weekTopic: 'Python Decorators & Generators',
            quizzes: [{ name: 'Quiz 4 – Python Advanced', due: 'June 14, 2026' }],
            assignments: [{ name: 'Scripting Mini-Project', due: 'June 19, 2026', urgent: false }] },
        { id: 'os', name: 'Operating Systems', code: 'CS302', lecturer: 'Mr. Marcus', delivery: 'In-Person',
            venue: 'C14', accent: 'amber', day: 'FRI', slot: 5, time: '16:00–17:30',
            weekTopic: 'Virtual Memory & Page Replacement', quizzes: [{ name: 'Quiz 5 – Process Scheduling',
                due: 'June 10, 2026' }],
            assignments: [{ name: 'OS Lab – Memory Simulation', due: 'June 17, 2026', urgent: false }] },
    ];

    const notesData = [
        { icon: '📄', title: 'Deterministic-Finite-Automata-Proofs.pdf', info: 'Automata Theory • Dr. Prince Amoako • 3 hrs ago',
            file: 'Deterministic-Finite-Automata-Proofs.pdf' },
        { icon: '📊', title: 'Virtual-Memory-Management-Slides.pptx', info: 'Operating Systems • Mr. Marcus • Yesterday',
            file: 'Virtual-Memory-Management-Slides.pptx' },
        { icon: '📁', title: 'Relational-Algebra-&-Normalization.pdf',
            info: 'Database Management Systems • Mr. Anthony Sackey • 2 days ago',
        file: 'Relational-Algebra-&-Normalization.pdf' },
        { icon: '📄', title: 'TCP-Congestion-Control-Notes.pdf', info: 'Computer Networks • Mr. Micheal Obiri • 4 hrs ago',
            file: 'TCP-Congestion-Control-Notes.pdf' },
        { icon: '📊', title: 'Agile-Scrum-Lecture-Slides.pptx',
            info: 'Software Engineering • Mr. Kumah-Baku Eric • 1 day ago', file: 'Agile-Scrum-Lecture-Slides.pptx' },
    ];

    // ── BUILD TIMETABLE ──
    function buildTimetable(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;
        const days = ['MON', 'TUE', 'WED', 'THU', 'FRI'];
        const times = ['8:30–10:00', '10:00–11:30', '11:30–13:00', '13:00–14:30', '14:30–16:00', '16:00–17:30'];
        let html = `<div class="timetable-header-row" aria-hidden="true"><div>Time</div>`;
        times.forEach(t => html += `<div>${t}</div>`);
        html += `</div>`;
        days.forEach(day => {
            html += `<div class="timetable-row"><div class="day-label">${day}</div>`;
            for (let s = 0; s < 6; s++) {
                const course = courseData.find(c => c.day === day && c.slot === s);
                if (course) {
                    const cls = course.delivery.includes('Online') ? 'tt-cell occupied online' :
                        'tt-cell occupied';
                    html +=
                        `<div class="${cls}" data-course-id="${course.id}" tabindex="0" role="button" aria-label="${course.name} - ${course.time}">
          <span class="slot-title">${course.name}</span>
          <span class="slot-prof">${course.lecturer}</span>
          <span class="slot-room">${course.venue}</span>
          <span class="click-hint">🔍 Click for details</span>
        </div>`;
                } else {
                    html += `<div class="tt-cell"></div>`;
                }
            }
            html += `</div>`;
        });
        container.innerHTML = html;
        attachTimetableClickHandlers(container);
    }

    function attachTimetableClickHandlers(container) {
        container.querySelectorAll('.tt-cell.occupied, .tt-cell.online').forEach(cell => {
            cell.addEventListener('click', () => {
                const courseId = cell.dataset.courseId;
                openCourseDetailModal(courseId);
            });
            cell.addEventListener('keydown', e => {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault();
                    openCourseDetailModal(cell.dataset.courseId); }
            });
        });
    }

    function openCourseDetailModal(courseId) {
        const course = courseData.find(c => c.id === courseId);
        if (!course) return;
        document.getElementById('course-detail-title').textContent = '📖 ' + course.name;
        document.getElementById('modal-info-row').innerHTML = `
      <span class="modal-info-pill"><strong>Code:</strong> ${course.code}</span>
      <span class="modal-info-pill"><strong>Lecturer:</strong> ${course.lecturer}</span>
      <span class="modal-info-pill"><strong>Time:</strong> ${course.day} ${course.time}</span>
      <span class="modal-info-pill"><strong>Venue:</strong> ${course.venue}</span>
      <span class="modal-info-pill"><strong>Week:</strong> 5</span>
      <span class="modal-info-pill"><strong>Delivery:</strong> ${course.delivery}</span>`;
        document.getElementById('modal-topic').textContent = course.weekTopic;
        let quizHtml = '';
        course.quizzes.forEach(q => {
            quizHtml +=
                `<div class="quiz-item"><span>📝 ${q.name}</span><span class="deadline-tag tag-normal">Due: ${q.due}</span></div>`;
        });
        document.getElementById('modal-quizzes').innerHTML = quizHtml || '<p style="color:var(--text-muted);font-size:.8rem;">No quizzes available this week.</p>';
        let assignHtml = '';
        course.assignments.forEach(a => {
            assignHtml +=
                `<div class="assignment-item ${a.urgent?'urgent-entry':''}"><span>📋 ${a.name}</span><span class="deadline-tag ${a.urgent?'tag-urgent':'tag-normal'}">Due: ${a.due}</span></div>`;
        });
        document.getElementById('modal-assignments').innerHTML = assignHtml ||
            '<p style="color:var(--text-muted);font-size:.8rem;">No assignments pending.</p>';
        document.getElementById('courseDetailModal').classList.add('open');
        document.getElementById('courseDetailModal').setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeCourseDetailModal() {
        document.getElementById('courseDetailModal').classList.remove('open');
        document.getElementById('courseDetailModal').setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }
    document.getElementById('courseDetailClose').addEventListener('click', closeCourseDetailModal);
    document.getElementById('courseDetailModal').addEventListener('click', e => { if (e.target === document
            .getElementById('courseDetailModal')) closeCourseDetailModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.getElementById(
            'courseDetailModal').classList.contains('open')) closeCourseDetailModal(); });

    // ── BUILD COURSE CARDS ──
    function buildCourseCards(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;
        let html = '';
        courseData.forEach(c => {
            html += `
      <article class="course-card">
        <div class="card-accent ${c.accent}"></div>
        <div class="card-body">
          <div class="card-top"><span class="delivery-pill ${c.delivery.includes('Online')?'online':''}">${c.delivery}</span><span class="venue-tag">${c.venue}</span></div>
          <h3>${c.name}</h3><p class="lecturer-name">${c.lecturer}</p>
          <div class="card-tabs">
            <button class="tab-btn" data-course="${c.name}">Syllabus</button>
            <button class="tab-btn" data-course="${c.name}">Modules</button>
            <button class="tab-btn" data-course="${c.name}">Grades</button>
          </div>
        </div>
      </article>`;
        });
        container.innerHTML = html;
        container.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => showToast(`${btn.textContent.trim()} — ${btn.dataset.course}`,
                '📘'));
        });
    }

    // ── BUILD NOTES ──
    function buildNotes() {
        const container = document.getElementById('notes-feed');
        if (!container) return;
        let html = '';
        notesData.forEach(n => {
            html += `
      <div class="note-row">
        <div class="note-meta"><div class="file-icon" aria-hidden="true">${n.icon}</div><div class="note-info"><strong>${n.title}</strong><span>${n.info}</span></div></div>
        <button class="btn-dl" data-filename="${n.file}" aria-label="Download ${n.file}">Get File</button>
      </div>`;
        });
        container.innerHTML = html;
        container.querySelectorAll('.btn-dl').forEach(btn => {
            btn.addEventListener('click', () => showToast('Download started: ' + btn.dataset.filename,
                '📥'));
        });
    }

    // ── BUILD SUBMISSIONS ──
    function buildSubmissions() {
        const container = document.getElementById('submission-list');
        if (!container) return;
        container.innerHTML = `
    <li class="portal-item urgent" tabindex="0" role="button"><div class="pulse-dot alert" aria-hidden="true"></div><div class="portal-detail"><strong>Lab 3: Socket Programming Sandbox</strong><p>Computer Networks • Mr. Micheal Obiri</p><p class="deadline-urgent" id="countdown-display">Closes Tonight, 11:59 PM</p></div></li>
    <li class="portal-item" tabindex="0" role="button"><div class="pulse-dot" aria-hidden="true"></div><div class="portal-detail"><strong>SQL Query Design Portfolio Submission</strong><p>Database Management Systems • Mr. Anthony Sackey</p><p class="deadline-normal">Due June 08, 2026</p></div></li>
    <li class="portal-item" tabindex="0" role="button"><div class="pulse-dot" aria-hidden="true"></div><div class="portal-detail"><strong>OOP Practical – Inheritance & Polymorphism</strong><p>Object-Oriented Analysis & Scripting • Prof. E. Anakwa</p><p class="deadline-normal">Due June 14, 2026</p></div></li>`;
        container.querySelectorAll('.portal-item').forEach(item => {
            item.addEventListener('click', () => document.getElementById('assignmentModal').classList
                .add('open'));
            item.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e
                    .preventDefault();
                    document.getElementById('assignmentModal').classList.add('open'); } });
        });
    }

    // ── LIBRARY SYSTEM ──
    const librarySections = [
        { id: 'electricals', name: 'Electricals / Electronics', icon: '⚡',
            books: generateBooks('Electricals/Electronics', 180) },
        { id: 'statistics', name: 'Statistics / Economics', icon: '📈',
        books: generateBooks('Statistics/Economics', 160) },
        { id: 'finance', name: 'Finance', icon: '💰', books: generateBooks('Finance', 150) },
        { id: 'cs', name: 'Computer Science', icon: '💻', books: generateBooks('Computer Science', 200) },
        { id: 'math', name: 'Mathematics', icon: '🔢', books: generateBooks('Mathematics', 170) },
        { id: 'physics', name: 'Physics', icon: '⚛️', books: generateBooks('Physics', 140) },
        { id: 'engineering', name: 'Engineering', icon: '🔧', books: generateBooks('Engineering', 190) },
        { id: 'business', name: 'Business Management', icon: '🏢', books: generateBooks('Business Management',
            160) },
        { id: 'medicine', name: 'Medicine / Health Sciences', icon: '🩺',
        books: generateBooks('Medicine/Health', 175) },
        { id: 'law', name: 'Law', icon: '⚖️', books: generateBooks('Law', 130) },
        { id: 'arts', name: 'Arts & Humanities', icon: '🎨', books: generateBooks('Arts & Humanities', 155) },
        { id: 'biology', name: 'Biology & Life Sciences', icon: '🧬',
        books: generateBooks('Biology/Life Sciences', 145) },
        { id: 'chemistry', name: 'Chemistry', icon: '🧪', books: generateBooks('Chemistry', 135) },
        { id: 'psychology', name: 'Psychology', icon: '🧠', books: generateBooks('Psychology', 140) },
        { id: 'education', name: 'Education', icon: '🎓', books: generateBooks('Education', 150) },
        { id: 'agriculture', name: 'Agriculture', icon: '🌾', books: generateBooks('Agriculture', 125) },
        { id: 'architecture', name: 'Architecture', icon: '🏛️', books: generateBooks('Architecture', 120) },
        { id: 'datascience', name: 'Data Science & AI', icon: '🤖',
        books: generateBooks('Data Science/AI', 185) },
        { id: 'cybersecurity', name: 'Cybersecurity', icon: '🔒', books: generateBooks('Cybersecurity', 160) },
        { id: 'robotics', name: 'Robotics & IoT', icon: '🦾', books: generateBooks('Robotics/IoT', 140) },
        { id: 'environmental', name: 'Environmental Science', icon: '🌍',
            books: generateBooks('Environmental Science', 130) },
        { id: 'philosophy', name: 'Philosophy', icon: '💭', books: generateBooks('Philosophy', 110) },
        { id: 'sociology', name: 'Sociology', icon: '👥', books: generateBooks('Sociology', 125) },
        { id: 'linguistics', name: 'Linguistics', icon: '🗣️', books: generateBooks('Linguistics', 115) },
        { id: 'graphicdesign', name: 'Graphic Design', icon: '🎨', books: generateBooks('Graphic Design', 130) },
        { id: 'networking', name: 'Networking & Telecom', icon: '📡',
        books: generateBooks('Networking/Telecom', 155) },
    ];

    function generateBooks(category, count) {
        const prefixes = {
            'Electricals/Electronics': ['Circuit Analysis', 'Digital Signal Processing', 'Power Systems',
                'Microelectronics', 'Control Systems', 'Electromagnetic Theory', 'VLSI Design',
                'Embedded Systems', 'Analog Electronics', 'Power Electronics'
            ],
            'Statistics/Economics': ['Statistical Inference', 'Econometrics', 'Probability Theory',
                'Bayesian Analysis', 'Time Series', 'Regression Models', 'Game Theory', 'Macroeconomic Policy',
                'Microeconomic Theory', 'Applied Statistics'
            ],
            'Finance': ['Corporate Finance', 'Investment Banking', 'Risk Management', 'Financial Modeling',
                'Portfolio Theory', 'Derivatives', 'Behavioral Finance', 'International Finance',
                'FinTech', 'Mergers & Acquisitions'
            ],
            'Computer Science': ['Data Structures', 'Algorithms', 'Operating Systems', 'Compiler Design',
                'Software Engineering', 'Database Systems', 'Computer Networks', 'AI', 'Machine Learning',
                'Distributed Systems'
            ],
            'Mathematics': ['Linear Algebra', 'Abstract Algebra', 'Real Analysis', 'Complex Analysis',
                'Topology', 'Number Theory', 'Differential Equations', 'Numerical Methods',
                'Combinatorics', 'Graph Theory'
            ],
            'Physics': ['Classical Mechanics', 'Quantum Mechanics', 'Electrodynamics', 'Thermodynamics',
                'Optics', 'Nuclear Physics', 'Astrophysics', 'Condensed Matter', 'Particle Physics',
                'Relativity'
            ],
            'Engineering': ['Structural Analysis', 'Fluid Mechanics', 'Heat Transfer', 'Thermodynamics',
                'Manufacturing', 'Robotics', 'CAD/CAM', 'Materials Science', 'Systems Engineering',
                'Quality Control'
            ],
            'Business Management': ['Strategic Management', 'Marketing', 'HR Management', 'Operations',
                'Supply Chain', 'Entrepreneurship', 'Organizational Behavior', 'Business Ethics',
                'Accounting', 'Leadership'
            ],
            'Medicine/Health': ['Anatomy', 'Physiology', 'Pathology', 'Pharmacology', 'Epidemiology',
                'Immunology', 'Neuroscience', 'Cardiology', 'Pediatrics', 'Surgery'
            ],
            'Law': ['Constitutional Law', 'Criminal Law', 'Contract Law', 'Tort Law', 'International Law',
                'Human Rights', 'Corporate Law', 'Property Law', 'Evidence', 'Jurisprudence'
            ],
            'Arts & Humanities': ['Art History', 'Literary Theory', 'Philosophy', 'Musicology', 'Theater',
                'Cultural Studies', 'Film Studies', 'Classics', 'Religious Studies', 'Creative Writing'
            ],
            'Biology/Life Sciences': ['Molecular Biology', 'Genetics', 'Ecology', 'Evolutionary Biology',
                'Microbiology', 'Biochemistry', 'Botany', 'Zoology', 'Cell Biology', 'Bioinformatics'
            ],
            'Chemistry': ['Organic Chemistry', 'Inorganic Chemistry', 'Physical Chemistry', 'Analytical Chemistry',
                'Biochemistry', 'Polymer Chemistry', 'Spectroscopy', 'Catalysis', 'Nanochemistry',
                'Green Chemistry'
            ],
            'Psychology': ['Cognitive Psychology', 'Developmental Psychology', 'Social Psychology',
                'Clinical Psychology', 'Neuropsychology', 'Abnormal Psychology', 'Behavioral Psychology',
                'Positive Psychology', 'Forensic Psychology', 'Educational Psychology'
            ],
            'Education': ['Curriculum Design', 'Assessment', 'EdTech', 'Special Education', 'Literacy',
                'STEM Education', 'Adult Learning', 'Classroom Management', 'Policy', 'Pedagogy'
            ],
            'Agriculture': ['Soil Science', 'Crop Production', 'Agronomy', 'Animal Husbandry',
                'Agricultural Economics', 'Horticulture', 'Irrigation', 'Plant Breeding', 'Agroforestry',
                'Sustainable Agriculture'
            ],
            'Architecture': ['Urban Design', 'Sustainable Architecture', 'History of Architecture',
                'Structural Design', 'Landscape Architecture', 'Interior Design', 'Building Technology',
                'Digital Fabrication', 'Parametric Design', 'Housing'
            ],
            'Data Science/AI': ['Deep Learning', 'NLP', 'Computer Vision', 'Reinforcement Learning',
                'Big Data', 'Predictive Analytics', 'Data Mining', 'TensorFlow', 'PyTorch', 'MLOps'
            ],
            'Cybersecurity': ['Network Security', 'Cryptography', 'Ethical Hacking', 'Penetration Testing',
                'Digital Forensics', 'Security Architecture', 'Cloud Security', 'Malware Analysis',
                'Zero Trust', 'Incident Response'
            ],
            'Robotics/IoT': ['Robot Kinematics', 'Sensor Networks', 'IoT Protocols', 'Edge Computing',
                'Autonomous Systems', 'Computer Vision for Robots', 'ROS', 'Wearable Tech',
                'Smart Cities', 'Industrial IoT'
            ],
            'Environmental Science': ['Climate Change', 'Conservation', 'Environmental Policy',
                'Renewable Energy', 'Oceanography', 'Atmospheric Science', 'Waste Management',
                'Biodiversity', 'GIS', 'Sustainability'
            ],
            'Philosophy': ['Ethics', 'Metaphysics', 'Epistemology', 'Logic', 'Political Philosophy',
                'Philosophy of Mind', 'Aesthetics', 'Existentialism', 'Phenomenology', 'Eastern Philosophy'
            ],
            'Sociology': ['Social Theory', 'Urban Sociology', 'Gender Studies', 'Race & Ethnicity',
                'Deviance', 'Family Sociology', 'Globalization', 'Social Movements', 'Media',
                'Research Methods'
            ],
            'Linguistics': ['Syntax', 'Semantics', 'Phonology', 'Sociolinguistics', 'Psycholinguistics',
                'Computational Linguistics', 'Historical Linguistics', 'Morphology', 'Pragmatics',
                'Language Acquisition'
            ],
            'Graphic Design': ['Typography', 'Branding', 'UI/UX Design', 'Illustration', 'Motion Graphics',
                'Color Theory', 'Layout Design', 'Packaging Design', 'Design Thinking', 'Adobe Suite'
            ],
            'Networking/Telecom': ['TCP/IP', 'Wireless Networks', 'SDN', '5G Technology', 'Optical Networks',
                'Network Protocols', 'QoS', 'Network Management', 'VoIP', 'Satellite Communications'
            ],
        };
        const defaultPrefixes = ['Introduction to', 'Advanced', 'Fundamentals of', 'Principles of', 'Topics in',
            'Essentials of', 'Modern', 'Applied', 'Theoretical', 'Practical'
        ];
        const authors = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
            'Rodriguez', 'Martinez', 'Anderson', 'Taylor', 'Thomas', 'Moore', 'Jackson', 'Lee', 'Harris',
            'Clark', 'Lewis', 'Walker', 'Hall', 'Allen', 'Young', 'King', 'Wright', 'Scott', 'Green', 'Baker',
            'Adams', 'Nelson'
        ];
        const catPrefixes = prefixes[category] || defaultPrefixes;
        const books = [];
        for (let i = 0; i < count; i++) {
            const prefix = catPrefixes[i % catPrefixes.length];
            const suffixNum = Math.floor(i / catPrefixes.length) + 1;
            const title = suffixNum > 1 ? `${prefix} (Vol. ${suffixNum})` : prefix;
            const author = authors[Math.floor(Math.random() * authors.length)];
            const year = 2010 + Math.floor(Math.random() * 15);
            const status = Math.random() > 0.25 ? 'available' : 'borrowed';
            books.push({ title, author, year, status, id: `${category}-${i}` });
        }
        return books;
    }
    let totalBooks = 0;
    librarySections.forEach(s => totalBooks += s.books.length);
    document.getElementById('lib-total-count').textContent = totalBooks.toLocaleString() + '+ titles';
    let currentLibSection = null;

    function buildLibrarySidebar() {
        const container = document.getElementById('library-sidebar');
        let html = '<h3>📂 Library Sections</h3>';
        librarySections.forEach(s => {
            html +=
                `<button class="lib-category" data-section="${s.id}">${s.icon} ${s.name} <span class="cat-count">${s.books.length}</span></button>`;
        });
        container.innerHTML = html;
        container.querySelectorAll('.lib-category').forEach(btn => {
            btn.addEventListener('click', () => {
                const secId = btn.dataset.section;
                selectLibrarySection(secId);
                container.querySelectorAll('.lib-category').forEach(b => b.classList
                    .remove('active-cat'));
                btn.classList.add('active-cat');
            });
        });
    }

    function selectLibrarySection(secId) {
        currentLibSection = librarySections.find(s => s.id === secId);
        if (!currentLibSection) return;
        document.getElementById('lib-section-title').textContent = currentLibSection.icon + ' ' + currentLibSection
            .name;
        document.getElementById('lib-section-subtitle').textContent =
            `${currentLibSection.books.length} books available • Click a book to borrow`;
        document.getElementById('book-search').value = '';
        renderBooks(currentLibSection.books);
    }

    function renderBooks(books) {
        const grid = document.getElementById('book-grid');
        if (!grid) return;
        let html = '';
        books.forEach(b => {
            html += `
      <div class="book-card" data-book-id="${b.id}" tabindex="0">
        <div class="book-title">${b.title}</div>
        <div class="book-author">${b.author} • ${b.year}</div>
        <span class="book-status ${b.status==='available'?'status-available':'status-borrowed'}">${b.status==='available'?'✅ Available':'🔴 Borrowed'}</span>
      </div>`;
        });
        grid.innerHTML = html || '<p style="color:var(--text-muted);text-align:center;padding:3rem;">No books found.</p>';
        grid.querySelectorAll('.book-card').forEach(card => {
            card.addEventListener('click', () => {
                const bookId = card.dataset.bookId;
                let foundBook = null;
                for (const s of librarySections) {
                    foundBook = s.books.find(b => b.id === bookId);
                    if (foundBook) break;
                }
                if (foundBook) {
                    showToast(
                        `📖 "${foundBook.title}" by ${foundBook.author} — ${foundBook.status==='available'?'Available for rent!':'Currently borrowed.'}`,
                        '📚');
                }
            });
        });
    }

    document.getElementById('book-search').addEventListener('input', function() {
        const query = this.value.toLowerCase().trim();
        if (!currentLibSection) return;
        if (!query) { renderBooks(currentLibSection.books); return; }
        const filtered = currentLibSection.books.filter(b => b.title.toLowerCase().includes(
            query) || b.author.toLowerCase().includes(query));
        renderBooks(filtered);
    });

    // ── GRADES SYSTEM ──
    const semesterGrades = [{
        sem: 'Level 100 — Semester 1',
        gpa: '3.45',
        courses: [
            { name: 'Basic Computer & IT Concepts', code: 'CS101', grade: 'A', points: '4.0',
                credits: '3' },
            { name: 'Introduction to Programming (C)', code: 'CS102', grade: 'B+', points: '3.3',
                credits: '4' },
            { name: 'Discrete Mathematics', code: 'MATH101', grade: 'A-', points: '3.7',
            credits: '3' },
            { name: 'Communication Skills & Academic Writing', code: 'ENGL101', grade: 'B',
                points: '3.0', credits: '2' },
            { name: 'Foundation of Information Technology', code: 'CS103', grade: 'A', points: '4.0',
                credits: '3' },
        ]
    }, {
        sem: 'Level 100 — Semester 2',
        gpa: '3.60',
        courses: [
            { name: 'Basic Electronics / Digital Logic Design', code: 'CS104', grade: 'A-',
                points: '3.7', credits: '4' },
            { name: 'Introduction to Programming (Python)', code: 'CS105', grade: 'A', points: '4.0',
                credits: '4' },
            { name: 'Calculus I', code: 'MATH102', grade: 'B+', points: '3.3', credits: '3' },
            { name: 'Academic Writing II', code: 'ENGL102', grade: 'B', points: '3.0', credits: '2' },
            { name: 'IT & Society', code: 'CS106', grade: 'A', points: '4.0', credits: '2' },
        ]
    }, {
        sem: 'Level 200 — Semester 1',
        gpa: '3.55',
        courses: [
            { name: 'Object-Oriented Programming (Java)', code: 'CS201', grade: 'A', points: '4.0',
                credits: '4' },
            { name: 'Data Structures and Algorithms', code: 'CS202', grade: 'B+', points: '3.3',
                credits: '4' },
            { name: 'Computer Architecture and Organization', code: 'CS203', grade: 'A-',
            points: '3.7', credits: '3' },
            { name: 'Probability and Statistics', code: 'STAT201', grade: 'B', points: '3.0',
                credits: '3' },
            { name: 'Linear Algebra', code: 'MATH201', grade: 'A', points: '4.0', credits: '3' },
        ]
    }, {
        sem: 'Level 200 — Semester 2',
        gpa: '3.48',
        courses: [
            { name: 'Object-Oriented Programming (C++)', code: 'CS204', grade: 'A-', points: '3.7',
                credits: '4' },
            { name: 'Database Management Systems', code: 'CS205', grade: 'A', points: '4.0',
            credits: '4' },
            { name: 'Operating Systems', code: 'CS206', grade: 'B+', points: '3.3', credits: '3' },
            { name: 'Systems Analysis and Design', code: 'CS207', grade: 'B', points: '3.0',
            credits: '3' },
            { name: 'Calculus II', code: 'MATH202', grade: 'B+', points: '3.3', credits: '3' },
        ]
    }, {
        sem: 'Level 300 — Semester 1',
        gpa: '3.62',
        courses: [
            { name: 'Computer Networks and Data Communications', code: 'CS301', grade: 'A',
                points: '4.0', credits: '4' },
            { name: 'Software Engineering', code: 'CS302', grade: 'A-', points: '3.7', credits: '3' },
            { name: 'Web Application Development', code: 'CS303', grade: 'A', points: '4.0',
            credits: '4' },
            { name: 'Research Methods in Computing', code: 'CS304', grade: 'B+', points: '3.3',
                credits: '2' },
            { name: 'Numerical Methods', code: 'MATH301', grade: 'B', points: '3.0', credits: '3' },
        ]
    }, {
        sem: 'Level 300 — Semester 2',
        gpa: '3.50',
        courses: [
            { name: 'Human-Computer Interaction (HCI)', code: 'CS305', grade: 'A-', points: '3.7',
                credits: '3' },
            { name: 'Automata Theory and Computability', code: 'CS306', grade: 'B+', points: '3.3',
                credits: '3' },
            { name: 'Artificial Intelligence / Machine Learning Basics', code: 'CS307', grade: 'A',
                points: '4.0', credits: '4' },
            { name: 'Mobile Application Development', code: 'CS308', grade: 'A', points: '4.0',
                credits: '3' },
            { name: 'Technical Writing', code: 'ENGL301', grade: 'B', points: '3.0', credits: '2' },
        ]
    }, {
        sem: 'Level 400 — Semester 1',
        gpa: '3.58',
        courses: [
            { name: 'Information Security / Cryptography', code: 'CS401', grade: 'A', points: '4.0',
                credits: '4' },
            { name: 'Distributed Systems / Cloud Computing', code: 'CS402', grade: 'A-',
            points: '3.7', credits: '4' },
            { name: 'Compilers and Language Translators', code: 'CS403', grade: 'B+', points: '3.3',
                credits: '3' },
            { name: 'Internet of Things (IoT) – Elective', code: 'CS404', grade: 'A', points: '4.0',
                credits: '3' },
            { name: 'Big Data Analytics – Elective', code: 'CS405', grade: 'A-', points: '3.7',
                credits: '3' },
        ]
    }, ];
    let cgpaTotal = 0;
    let totalCredits = 0;
    semesterGrades.forEach(sem => {
        sem.courses.forEach(c => {
            cgpaTotal += parseFloat(c.points) * parseInt(c.credits);
            totalCredits += parseInt(c.credits);
        });
    });
    const cgpa = (cgpaTotal / totalCredits).toFixed(2);
    document.getElementById('cgpa-display').textContent = cgpa;

    function buildGradesView() {
        const container = document.getElementById('grades-container');
        let html = '';
        semesterGrades.forEach(sem => {
            html +=
                `<div class="grades-semester"><h3>${sem.sem}</h3><p class="sem-gpa">Semester GPA: <strong>${sem.gpa}</strong></p><table class="grades-table"><thead><tr><th>Course Code</th><th>Course Name</th><th>Credits</th><th>Grade</th><th>Points</th></tr></thead><tbody>`;
            sem.courses.forEach(c => {
                const gradeClass = c.grade.startsWith('A') ? 'grade-a' : c.grade.startsWith(
                    'B') ? 'grade-b' : 'grade-c';
                html +=
                    `<tr><td>${c.code}</td><td>${c.name}</td><td>${c.credits}</td><td><span class="grade-badge ${gradeClass}">${c.grade}</span></td><td>${c.points}</td></tr>`;
            });
            html += `</tbody></table></div>`;
        });
        container.innerHTML = html;
    }

    // ── NAVIGATION ──
    const navBtns = document.querySelectorAll('.nav-btn[data-view]');
    const views = document.querySelectorAll('.view');
    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.view;
            navBtns.forEach(b => { b.classList.remove('active');
                b.setAttribute('aria-selected', 'false'); });
            views.forEach(v => v.classList.remove('active'));
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            const targetView = document.getElementById('view-' + target);
            if (targetView) targetView.classList.add('active');
        });
        btn.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e
                .preventDefault();
                btn.click(); } });
    });

    // ── TOAST ──
    const toastContainer = document.getElementById('toastContainer');
    let toastId = 0;

    function showToast(message, icon = '✅') {
        const id = ++toastId;
        const el = document.createElement('div');
        el.className = 'toast';
        el.setAttribute('role', 'status');
        el.innerHTML =
            `<span class="toast-icon">${icon}</span><span>${message}</span><button class="toast-close" aria-label="Dismiss notification">✕</button>`;
        toastContainer.appendChild(el);
        requestAnimationFrame(() => { requestAnimationFrame(() => el.classList.add('show')); });
        const dismiss = () => { el.classList.remove('show');
            el.addEventListener('transitionend', () => el.remove(), { once: true }); };
        el.querySelector('.toast-close').addEventListener('click', dismiss);
        setTimeout(dismiss, 4200);
        return id;
    }

    // ── ASSIGNMENT MODAL ──
    const assignmentModal = document.getElementById('assignmentModal');
    document.getElementById('assignmentPortalBtn').addEventListener('click', () => { assignmentModal.classList
            .add('open');
        assignmentModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; });
    document.getElementById('modalClose').addEventListener('click', () => { assignmentModal.classList.remove(
            'open');
        assignmentModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = ''; });
    assignmentModal.addEventListener('click', e => { if (e.target === assignmentModal) { assignmentModal
            .classList.remove('open');
            assignmentModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = ''; } });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && assignmentModal.classList.contains(
            'open')) { assignmentModal.classList.remove('open');
            assignmentModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = ''; } });

    // ── SYS LOGS ──
    document.getElementById('sysLogsBtn').addEventListener('click', () => showToast(
        'No new system logs — all services nominal.', '🖥️'));

    // ── COUNTDOWN ──
    const countdownEl = document.getElementById('countdown-display');
    const today = new Date();
    const deadline = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23, 59, 0, 0);

    function updateCountdown() {
        if (!countdownEl) return;
        const now = new Date();
        const diff = deadline - now;
        if (diff <= 0) { countdownEl.textContent = 'Deadline passed';
            countdownEl.style.color = 'var(--text-muted)'; return; }
        const h = Math.floor(diff / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        const s = Math.floor((diff % 60000) / 1000);
        countdownEl.textContent = `Closes in ${h}h ${String(m).padStart(2,'0')}m ${String(s).padStart(2,'0')}s`;
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);

    // ── CALENDAR ──
    function buildCalendar() {
        const grid = document.getElementById('calGrid');
        if (!grid) return;
        grid.innerHTML = '';
        const todayD = new Date().getDate();
        const todayM = new Date().getMonth();
        const todayY = new Date().getFullYear();
        const year = 2026,
            month = 5;
        const isCurrentMonth = (todayM === month && todayY === year);
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const eventDays = [12, 26];
        const fillers = firstDay;
        for (let i = 0; i < fillers; i++) {
            const span = document.createElement('span');
            span.textContent = 31 - fillers + 1 + i;
            span.className = 'faded';
            span.setAttribute('aria-hidden', 'true');
            grid.appendChild(span);
        }
        for (let d = 1; d <= daysInMonth; d++) {
            const span = document.createElement('span');
            span.textContent = d;
            span.setAttribute('role', 'gridcell');
            span.setAttribute('aria-label', `June ${d}, 2026`);
            if (isCurrentMonth && d === todayD) { span.classList.add('today');
                span.setAttribute('aria-current', 'date'); }
            if (eventDays.includes(d)) { span.classList.add('has-event');
                span.setAttribute('aria-label', `June ${d}, 2026 — academic milestone`); }
            grid.appendChild(span);
        }
    }

    // ── SETTINGS ──
    const darkModeToggle = document.getElementById('darkModeToggle');
    darkModeToggle.addEventListener('change', function() {
        document.body.classList.toggle('dark-mode', !this.checked);
        showToast(this.checked ? '🌙 Dark mode enabled' : '☀️ Light mode enabled', '🎨');
    });
    document.querySelectorAll('.theme-dot').forEach(dot => {
        dot.addEventListener('click', function() {
            document.querySelectorAll('.theme-dot').forEach(d => d.classList.remove(
                'active-theme'));
            this.classList.add('active-theme');
            const theme = this.dataset.theme;
            document.body.classList.remove('theme-ocean', 'theme-sunset', 'theme-emerald',
                'theme-royal');
            if (theme !== 'default') document.body.classList.add('theme-' + theme);
            showToast('🎨 Theme changed to ' + theme.charAt(0).toUpperCase() + theme.slice(1),
                '✨');
        });
    });
    document.getElementById('changePwdBtn').addEventListener('click', () => {
        const curr = document.getElementById('currentPwd').value;
        const newP = document.getElementById('newPwd').value;
        const conf = document.getElementById('confirmPwd').value;
        if (!curr || !newP || !conf) { showToast('Please fill all password fields.', '⚠️'); return; }
        if (newP !== conf) { showToast('New passwords do not match!', '❌'); return; }
        if (newP.length < 6) { showToast('Password must be at least 6 characters.', '⚠️'); return; }
        showToast('🔐 Password updated successfully!', '✅');
        document.getElementById('currentPwd').value = '';
        document.getElementById('newPwd').value = '';
        document.getElementById('confirmPwd').value = '';
    });
    document.getElementById('fontSizeSelect').addEventListener('change', function() {
        document.documentElement.style.fontSize = this.value;
        showToast('📏 Font size set to ' + this.value, '✅');
    });

    // ── META LINKS ──
    document.querySelectorAll('.meta-link').forEach(link => {
        link.addEventListener('click', e => { e.preventDefault();
            showToast('Full view coming soon.', '🔍'); });
    });

    // ── INITIALIZE ALL ──
    buildTimetable('dashboard-timetable');
    buildTimetable('timetable-full');
    buildCourseCards('dashboard-courses');
    buildCourseCards('courses-full');
    buildNotes();
    buildSubmissions();
    buildCalendar();
    buildLibrarySidebar();
    buildGradesView();
    // Auto-select first library section
    if (librarySections.length > 0) {
        const firstCat = document.querySelector('.lib-category');
        if (firstCat) { firstCat.classList.add('active-cat');
            selectLibrarySection(firstCat.dataset.section); }
    }
});