// ============================================
//   SARANG RAO — MODEL CARD PORTFOLIO 2026
// ============================================

// ===== DATA =====
const data = {

    experience: [
        {
            id: 'RUN-01',
            status: 'running',
            date: 'JAN 2026 — PRESENT',
            role: 'AI Team Lead',
            org: 'TenancyPassport',
            loc: 'Remote',
            points: [
                'Leads a team of 5 AI interns; owns FastAPI backend services for document-intelligence agents with Google ADK orchestration.',
                'Consolidated two fragmented codebases into one maintained production repo; standardized structure, APIs, and onboarding docs.',
                'Ships a production CV pipeline for property room-inventory verification; built conversational AI with session state persistence.',
            ],
            tags: ['Team Lead', 'LangGraph', 'Google ADK', 'FastAPI', 'OpenCV']
        },
    ],

    featuredProjects: [
        {
            title: 'Elysia-AI',
            category: 'AI AGENTS',
            caseStudy: 'elysia',
            subtitle: 'Real-time voice AI desktop assistant · Solo project',
            description: 'Gemini Live API voice assistant with bidirectional audio, wake word, and screen sharing across a 3-process architecture (React, Node, Python) — 110+ tools across 21 modules and 4 OS backends.',
            metrics: [
                { v: '110+', k: 'TOOLS' },
                { v: '3', k: 'PROCESS ARCH' },
                { v: '4', k: 'OS BACKENDS' }
            ],
            shipLog: [
                'Designed a 3-process architecture: React shell, Node orchestrator, Python desktop agent — communicating over WebSockets.',
                '~110 tool functions across 21 modules with 4 OS backends (Linux GNOME/Wayland, macOS, Windows).',
                'Persistent memory with 7-category extraction + canvas holographic visualizer with video character states.'
            ],
            tags: ['Gemini Live API', 'LangGraph', 'Electron', 'TypeScript', 'WebRTC'],
            links: [
                { name: 'GITHUB ↗', url: 'https://github.com/SarangRao20/Elysia-AI' }
            ]
        },
        {
            title: 'HP Battery Charge Limiter',
            category: 'TOOLS & SYSTEMS',
            caseStudy: 'battery',
            subtitle: 'Hardware charge thresholds · Open source',
            description: 'Reverse-engineered HP Embedded Controller (EC) firmware registers to enforce hardware-level battery charge limits on Windows and Arch Linux — shared openly as a community safety fix.',
            tags: ['Embedded Controller', 'ACPI', 'Windows', 'Arch Linux'],
            links: [
                { name: 'GITHUB ↗', url: 'https://github.com/SarangRao20/battery-charge-limiter' }
            ]
        },
        {
            title: 'First Principles',
            category: 'LEARNING TOOLS',
            caseStudy: 'first-principles',
            subtitle: 'Engineering prep workspace · Open source',
            description: 'Local-first engineering prep workspace for DSA, system design, and interactive backend lessons, with a companion terminal CLI.',
            tags: ['DSA', 'System Design', 'Backend', 'CLI'],
            links: [
                { name: 'LIVE DEMO ↗', url: 'https://sarangrao20.github.io/first-principles/' },
                { name: 'GITHUB ↗', url: 'https://github.com/SarangRao20/first-principles' }
            ]
        },
        {
            title: 'FinServe NBFC',
            category: 'AI AGENTS',
            caseStudy: 'nbfc',
            subtitle: 'Multi-agent loan origination · Team lead',
            description: 'LangGraph multi-agent pipeline connecting KYC, fraud detection, underwriting, and sanction agents with Gemini Vision + OCR document extraction, Redis state caching, and MongoDB.',
            metrics: [
                { v: '4', k: 'AGENT TYPES' },
                { v: 'OCR', k: 'VISION PARSER' },
                { v: 'CI/CD', k: 'VERCEL DEPLOYED' }
            ],
            shipLog: [
                'Orchestrated KYC → fraud → underwriting → sanction agents with structured state passing on LangGraph.',
                'Gemini Vision + OCR document extraction with confidence checks and manual review fallback.',
                'FastAPI + MongoDB + Redis on Vercel with CI/CD — live production deploy.'
            ],
            tags: ['LangGraph', 'Gemini Vision', 'FastAPI', 'Redis', 'MongoDB'],
            links: [
                { name: 'LIVE DEMO ↗', url: 'https://nbfc-inc.vercel.app/' },
                { name: 'GITHUB ↗', url: 'https://github.com/SarangRao20/NBFC' }
            ]
        }
    ],

    additionalProjects: [
        {
            title: 'Nivana',
            category: 'AI AGENTS',
            subtitle: 'Mental health conversational AI · Team',
            description: 'Built a mental health platform with an emotional vector engine tracking mood across sessions and triggering interventions on deterioration. Multi-layered AI pipeline: Ollama for local intent classification, Gemini for conversational responses, crisis detection with automatic escalation. Full stack: Flask, PostgreSQL, Redis, Celery, React.',
            metrics: [
                { v: 'PHQ-9', k: 'DEPRESSION' },
                { v: 'GAD-7', k: 'ANXIETY' },
                { v: 'ASYNC', k: 'CELERY WORKERS' }
            ],
            shipLog: [
                'Emotional vector engine tracks mood across sessions; triggers interventions when signals deteriorate.',
                'Three-layer AI pipeline: local intent (Ollama) → conversational (Gemini) → crisis detection with automatic escalation.',
                'Shipped full stack: Flask, PostgreSQL, Redis, Celery async alerts and reports.'
            ],
            tags: ['Flask', 'PostgreSQL', 'Redis', 'Celery', 'Gemini API'],
            metric: 'CONVERSATIONAL AI',
            links: [
                { name: 'LIVE DEMO ↗', url: 'https://nivana-azure.vercel.app' },
                { name: 'GITHUB ↗', url: 'https://github.com/SarangRao20/Nivana' }
            ]
        },
        {
            title: 'LeetCode Wrapped',
            category: 'DATA VIZ',
            subtitle: 'Spotify Wrapped for LeetCode · Solo project',
            description: 'Full-stack data visualization platform with FastAPI querying the LeetCode GraphQL API to aggregate yearly submission statistics: difficulty breakdowns, active days, and acceptance trends. Redis caching for rate limits, Recharts interactive charts for streak tracking and yearly retrospectives. Deployed on Vercel.',
            metrics: [
                { v: 'GRAPHQL', k: 'API' },
                { v: 'REDIS', k: 'CACHED' },
                { v: 'RECHARTS', k: 'VIZ' }
            ],
            shipLog: [
                'FastAPI queries LeetCode\u2019s GraphQL API to aggregate yearly submission statistics.',
                'Redis caching to respect API rate limits; Recharts for streak tracking and yearly retrospectives.',
                'CI/CD on Vercel \u2014 live deploy with cached analytics pipeline.'
            ],
            tags: ['FastAPI', 'React', 'GraphQL', 'Redis', 'Recharts'],
            metric: 'INTERACTIVE CHARTS',
            links: [
                { name: 'LIVE DEMO ↗', url: 'https://leetcode-wrapped-two.vercel.app' },
                { name: 'GITHUB ↗', url: 'https://github.com/SarangRao20/LeetCodeWrapped' }
            ]
        },
        {
            title: 'OLA BDM Analytics',
            category: 'DATA VIZ',
            description: 'Revenue and driver analytics on 50K+ ride records: cohort analysis, executive dashboards, statistical modeling for cancellations and earnings variability.',
            metric: '50K+ RECORDS',
            links: [
                { name: 'DEPLOYED ↗', url: 'https://SarangRao20.github.io/BDM_OLA/' },
                { name: 'GITHUB ↗', url: 'https://github.com/SarangRao20/BDM_OLA' }
            ]
        },
        {
            title: 'Hospital Management System',
            category: 'FULL STACK',
            description: 'Multi-role hospital platform (Admin, Doctor, Patient) with Flask REST API, Vue.js frontend, JWT auth, Celery async task processing, 10+ entity relational schema.',
            metric: 'IITM MAD2 — GRADED A',
            links: [
                { name: 'GITHUB ↗', url: 'https://github.com/SarangRao20/Hospital-Management-System---V2' }
            ]
        },
        {
            title: 'Temple Run (Position-Based)',
            category: 'COMPUTER VISION',
            description: 'Position-based game controller using MediaPipe hand tracking and OpenCV — hand gestures drive in-game movement via grid-based finger position mapping.',
            metric: 'CV · MEDIAPIPE',
            links: [
                { name: 'GITHUB ↗', url: 'https://github.com/SarangRao20/Temple-Run-game-Position-Based' }
            ]
        },
        {
            title: 'Reading Hall Occupancy',
            category: 'COMPUTER VISION',
            description: 'Real-time seat occupancy detection using YOLOv8 and OpenCV with grid calibration for reading hall monitoring.',
            metric: 'YOLOv8 · OPENCV',
            links: [
                { name: 'GITHUB ↗', url: 'https://github.com/SarangRao20/Reading-hall-management' }
            ]
        }
    ],

    skills: [
        { group: 'LANGUAGES', items: ['Python', 'C++', 'SQL', 'JavaScript', 'TypeScript'] },
        { group: 'AI / ML', items: ['LangGraph', 'LangChain', 'Gemini API', 'LLM Orchestration', 'Prompt Engineering', 'RAG', 'OpenCV', 'YOLO', 'OCR'] },
        { group: 'BACKEND', items: ['FastAPI', 'Flask', 'REST APIs', 'Celery', 'PostgreSQL', 'MongoDB', 'Redis', 'SQLAlchemy'] },
        { group: 'FRONTEND', items: ['React', 'Vue.js', 'TypeScript', 'Tailwind CSS'] },
        { group: 'TOOLS & SYSTEMS', items: ['Git', 'Linux', 'Docker', 'Google ADK', 'Groq', 'Playwright', 'Swagger', 'JWT'] }
    ],
    benchmarks: [
        { value: 2, suffix: '', label: 'IDEATHON WINS' },
        { value: 1, suffix: '%', label: 'TOP NATIONAL · RELIANCE SCHOLAR' },
        { value: 4, suffix: '+', label: 'PROD SYSTEMS · LIVE' },
        { value: 5, suffix: '', label: 'INTERNS LED' }
    ]
};

// ===== RENDERERS =====
function renderExperience() {
    const el = document.getElementById('experience-log');
    if (!el) return;
    el.innerHTML = data.experience.map(exp => `
        <li class="log-entry reveal ${exp.status === 'running' ? 'is-running' : ''}" id="${exp.id}">
            <div class="log-rail">
                <span class="log-id mono">${exp.id}</span>
                <span class="log-status mono ${exp.status === 'running' ? 'status-run' : 'status-done'}">
                    ${exp.status === 'running' ? '<span class="dot" aria-hidden="true"></span>RUNNING' : 'COMPLETE'}
                </span>
            </div>
            <div class="log-body">
                <p class="log-date mono">${exp.date}${exp.loc ? ` · ${exp.loc}` : ''}</p>
                <h3 class="log-role">${exp.role}</h3>
                <p class="log-org">${exp.org}</p>
                ${exp.points.length ? `<ul class="log-points">
                    ${exp.points.map(p => `<li>${p}</li>`).join('')}
                </ul>` : ''}
                <div class="tag-row">
                    ${exp.tags.map(t => `<span class="tag mono">${t}</span>`).join('')}
                </div>
            </div>
        </li>
    `).join('');
}

function projectDeckBg(p) {
    const imgs = {
        elysia: 'assets/editorial/elysia-frame.jpg',
        battery: 'assets/editorial/battery-proof.png',
        'first-principles': 'assets/editorial/first-principles-banner.jpg'
    };
    if (imgs[p.caseStudy]) {
        return `<img class="deck-bg" loading="lazy" src="${imgs[p.caseStudy]}" alt="">`;
    }
    return `<div class="deck-bg deck-bg-dag" aria-hidden="true">
        <div class="cover-dag mono">
            <div class="dag-node"><span>KYC</span><em>0.98</em></div>
            <i class="dag-arrow">→</i>
            <div class="dag-node"><span>FRAUD</span><em>0.96</em></div>
            <i class="dag-arrow">→</i>
            <div class="dag-node"><span>UNDERWRITE</span><em>0.94</em></div>
            <i class="dag-arrow">→</i>
            <div class="dag-node is-pass"><span>SANCTION</span><em>PASS</em></div>
        </div>
    </div>`;
}

function renderFeatured() {
    const el = document.getElementById('featured-grid');
    if (!el) return;
    const deckMeta = {
        elysia: { badge: 'Solo Flagship', railTitle: 'Elysia-AI', railSub: 'Real-Time Voice AI', stats: [['110+', 'Tools'], ['3-Proc', 'Architecture'], ['4 OS', 'Backends']], glass: ['Gemini Live', '110+ Tools', 'WebSockets', '4 OS Backends'] },
        battery: { badge: 'Open Source', railTitle: 'HP Limiter', railSub: 'EC Firmware Hack', stats: [['80%', 'Charge Cap'], ['ACPI', 'EC Registers'], ['2 OS', 'Win + Arch']], glass: ['EC 0x3E', 'ACPI', 'Windows', 'Arch Linux'] },
        'first-principles': { badge: 'Open Source', railTitle: '1st Principles', railSub: 'DSA & Systems Lab', stats: [['31', 'Backend Labs'], ['DSA', 'Templates'], ['CLI', 'Local-First']], glass: ['DSA Sheets', 'System Design', '31 Labs', 'Terminal CLI'] },
        nbfc: { badge: 'Team Lead', railTitle: 'FinServe NBFC', railSub: 'Multi-Agent Loan', stats: [['4', 'LangGraph Agents'], ['OCR', 'Gemini Vision'], ['Live', 'Vercel CI/CD']], glass: ['LangGraph', 'Gemini Vision', 'FastAPI', 'Redis + Mongo'] }
    };

    el.innerHTML = `
        <div class="deck-stage" id="deck-stage" role="region" aria-label="Featured projects showcase">
            <div class="deck-track">
                ${data.featuredProjects.map((p, i) => {
                    const m = deckMeta[p.caseStudy] || { badge: p.category, railTitle: p.title, railSub: p.category, stats: [], glass: p.tags.slice(0, 4) };
                    return `
                    <article class="deck-card${i === 0 ? ' is-active' : ''}" data-idx="${i}">
                        <div class="deck-main">
                            <div class="deck-media">
                                ${projectDeckBg(p)}
                                <div class="deck-media-fade" aria-hidden="true"></div>
                                <span class="deck-pid mono">P-0${i + 1} · ${m.badge.toUpperCase()}</span>
                                <div class="deck-ext">
                                    ${p.links.map(l => `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="deck-icon-link mono">${l.name}</a>`).join('')}
                                </div>
                            </div>
                            <div class="deck-body">
                                <div class="deck-head">
                                    <div>
                                        <h3 class="deck-title">${p.title}</h3>
                                        <p class="deck-sub mono">${p.subtitle || m.railSub}</p>
                                    </div>
                                    <div class="deck-chips mono">
                                        ${m.glass.map(g => `<span class="deck-chip">${g}</span>`).join('')}
                                    </div>
                                </div>
                                <p class="deck-desc">${p.description}</p>
                                <div class="deck-foot">
                                    <div class="deck-stats">
                                        ${m.stats.map(([val, lbl]) => `<div class="deck-stat"><strong>${val}</strong><span class="mono">${lbl}</span></div>`).join('')}
                                    </div>
                                    <a class="deck-cta mono" href="work/${p.caseStudy}.html">Case Study →</a>
                                </div>
                            </div>
                        </div>
                    </article>`;
                }).join('')}
            </div>
            <div class="deck-controls">
                <button type="button" class="deck-nav mono" id="deck-prev" aria-label="Previous project">← PREV</button>
                <div class="deck-dots" id="deck-dots">
                    ${data.featuredProjects.map((p, i) => `<button type="button" class="deck-dot${i === 0 ? ' is-on' : ''}" data-idx="${i}" aria-label="Show ${p.title}"></button>`).join('')}
                </div>
                <button type="button" class="deck-nav mono" id="deck-next" aria-label="Next project">NEXT →</button>
            </div>
        </div>
    `;
    const count = document.getElementById('more-count');
    if (count) count.textContent = data.additionalProjects.length + ' SYSTEMS';
}

function renderMore() {
    const el = document.getElementById('more-work');
    if (!el) return;
    el.innerHTML = data.additionalProjects.map((p, i) => `
        <li class="more-item">
            <span class="more-id mono">P-${String(data.featuredProjects.length + i + 1).padStart(2, '0')}</span>
            <span class="more-cat mono">${p.category}</span>
            <h4 class="more-title">${p.title}</h4>
            <span class="tag mono">${p.metric}</span>
            ${p.links.length ? `<div class="link-row">${p.caseStudy ?
                `<a class="text-link mono" href="work/${p.caseStudy}.html">CASE STUDY ↗</a>` : ''}${p.links.map(l =>
                `<a class="text-link mono" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.name}</a>`).join('')}</div>` : ''}
        </li>
    `).join('');
}

function renderSkills() {
    const el = document.getElementById('skills-matrix');
    if (!el) return;
    el.innerHTML = data.skills.map(s => `
        <div class="cap-row reveal">
            <h3 class="cap-group mono">${s.group}</h3>
            <div class="tag-row">
                ${s.items.map(i => `<span class="tag tag-lg mono">${i}</span>`).join('')}
            </div>
        </div>
    `).join('');
}

function renderBenchmarks() {
    const el = document.getElementById('bench-grid');
    if (!el) return;
    el.innerHTML = data.benchmarks.map(b => `
        <div class="bench-item">
            <span class="bench-num"><span data-count="${b.value}"${b.decimals ? ` data-decimals="${b.decimals}"` : ''}>0</span>${b.suffix}</span>
            <span class="bench-label mono">${b.label}</span>
        </div>
    `).join('');
}

// ===== INTERACTIONS =====
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function setupReveals(root = document) {
    const els = root.querySelectorAll('.reveal:not(.in)');
    if (reducedMotion || !('IntersectionObserver' in window)) {
        els.forEach(el => el.classList.add('in'));
        return;
    }
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting || e.boundingClientRect.top < window.innerHeight) {
                e.target.classList.add('in');
                obs.unobserve(e.target);
            }
        });
    }, { threshold: 0.01, rootMargin: '120px 0px 120px 0px' });
    els.forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight * 1.1) {
            el.classList.add('in');
        } else {
            obs.observe(el);
        }
    });
}

function setupSpecCard() {
    const rows = document.querySelectorAll('#spec-card .spec-row');
    if (reducedMotion) {
        rows.forEach(r => r.classList.add('in'));
        return;
    }
    rows.forEach((r, i) => setTimeout(() => r.classList.add('in'), 60 + i * 55));
}

function setupCounters() {
    const nums = document.querySelectorAll('[data-count]');
    if (reducedMotion || !('IntersectionObserver' in window)) {
        nums.forEach(n => { n.textContent = n.dataset.count; });
        return;
    }
    const animate = el => {
        const target = parseFloat(el.dataset.count);
        const decimals = parseInt(el.dataset.decimals || '0', 10);
        const dur = 900;
        const t0 = performance.now();
        const tick = now => {
            const p = Math.min((now - t0) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = (target * eased).toFixed(decimals);
            if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    };
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) { animate(e.target); obs.unobserve(e.target); }
        });
    }, { threshold: 0.5 });
    nums.forEach(n => obs.observe(n));
}

function setupNav() {
    const topbar = document.getElementById('topbar');
    const menuBtn = document.getElementById('menu-btn');
    const nav = document.getElementById('topbar-nav');

    let lastY = window.scrollY;
    window.addEventListener('scroll', () => {
        const y = window.scrollY;
        topbar.classList.toggle('scrolled', y > 24);
        const menuOpen = nav.classList.contains('open');
        if (!menuOpen && y > 120 && y > lastY + 4) {
            topbar.classList.add('is-hidden');
        } else if (y < lastY - 4 || y <= 80) {
            topbar.classList.remove('is-hidden');
        }
        lastY = y;
    }, { passive: true });

    menuBtn.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        menuBtn.classList.toggle('open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('open');
            menuBtn.classList.remove('open');
            menuBtn.setAttribute('aria-expanded', 'false');
        });
    });

    // Active section highlighting
    const sections = document.querySelectorAll('section[id]');
    const links = document.querySelectorAll('.nav-link');
    const spy = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                links.forEach(l => l.classList.toggle('active',
                    l.getAttribute('href') === `#${e.target.id}`));
            }
        });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(s => spy.observe(s));
}

function setupForm() {
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');
    if (!form) return;

    // EmailJS — replace with your own service/template/public key from emailjs.com
    const EMAILJS_PUBLIC_KEY = '3FTJumtq2gKLYBWT7';
    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    const validators = {
        name: v => v.length >= 2 ? '' : 'Please enter your name.',
        email: v => EMAIL_RE.test(v) ? '' : 'Please enter a valid email address.',
        message: v => v.length >= 10 ? '' : 'Please write a message (at least 10 characters).'
    };

    const setFieldError = (field, msg) => {
        const input = form.elements[field];
        const errEl = document.getElementById(`${field}-error`);
        input.classList.toggle('invalid', !!msg);
        input.setAttribute('aria-invalid', msg ? 'true' : 'false');
        if (errEl) errEl.textContent = msg;
    };

    const validateField = field => {
        const msg = validators[field](form.elements[field].value.trim());
        setFieldError(field, msg);
        return !msg;
    };

    // Validate on blur, clear the error as soon as the fix is typed
    Object.keys(validators).forEach(field => {
        const input = form.elements[field];
        input.addEventListener('blur', () => {
            if (input.value.trim()) validateField(field);
        });
        input.addEventListener('input', () => {
            if (input.classList.contains('invalid')) validateField(field);
        });
    });

    form.addEventListener('submit', async e => {
        e.preventDefault();
        status.textContent = '';
        status.className = 'form-status mono';

        // Honeypot: real visitors never see or fill this field
        if (form.elements.company && form.elements.company.value) return;

        const fields = Object.keys(validators);
        const invalid = fields.filter(f => !validateField(f));
        if (invalid.length) {
            form.elements[invalid[0]].focus();
            status.textContent = '✗ PLEASE FIX THE HIGHLIGHTED FIELDS ABOVE.';
            status.className = 'form-status mono err';
            return;
        }

        if (typeof emailjs === 'undefined') {
            status.textContent = '✗ EMAIL SERVICE UNAVAILABLE — email me directly at raosarang2006@gmail.com';
            status.className = 'form-status mono err';
            return;
        }

        const btn = form.querySelector('button[type="submit"]');
        const original = btn.textContent;
        btn.textContent = 'Sending…';
        btn.disabled = true;

        try {
            const payload = {
                from_name: form.elements.name.value.trim(),
                from_email: form.elements.email.value.trim(),
                message: form.elements.message.value.trim()
            };
            const res = await emailjs.send('service_erua80f', 'template_9eusq77', payload,
                { publicKey: EMAILJS_PUBLIC_KEY });
            if (res.status === 200) {
                status.textContent = '✓ MESSAGE SENT — I\'ll get back to you soon.';
                status.className = 'form-status mono ok';
                form.reset();
                fields.forEach(f => setFieldError(f, ''));
            } else {
                throw new Error('send failed');
            }
        } catch (err) {
            console.error('Contact form error:', err);
            status.textContent = '✗ SEND FAILED — email me directly at raosarang2006@gmail.com';
            status.className = 'form-status mono err';
        } finally {
            btn.textContent = original;
            btn.disabled = false;
        }
    });
}

// ===== AWARD LAYER =====
const finePointer = window.matchMedia('(pointer: fine)').matches;
if (!finePointer) document.documentElement.classList.add('no-pointer');

// Boot sequence — once per session, skipped for reduced motion
function runBoot(onDone) {
    const boot = document.getElementById('boot');
    const skip = reducedMotion || sessionStorage.getItem('sr-booted');
    if (!boot || skip) {
        if (boot) boot.remove();
        document.body.classList.add('booted');
        onDone();
        return;
    }
    document.body.classList.add('booting');
    const linesEl = document.getElementById('boot-lines');
    const pctEl = document.getElementById('boot-pct');
    const fillEl = document.getElementById('boot-fill');
    const lines = [
        'SARANG.RAO — SYSTEM INIT',
        'LOADING WEIGHTS ............. <span class="ok">OK</span>',
        'CALIBRATING TYPE ............ <span class="ok">OK</span>',
        'MOUNTING PROJECTS ........... <span class="ok">OK</span>',
        'MOUNTING DESKTOP ............ <span class="ok">OK</span>',
        'HUMAN VERIFIED .............. <span class="ok">OK</span>'
    ];
    lines.forEach((l, i) => setTimeout(() => {
        const div = document.createElement('div');
        div.innerHTML = l;
        linesEl.appendChild(div);
    }, 120 + i * 170));

    const dur = 1250;
    const t0 = performance.now();
    const tick = now => {
        const p = Math.min((now - t0) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 2);
        pctEl.textContent = Math.round(eased * 100) + '%';
        fillEl.style.width = (eased * 100) + '%';
        if (p < 1) { requestAnimationFrame(tick); return; }
        sessionStorage.setItem('sr-booted', '1');
        boot.classList.add('done');
        document.body.classList.remove('booting');
        document.body.classList.add('booted');
        setTimeout(() => boot.remove(), 750);
        onDone();
    };
    requestAnimationFrame(tick);
}

// Split hero name into letters for staggered entrance + kinetic type
function splitHeroName() {
    const h1 = document.getElementById('hero-name');
    if (!h1) return;
    let idx = 0;
    h1.innerHTML = ['Sarang', 'Rao'].map(word =>
        `<span class="hn-line" aria-hidden="true">${[...word].map(c =>
            `<span class="ch" style="--d:${(idx++ * 0.035).toFixed(3)}s">${c}</span>`).join('')}</span>`
    ).join('');
}

// Variable-font letters respond to cursor proximity (Archivo wght/wdth axes)
function setupKineticName() {
    if (reducedMotion || !finePointer) return;
    const hero = document.querySelector('.hero');
    const chars = [...document.querySelectorAll('#hero-name .ch')];
    if (!hero || !chars.length) return;
    let raf = null, mx = 0, my = 0;
    const RADIUS = 220;
    const update = () => {
        raf = null;
        chars.forEach(ch => {
            const r = ch.getBoundingClientRect();
            const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2));
            const t = Math.max(0, 1 - d / RADIUS);
            ch.style.fontVariationSettings = t > 0.01
                ? `'wght' ${(850 - 330 * t).toFixed(0)}, 'wdth' ${(125 - 45 * t).toFixed(1)}`
                : '';
        });
    };
    hero.addEventListener('pointermove', e => {
        mx = e.clientX; my = e.clientY;
        if (!raf) raf = requestAnimationFrame(update);
    });
    hero.addEventListener('pointerleave', () => {
        chars.forEach(ch => { ch.style.fontVariationSettings = ''; });
    });
}

// "EMAIL ME" pill trails the pointer over the big contact CTA
function setupCtaTip() {
    if (!finePointer) return;
    const cta = document.querySelector('.contact-big');
    const tip = document.getElementById('cta-tip');
    if (!cta || !tip) return;
    cta.addEventListener('pointermove', e => {
        tip.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    }, { passive: true });
    cta.addEventListener('pointerenter', () => tip.classList.add('on'));
    cta.addEventListener('pointerleave', () => tip.classList.remove('on'));
}

// Decode/scramble effect on labels as they enter the viewport
function setupScramble() {
    const els = document.querySelectorAll('[data-scramble]');
    if (!els.length || reducedMotion || !('IntersectionObserver' in window)) return;
    const CHARS = '█▓▒░<>/[]{}=+*#01';
    const scramble = el => {
        const text = el.textContent;
        const dur = 650;
        const t0 = performance.now();
        const tick = now => {
            const p = Math.min((now - t0) / dur, 1);
            const settled = Math.floor(p * text.length);
            el.textContent = [...text].map((c, i) =>
                i < settled || c === ' ' ? c : CHARS[Math.random() * CHARS.length | 0]).join('');
            if (p < 1) requestAnimationFrame(tick);
            else el.textContent = text;
        };
        requestAnimationFrame(tick);
    };
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) { scramble(e.target); obs.unobserve(e.target); }
        });
    }, { threshold: 0.6 });
    els.forEach(el => obs.observe(el));
}

// Reading progress bar (native scrolling everywhere else)
function setupScrolling() {
    const progress = document.getElementById('progress');
    if (!progress) return;
    let raf = null;
    const updateProgress = () => {
        raf = null;
        const max = document.documentElement.scrollHeight - innerHeight;
        progress.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
    };
    window.addEventListener('scroll', () => {
        if (!raf) raf = requestAnimationFrame(updateProgress);
    }, { passive: true });
    updateProgress();
}

// Duplicate marquee content for a seamless -50% loop
function setupMarquee() {
    const track = document.getElementById('marquee-track');
    if (track) track.innerHTML += track.innerHTML;
}

// Magnetic pull on buttons
function setupMagnetic() {
    if (reducedMotion || !finePointer) return;
    document.querySelectorAll('.btn, .theme-btn').forEach(el => {
        el.addEventListener('pointermove', e => {
            const r = el.getBoundingClientRect();
            const dx = e.clientX - (r.left + r.width / 2);
            const dy = e.clientY - (r.top + r.height / 2);
            el.style.transform = `translate(${dx * 0.16}px, ${dy * 0.3}px)`;
        });
        el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
}

// Animate the portrait around the collar with independent gaze tracking.
// Pointer-following spotlight glow across the page
function setupSpotlight() {
    const sp = document.getElementById('spotlight');
    if (!sp || !finePointer || reducedMotion) return;
    let idle = null;
    document.addEventListener('pointermove', e => {
        sp.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        sp.style.opacity = '1';
        clearTimeout(idle);
        idle = setTimeout(() => { sp.style.opacity = '0'; }, 1600);
    }, { passive: true });
}

// Right-edge section tracker: §number + scroll progress rail
function setupSectionTracker() {
    const label = document.getElementById('sec-tracker-label');
    const fill = document.getElementById('sec-tracker-fill');
    const sections = document.querySelectorAll('main section[id]');
    if (!label || !fill || !sections.length) return;
    let cur = 0, raf = null;
    const update = () => {
        raf = null;
        const st = window.scrollY;
        document.documentElement.classList.toggle('past-hero', st > window.innerHeight * 0.55);
        let next = 0;
        sections.forEach((s, i) => { if (s.offsetTop - 160 <= st) next = i; });
        if (next !== cur) { cur = next; label.textContent = '§' + String(next + 1).padStart(2, '0'); }
        const max = document.documentElement.scrollHeight - window.innerHeight;
        fill.style.height = (max > 0 ? (st / max) * 100 : 0) + '%';
    };
    window.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
    update();
}

// 3D Fanned Card Deck Carousel (like the reference video: glide, scale, z-index fan + auto-orbit)
function setupCardStack() {
    const stage = document.getElementById('deck-stage');
    if (!stage) return;
    const cards = Array.from(stage.querySelectorAll('.deck-card'));
    const dots = Array.from(stage.querySelectorAll('.deck-dot'));
    const n = cards.length;
    if (!n) return;

    let active = 0;
    let timer = 0;

    function layout() {
        cards.forEach((card, i) => {
            let offset = i - active;
            if (offset > n / 2) offset -= n;
            if (offset < -n / 2) offset += n;

            card.classList.remove('pos-center', 'pos-left', 'pos-right', 'pos-back', 'is-active');
            if (offset === 0) {
                card.classList.add('pos-center', 'is-active');
            } else if (offset === -1) {
                card.classList.add('pos-left');
            } else if (offset === 1) {
                card.classList.add('pos-right');
            } else {
                card.classList.add('pos-back');
            }
        });
        dots.forEach((d, i) => d.classList.toggle('is-on', i === active));
    }

    function go(nextIdx) {
        active = ((nextIdx % n) + n) % n;
        layout();
    }

    function startAuto() {
        if (reducedMotion || timer) return;
        timer = window.setInterval(() => go(active + 1), 3600);
    }
    function stopAuto() {
        if (timer) {
            clearInterval(timer);
            timer = 0;
        }
    }

    cards.forEach((card, i) => {
        card.addEventListener('click', e => {
            if (i !== active) {
                e.preventDefault();
                go(i);
            }
        });
    });
    dots.forEach((dot, i) => dot.addEventListener('click', () => go(i)));
    stage.querySelector('#deck-prev')?.addEventListener('click', () => go(active - 1));
    stage.querySelector('#deck-next')?.addEventListener('click', () => go(active + 1));

    stage.addEventListener('pointerenter', stopAuto);
    stage.addEventListener('pointerleave', startAuto);

    // Scroll / wheel over the card deck advances or rewinds cards smoothly
    let wheelLock = 0;
    stage.addEventListener('wheel', e => {
        const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        if (Math.abs(delta) < 18) return;
        e.preventDefault();
        const now = performance.now();
        if (now - wheelLock < 420) return;
        wheelLock = now;
        go(delta > 0 ? active + 1 : active - 1);
    }, { passive: false });

    // Touch swipe support on mobile
    let touchX = 0;
    stage.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', e => {
        const dx = e.changedTouches[0].clientX - touchX;
        if (Math.abs(dx) > 40) go(dx < 0 ? active + 1 : active - 1);
    }, { passive: true });

    layout();
    startAuto();
}

// Spring-physics 3D tilt on the active center deck card
function setupCardGlow() {
    if (!finePointer || reducedMotion) return;
    document.querySelectorAll('.deck-card').forEach(card => {
        card.addEventListener('pointermove', e => {
            if (!card.classList.contains('is-active')) return;
            const r = card.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width;
            const py = (e.clientY - r.top) / r.height;
            const ty = ((px - 0.5) * 9).toFixed(2);
            const tx = ((0.5 - py) * 7).toFixed(2);
            card.style.setProperty('--tilt-x', `${tx}deg`);
            card.style.setProperty('--tilt-y', `${ty}deg`);
        }, { passive: true });
        card.addEventListener('pointerleave', () => {
            card.style.removeProperty('--tilt-x');
            card.style.removeProperty('--tilt-y');
        });
    });
}

function setupHeroTyping() {}

// Line-reveal mask on section/case headings on scroll
function setupMaskReveal() {
    const titles = document.querySelectorAll('.sec-title, .case-title');
    if (!titles.length) return;
    titles.forEach(h => {
        h.classList.add('mask');
        h.innerHTML = `<span>${h.innerHTML}</span>`;
    });
    if (reducedMotion || !('IntersectionObserver' in window)) {
        titles.forEach(h => h.classList.add('is-in'));
        return;
    }
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add('is-in'); obs.unobserve(e.target); }
        });
    }, { threshold: 0.2 });
    titles.forEach(h => obs.observe(h));
}

// Shared AI engine — used by BOTH the classic terminal and the OS terminal
// (single source of truth; serverless proxy first, browser-key fallback).
window.SR_AI = (function () {
    const GEM_MODEL = 'gemini-3.6-flash';
    const gemKey = () => { try { return localStorage.getItem('sr-gemini-key') || ''; } catch (e) { return ''; } };
    const call = async (url, body, toMs) => {
        const ctl = new AbortController();
        const to = setTimeout(() => ctl.abort(), toMs || 30000);
        try {
            const r = await fetch(url, { method: 'POST', signal: ctl.signal, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
            clearTimeout(to);
            return r;
        } catch (e) {
            clearTimeout(to);
            throw e;
        }
    };
    const ask = async (q, sys) => {
        const prompt = String(q || '').slice(0, 800).trim();
        if (!prompt) return { text: '' };
        const s = String(sys || 'You are the SARANG-OS concierge, built into Sarang Rao\'s portfolio desktop (sarangrao.vercel.app). You ONLY talk about Sarang Rao — his career, projects, skills, experience, education, awards, contact, or this site/OS itself — using only facts you were given; never invent. If the question is about ANYTHING else (general knowledge, news, coding help, maths, trivia, opinions, creative writing, etc.) reply in ONE short line: "Out of scope — I only know Sarang\'s work. Try: ask "what have you built"". Never answer the general question. Max 5 concise lines. Plain text only: no markdown symbols, no emoji.');
        let usedProxy = false;
        try {
            const r = await call('/api/gemini', { model: GEM_MODEL, system: s, prompt }, 25000);
            let j = null;
            try { j = await r.json(); } catch (e) { /* non-json */ }
            if (j && j.ok) return { text: String(j.text) };
            if (r.status === 404) { usedProxy = false; }
            else if (j && j.error === 'server-key-missing') { usedProxy = false; }
            else throw Object.assign(new Error((j && (j.detail || j.error)) || ('proxy http ' + r.status)), { proxy: true });
        } catch (e) {
            if (e && e.name === 'AbortError') throw Object.assign(new Error('request timed out (25s)'), { timeout: true });
            if (e && e.message && !('proxy' in e)) usedProxy = false;
            else if (e && 'proxy' in e) throw e;
        }
        const k = gemKey();
        if (!k) throw (usedProxy
            ? new Error('AI offline — server key not set. add GEMINI_API_KEY on Vercel, or run: key <KEY>')
            : new Error('no API key — run: key <your_GEMINI_API_KEY>'));
        try {
            const r = await call('https://generativelanguage.googleapis.com/v1beta/models/' + GEM_MODEL + ':generateContent?key=' + encodeURIComponent(k), {
                system_instruction: { parts: [{ text: s }] },
                contents: [{ role: 'user', parts: [{ text: prompt }] }]
            }, 25000);
            const j = await r.json();
            if (!r.ok) throw new Error((j && j.error && j.error.message) || ('http ' + r.status));
            const txt = j && j.candidates && j.candidates[0] && j.candidates[0].content
                ? j.candidates[0].content.parts.map(p => p.text || '').join('')
                : '(no response from model)';
            return { text: txt };
        } catch (e) {
            if (e && e.name === 'AbortError') throw Object.assign(new Error('request timed out (25s)'), { timeout: true });
            throw e;
        }
    };
    return { ask, gemKey, model: GEM_MODEL };
})();

// Interactive terminal — realistic shell behaviour, mobile-friendly
function setupTerminal() {
    const bar = document.getElementById('term-toggle');
    const body = document.getElementById('term-body');
    const screen = document.getElementById('term-screen');
    const input = document.getElementById('term-input');
    const cmdEl = document.getElementById('term-cmd');
    if (!bar || !body || !screen || !input || !cmdEl) return;

    const history = [];
    let hIdx = 0;
    const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
    const link = (label, url) => `<a class="text-link mono term-hl" href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
    const push = (className, html) => {
        const d = document.createElement('div');
        d.className = className;
        d.innerHTML = html;
        screen.appendChild(d);
        screen.scrollTop = screen.scrollHeight;
        return d;
    };
    const out = html => push('term-out', html);
    const line = html => push('term-line', html);
    const wait = ms => new Promise(r => setTimeout(r, ms));

    const boot = async () => {
        if (screen.dataset.booted) return;
        screen.dataset.booted = '1';
        screen.innerHTML = '';
        const steps = [
            ['term-muted', '&gt; sarang.rao v2.7 — booting profile...'],
            ['term-muted', '&gt; loading modules: agentic-doc ✓ cv-inventory ✓ conversational-ai ✓'],
            ['term-muted', '&gt; verifying human: 9.07 CGPA · IITM BS · PASC SIG lead ✓'],
            ['term-ok', '&gt; all systems operational. <span class="term-hl">help</span> to list commands.']
        ];
        for (const [cls, html] of steps) { out(`<span class="${cls}">${html}</span>`); await wait(150); }
    };

    const CMD = {
        help: (a) => {
            const t = (a || '').trim().toLowerCase();
            const DETAIL = {
                open: 'usage: <span class="term-hl">open</span> &lt;app&gt; — apps: about · projects · experience · cases · skills · resume · contact · settings · explorer · terminal',
                ask: 'usage: <span class="term-hl">ask</span> "your question" — answers via Gemini (server key, or local key with <span class="term-hl">key &lt;API_KEY&gt;</span>)',
                matrix: 'usage: <span class="term-hl">matrix</span> [on|off] — wallpaper rain (enter OS to see it live)',
                accent: 'usage: <span class="term-hl">accent</span> [blue|green|coral|purple|lime|list]',
                wall: 'usage: <span class="term-hl">wall</span> [grid|pulse|code|next]',
                crt: 'usage: <span class="term-hl">crt</span> [on|off] — CRT scanlines',
                dim: 'usage: <span class="term-hl">dim</span> [on|off] — dim the room',
                sound: 'usage: <span class="term-hl">sound</span> [on|off] — UI sounds',
                clock: 'usage: <span class="term-hl">clock</span> [on|off] — desktop clock widget',
                themes: 'usage: <span class="term-hl">themes</span> — cycles LIGHT → DARK → AMOLED → LIGHT',
                key: 'usage: <span class="term-hl">key</span> &lt;GEMINI_API_KEY&gt; · key clear',
                echo: 'usage: <span class="term-hl">echo</span> &lt;text…&gt; — prints what you type',
                cat: 'usage: <span class="term-hl">cat</span> resume.txt',
                sudo: 'usage: <span class="term-hl">sudo</span> — proceed with caution',
                vim: 'inside the OS terminal: <span class="term-hl">vim</span> [file] · i = insert · Esc = normal · :w / :q / :wq',
                htop: 'open the OS terminal → <span class="term-hl">htop</span>',
                reboot: 'reloads the page (classic ⇄ OS cycle)'
            };
            if (t && DETAIL[t]) return out(DETAIL[t]);
            out(
                '<span class="term-hl">usage:</span> <span class="term-muted">&lt;command&gt; [args]</span>&nbsp;&nbsp;<span class="term-dim">· try ↑ for history</span><br>' +
                '&nbsp;&nbsp;about / projects / experience / skills / achievements / contact / resume<br>' +
                '&nbsp;&nbsp;ls / pwd / whoami / date / uname / uptime / neofetch / ping / cat resume.txt / echo<br>' +
                '&nbsp;&nbsp;open &lt;app&gt; · sudo · rm · coffee · konami · banner<br>' +
                '&nbsp;&nbsp;AI: ask "…" · keys · key &lt;API_KEY&gt;<br>' +
                '&nbsp;&nbsp;system: themes · accent · wall · matrix · crt · dim · sound · clock · session<br>' +
                '&nbsp;&nbsp;history · help &lt;cmd&gt; · clear · reboot<br>' +
                '&nbsp;&nbsp;guide: <span class="term-hl">guide</span> (manual) · <span class="term-hl">motive</span> (why an OS)<br>' +
                '&nbsp;&nbsp;toys: vim · htop · ping · fastfetch · screenfetch · tree');
        },
        guide: () => out('SARANG OS — QUICK MANUAL<br>Open the full guide inside the OS: pill (bottom-right) → start → GUIDE, or press F1 there.<br>Short door: About=who · Projects=what shipped · Experience=where worked · Cases=fixes · Resume=take · Contact=reach.<br>Try <span class="term-hl">ask "what have you built?"</span> — Gemini answers about Sarang only.'),
        motive: () => out('<span class="term-hl">MOTIVE</span> — a portfolio that wears an OS<br>So the CV is operated, not just read: real window manager, live shell, localStorage persistence, raw HTML/CSS/JS. No frameworks — this OS is the proof AND the demo.'),
        about: () => out(
            'sarang.rao — AI/ML engineer building production systems.<br>' +
            'multi-agent orchestration · RAG · voice AI · computer vision · full-stack backend.<br>' +
            'currently: <span class="term-ok">AI Team Lead @ TenancyPassport</span> · 5 interns · JAN 2026 — PRESENT'),
        experience: () => out(
            '<span class="term-hl">RUN-01</span> <span class="term-ok">● RUNNING</span> — AI Team Lead · TenancyPassport<br>' +
            '&nbsp;&nbsp;· leads 5 AI interns · FastAPI + Google ADK document intelligence<br>' +
            '&nbsp;&nbsp;· consolidated 2 fragmented repos → 1 maintained production repo<br>' +
            '&nbsp;&nbsp;· ships production CV room-inventory pipeline + conversational AI'),
        projects: () => {
            const row = (project, index) => {
                const id = String(index + 1).padStart(2, '0');
                const caseStudy = project.caseStudy ? [link('CASE STUDY', `work/${project.caseStudy}.html`)] : [];
                const links = caseStudy.concat(project.links.map(item => link(item.name, item.url)));
                return `<span class="term-hl">P-${id}</span> ${esc(project.title)} · ${esc(project.category)} ${links.join(' ')}`;
            };
            const featured = data.featuredProjects.map(row);
            const more = data.additionalProjects.map((project, index) => row(project, featured.length + index));
            out(['FEATURED', ...featured, 'MORE WORK', ...more].join('<br>'));
        },
        skills: () => out(
            '<span class="term-hl">LANGUAGES</span> Python · C++ · SQL · JS/TS<br>' +
            '<span class="term-hl">AI/ML</span> LangGraph · Gemini API · RAG · LLM orchestration · OpenCV · YOLO · OCR<br>' +
            '<span class="term-hl">BACKEND</span> FastAPI · Flask · PostgreSQL · MongoDB · Redis · Celery<br>' +
            '<span class="term-hl">TOOLS</span> Git · Linux · Docker · Google ADK · Playwright'),
        achievements: () => out(
            '<span class="term-ok">✓</span> Innowave 2025 Champion — PICT ACM<br>' +
            '<span class="term-ok">✓</span> FY Healthcare Ideathon — track winner<br>' +
            '<span class="term-ok">✓</span> Reliance Foundation Scholar — top 1% nationally<br>' +
            '<span class="term-ok">✓</span> PASC core member — SIGs: C++ · Python · Git · ML'),
        contact: () => out(
            'email&nbsp;&nbsp; ' + link('raosarang2006@gmail.com', 'mailto:raosarang2006@gmail.com') + '<br>' +
            'github&nbsp; ' + link('github.com/SarangRao20', 'https://github.com/SarangRao20') + '<br>' +
            'linkedin ' + link('in/sarang-rao-262bbb324', 'https://linkedin.com/in/sarang-rao-262bbb324') + '<br>' +
            'leetcode ' + link('u/SarangRao', 'https://leetcode.com/u/SarangRao')),
        resume: () => out('downloading → ' + link('sarang-rao-resume.pdf', 'assets/sarang-rao-resume.pdf')),
        ls: () => out('<span class="term-ok">agentic-doc/</span>&nbsp; cv-inventory/&nbsp; conversational-ai/&nbsp; elysia/&nbsp; nbfc/&nbsp; battery/&nbsp; playground/'),
        pwd: () => out('/home/sarang/systems/production'),
        whoami: () => out('sarang.rao — AI/ML engineer, generally capable'),
        date: () => out(new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', hour12: false }) + ' IST'),
        uname: () => out('Linux hp-arch 6.12-GNU x86_64 · Sarang Rao, AI Team Lead'),
        neofetch: () => out(
            '<span class="term-ok">oop25@portfolio</span><br>' +
            '&nbsp;&nbsp;OS: Arch Linux · HP Omen 15<br>' +
            '&nbsp;&nbsp;Shell: zsh · resolution 2560×1440<br>' +
            '&nbsp;&nbsp;Languages: Python · C++ · TypeScript<br>' +
            '&nbsp;&nbsp;CPU: overthinking @ 4.2 GHz · Memory: RAG + patterns'),
        ping: () => out(
            'PING sarang.rao (pune.in): 56 data bytes<br>' +
            '64 bytes: icmp_seq=1 ttl=64 9ms &nbsp; 9ms &nbsp; 9ms<br>' +
            '64 bytes: icmp_seq=2 ttl=64 8ms &nbsp; 9ms &nbsp; 8ms<br>' +
            '--- sarang.rao ping statistics ---<br>' +
            '4 packets transmitted, 0% packet loss <span class="term-ok">· quality assured</span>'),
        cat: () => out(
            'experience.txt<br>' +
            '<span class="term-ok">AI Team Lead @ TenancyPassport — 2026</span><br>' +
            '&nbsp;&nbsp;· 5 interns led · repos consolidated · production CV + conversational AI'),
        fastfetch: () => out(
            '<span class="term-dim">fastfetch · classic flavor</span><br>' +
            '<span class="term-ok">oop25@portfolio</span><br>' +
            '&nbsp;&nbsp;OS: SARANG.OS v2.9.7 · raw HTML/CSS/JS<br>' +
            '&nbsp;&nbsp;Kernel: overthinking @ 4.2 GHz · Memory: RAG + patterns<br>' +
            '&nbsp;&nbsp;GPU: resolve | Display: 2560×1440 · uptime: 9 colleges'),
        screenfetch: () => out(
            '<span class="term-dim">screenfetch · believable ascii</span><br>' +
            '<span class="term-ok">ascii:  ____  ___  </span><br>' +
            '<span class="term-ok">      ( (_) \/ \ \\ | sarang@desktop</span><br>' +
            '&nbsp;&nbsp;&nbsp;OS: sarang.os · the OS is the portfolio'),
        cd: () => out('cd: wander the filesystem inside the OS — pill (bottom-right) → terminal → <span class="term-hl">cd nbfc</span> · <span class="term-hl">ls</span> · <span class="term-hl">cat README.md</span>'),
        tree: () => out('tree: <span class="term-ok">~/systems</span><br>&nbsp;&nbsp;│<br>&nbsp;&nbsp;├─ agentic-doc/ · cv-inventory/ · elysia/ · nbfc/ · nivana/ · battery/<br>&nbsp;&nbsp;└─ six agents, all humming (full tree in the OS terminal: <span class="term-hl">tree</span>)'),
        vim: () => out('vim: the real mini-editor lives inside the OS — pill → TERMINAL → <span class="term-hl">vim</span> (i = insert · Esc · :wq).'),
        nvim: () => out('nvim: same soul, cleaner teeth — fire it inside the OS terminal: <span class="term-hl">vim</span>.'),
        vi: () => out('vi: the OG. inside the OS: <span class="term-hl">vi README.md</span> — it really edits.'),
        htop: () => out('htop: open the OS terminal and type <span class="term-hl">htop</span> — six ticks of live-ish feel, then a report.'),
        sudo: () => out('<span class="term-muted">[sudo] password for sarang: ********</span><br><span class="term-ok">permission granted.</span> with great power comes great responsibility.'),
        coffee: () => out('<span class="term-ok">brewing</span> <span class="term-dim">[|||||||||-----]</span> almost there...'),
        echo: (a) => out(esc(a || '')),
        open: (a) => {
            const t = (a || '').trim().toLowerCase();
            if (!t) return out('usage: <span class="term-hl">open</span> &lt;app&gt; — try: about · projects · experience · cases · resume · contact · terminal · skills');
            const map = { about: 'top', projects: 'projects', skills: 'projects', experience: 'experience', cases: 'projects', contact: 'contact', terminal: 'terminal', help: 'terminal' };
            if (t === 'guide') { CMD.guide(); return; }
            if (t === 'resume') {
                const a2 = document.createElement('a');
                a2.href = 'assets/sarang-rao-resume.pdf'; a2.download = 'Sarang-Rao-Resume.pdf';
                document.body.appendChild(a2); a2.click(); a2.remove();
                return out('→ downloading <span class="term-hl">sarang-rao-resume.pdf</span>');
            }
            if (map[t]) {
                const el = document.getElementById(map[t]);
                if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); el.focus && el.focus({ preventScroll: true }); return out('<span class="term-ok">✓</span> jumping to ' + esc(map[t])); }
            }
            out('<span class="term-err">open: no section</span> for <span class="term-hl">' + esc(t) + '</span> here — that app lives in the OS (bottom-right: LAUNCH OS). <span class="term-hl">help</span> for apps');
        },
        ask: async (a) => {
            const q = (a || '').replace(/^["“”']|["“”']$/g, '').trim();
            if (!q) return out('usage: <span class="term-hl">ask</span> &lt;"your question"&gt;');
            out('<span class="term-ok">ask ›</span> ' + esc(q));
            try {
                const { text } = await SR_AI.ask(q);
                out('<span class="term-ok">ai ›</span> ' + esc(text).replace(/\n/g, '<br>'));
            } catch (e) {
                out('<span class="term-err">✗ ' + esc(e.message || 'request failed') + '</span>');
            }
        },
        gemini: (a) => CMD.ask(a),
        ai: (a) => CMD.ask(a),
        keys: () => {
            const k = SR_AI.gemKey();
            out(k
                ? '✓ Gemini AI: <span class="term-ok">SET</span> (' + esc(k.slice(0, 4)) + '…' + esc(k.slice(-4)) + ') — browser-local fallback. Server uses GEMINI_API_KEY.'
                : 'no browser key saved — <span class="term-hl">ask</span> works via the server key when deployed; optional: <span class="term-hl">key</span> &lt;GEMINI_API_KEY&gt;');
        },
        key: (a) => {
            const v = (a || '').trim();
            if (!v) return out('usage: <span class="term-hl">key</span> &lt;GEMINI_API_KEY&gt; &nbsp;|&nbsp; key clear');
            if (v === 'clear') { try { localStorage.removeItem('sr-gemini-key'); } catch (e) { /* ignore */ } return out('✓ API key cleared.'); }
            if (!/^(AIza|AQ\.)[0-9A-Za-z._-]{10,}$/.test(v)) return out('✗ that does not look like a Gemini API key (starts with AIza… or AQ.…).');
            try { localStorage.setItem('sr-gemini-key', v); } catch (e) { return out('✗ could not save (private mode?) — run key again.'); }
            out('✓ key saved — browser local only.<br><span class="term-muted">try: ask "why use multi-agent orchestration?"</span>');
        },
        themes: () => {
            const order = ['light', 'dark', 'amoled'];
            const cur = document.documentElement.getAttribute('data-theme') || 'light';
            const next = order[(order.indexOf(cur) + 1) % order.length];
            document.documentElement.setAttribute('data-theme', next);
            try { localStorage.setItem('sr-theme', next); } catch (e) { /* ignore */ }
            if (window.OSFX) window.OSFX();
            const btn = document.getElementById('theme-btn');
            if (btn) btn.textContent = next === 'dark' ? 'LIGHT' : 'DARK';
            out('theme → <span class="term-ok">' + next.toUpperCase() + '</span>');
        },
        accent: (a) => {
            const names = { blue: '#1F31D6', green: '#0D9A58', coral: '#E05233', purple: '#7C3AED', lime: '#2F9E3F' };
            const v = (a || '').trim().toLowerCase();
            if (v === 'list' || !v) return out('accents: ' + Object.keys(names).map(k => '<span class="term-hl">' + k + '</span>').join(' · ') + ' — <span class="term-hl">accent &lt;color&gt;</span>');
            if (!names[v]) return out('<span class="term-err">accent: unknown</span> — try: ' + Object.keys(names).join(' · '));
            document.documentElement.setAttribute('data-accent', v);
            try { localStorage.setItem('sr-accent', v); } catch (e) { /* ignore */ }
            if (window.OSFX) window.OSFX();
            out('accent → <span class="term-ok">' + v.toUpperCase() + '</span> <span style="color:' + names[v] + '">■</span>');
        },
        wall: (a) => {
            const walls = ['grid', 'pulse', 'code'];
            const v = (a || '').trim().toLowerCase();
            let next;
            if (v === 'next') {
                const cur = document.documentElement.getAttribute('data-wall') || 'grid';
                next = walls[(walls.indexOf(cur) + 1) % walls.length];
            } else if (walls.indexOf(v) > -1) next = v;
            else return out('walls: <span class="term-hl">' + walls.join(' · ') + '</span> — <span class="term-hl">wall &lt;name&gt;</span> · wall next');
            document.documentElement.setAttribute('data-wall', next);
            try { localStorage.setItem('sr-wall', next); } catch (e) { /* ignore */ }
            if (window.OSFX) window.OSFX();
            out('wallpaper → <span class="term-ok">' + next.toUpperCase() + '</span> <span class="term-dim">(see it on the desktop)</span>');
        },
        matrix: (a) => {
            const v = (a || '').trim().toLowerCase();
            const cur = (() => { try { return localStorage.getItem('sr-rain') !== '0'; } catch (e) { return true; } })();
            const next = v === 'on' || (v !== 'off' && !cur);
            try { localStorage.setItem('sr-rain', next ? '1' : '0'); } catch (e) { /* ignore */ }
            document.documentElement.setAttribute('data-rain', next ? 'on' : 'off');
            if (window.OSFX) window.OSFX();
            out('matrix rain → <span class="term-ok">' + (next ? 'ON' : 'OFF') + '</span> <span class="term-dim">(desktop — enter OS to see it)</span>');
        },
        crt: (a) => setPref('crt', a, 'CRT scanlines'),
        dim: (a) => setPref('dim', a, 'DIM ROOM'),
        sound: (a) => setPref('sound', a, 'STARTUP + UI SOUND'),
        clock: (a) => setPref('clock', a, 'CLOCK WIDGET'),
        session: () => {
            const g = k => { try { return localStorage.getItem('sr-' + k); } catch (e) { return null; } };
            out(
                'theme&nbsp; <span class="term-hl">' + (document.documentElement.getAttribute('data-theme') || 'light').toUpperCase() + '</span><br>' +
                'accent&nbsp; <span class="term-hl">' + (document.documentElement.getAttribute('data-accent') || 'blue').toUpperCase() + '</span><br>' +
                'wall&nbsp;&nbsp; <span class="term-hl">' + (document.documentElement.getAttribute('data-wall') || 'grid').toUpperCase() + '</span><br>' +
                'crt&nbsp;&nbsp;&nbsp; ' + (g('crt') === '1' ? 'ON' : 'OFF') + ' · dim ' + (g('dim') === '1' ? 'ON' : 'OFF') + ' · sound ' + ((g('sound') === '0' ? 'OFF' : 'ON')) + ' · clock ' + (g('clock') === '0' ? 'OFF' : 'ON') + ' · rain ' + (g('rain') === '0' ? 'OFF' : 'ON') + '<br>' +
                'gemini: ' + (SR_AI.gemKey() ? '<span class="term-ok">browser key set</span>' : 'server key / browser fallback'));
        },
        history: () => { out(history.length ? history.map((h, i) => String(i).padStart(3, ' ') + '  ' + esc(h)).join('<br>') : 'history: empty'); },
        uptime: () => out('up 3 years-ish — 2 ideathons fought, 1 scholarship won, ∞ rewrites.'),
        version: () => out('SARANG OS / CLASSIC v2.9.7 · SARANG SYSTEMS · 2026'),
        banner: () => out(
            '<span class="term-hl">  ____  _   __ _   _                  <br>' +
            ' / ___|| | / /\_\_\ | __ _ _ __   __ _   <br>' +
            ' \___ \| |/ / _ \| |/ _` | `_ \ / _` |  <br>' +
            '  ___) |   <  (_) | | (_| | | | | (_| |  <br>' +
            ' |____/|_|\_\\\\___/|_|\__,_|_| |_|\__,_|  <br>' +
            '</span><span class="term-dim">sarang.rao — AI/ML engineer · the system betrays nothing.</span>'),
        reboot: () => { out('rebooting…'); setTimeout(() => location.reload(), 450); },
        reload: () => CMD.reboot(),
        cls: () => { screen.innerHTML = ''; },
        clear: () => { screen.innerHTML = ''; },
        '?': () => CMD.help()
    };

    const run = async (raw) => {
        const typed = (raw || '').trim();
        line('<span class="term-ok">$</span> <span class="term-hl">' + esc(typed) + '</span>');
        const clean = typed.replace(/^[$>]\s*/, '').trim().toLowerCase();
        if (clean) { history.push(typed.trim()); hIdx = history.length; }
        if (!clean) return;
        const name = clean.split(/\s+/)[0];
        const rest = clean.slice(name.length).trim();
        const handler = CMD[name];
        if (handler) {
            await wait(150);
            handler(rest);
        } else {
            out('<span class="term-err">bash: ' + esc(name) + ': command not found</span><span class="term-dim"><br>exit: 127 · try <span class="term-hl">help</span></span>');
        }
    };

    const setPref = (key, arg, label) => {
        const v = (arg || '').trim().toLowerCase();
        const cur = (() => { try { return localStorage.getItem('sr-' + key) !== '0'; } catch (e) { return true; } })();
        const next = v === 'on' || (v !== 'off' && !cur);
        try { localStorage.setItem('sr-' + key, next ? '1' : '0'); } catch (e) { /* ignore */ }
        let visible = next;
        if ((key === 'crt' || key === 'dim' || key === 'clock') && document.getElementById('os-crt')) {
            const el = document.getElementById(key === 'crt' ? 'os-crt' : key === 'dim' ? 'os-dim' : 'os-wclock');
            if (el) el.hidden = !next;
        }
        if (window.OSFX) window.OSFX();
        out(label + ' → <span class="term-ok">' + (next ? 'ON' : 'OFF') + '</span>');
        return visible;
    };;

    bar.addEventListener('click', () => {
        const open = body.hidden;
        body.hidden = !open;
        bar.setAttribute('aria-expanded', String(open));
        if (open) {
            boot();
            setTimeout(() => input.focus(), 80);
        }
    });

    input.addEventListener('input', () => { cmdEl.textContent = input.value; });
    input.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const v = input.value;
            input.value = '';
            cmdEl.textContent = '';
            if (v.trim()) run(v);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (history.length && hIdx > 0) {
                hIdx--;
                input.value = history[hIdx] || '';
                cmdEl.textContent = input.value;
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (hIdx < history.length) {
                hIdx++;
                input.value = history[hIdx] || '';
                cmdEl.textContent = input.value;
            }
        }
    });

    document.querySelectorAll('.term-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            if (body.hidden) bar.click();
            run(chip.dataset.cmd);
        });
    });
}

// Dark / light toggle, persisted
function setupTheme() {
    const btn = document.getElementById('theme-btn');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (!btn) return;
    const root = document.documentElement;
    const apply = (mode, animate) => {
        if (animate) {
            root.classList.add('theme-anim');
            setTimeout(() => root.classList.remove('theme-anim'), 400);
        }
        root.setAttribute('data-theme', mode);
        btn.textContent = mode === 'dark' ? 'LIGHT' : 'DARK';
        btn.setAttribute('aria-pressed', String(mode === 'dark'));
        if (meta) meta.setAttribute('content', mode === 'dark' ? '#101116' : '#F2F1EB');
    };
    apply(root.getAttribute('data-theme') || 'light', false);
    function syncSavedTheme() {
        try {
            const saved = localStorage.getItem('sr-theme');
            const mode = saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
            apply(mode, false);
        } catch (e) { /* private mode */ }
    }
    window.addEventListener('pageshow', event => { if (event.persisted) syncSavedTheme(); });
    window.addEventListener('storage', event => { if (event.key === 'sr-theme') syncSavedTheme(); });
    btn.addEventListener('click', () => {
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem('sr-theme', next); } catch (e) { /* private mode */ }
        apply(next, true);
    });
}

// Copy email address to clipboard
function setupCopyEmail() {
    const btn = document.getElementById('copy-email');
    if (!btn || !navigator.clipboard) return;
    let timer;
    btn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(btn.dataset.email);
            btn.textContent = 'COPIED ✓';
            btn.classList.add('copied');
            clearTimeout(timer);
            timer = setTimeout(() => {
                btn.textContent = 'COPY';
                btn.classList.remove('copied');
            }, 1800);
        } catch (e) { /* clipboard unavailable — mailto link still works */ }
    });
}

// Live Denver clock in the footer
function setupClock() {
    const el = document.getElementById('local-time');
    if (!el) return;
    const fmt = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kolkata', hour12: false,
        hour: '2-digit', minute: '2-digit', second: '2-digit'
    });
    const tick = () => { el.textContent = fmt.format(new Date()); };
    tick();
    setInterval(tick, 1000);
}

function consoleEgg() {
    console.log(
        '%c SARANG.RAO %c You opened the console — clearly we should talk.\n' +
        '%c → raosarang2006@gmail.com · github.com/SarangRao20',
        'background:#1828CE;color:#F2F1EB;font-weight:bold;padding:4px 8px;',
        'color:inherit;padding:4px 0;',
        'color:#1828CE;padding:2px 0;'
    );
}

// ===== CUSTOM TRAILING CURSOR (fine pointers only) =====
function setupCursor() {
    const fine = matchMedia('(pointer: fine)').matches;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    const dot = document.getElementById('cur-dot');
    const ring = document.getElementById('cur-ring');
    if (!dot || !ring) return;

    document.documentElement.classList.add('custom-cursor');

    let mx = innerWidth / 2, my = innerHeight / 2;
    let rx = mx, ry = my;

    const frame = () => {
        rx += (mx - rx) * 0.18;
        ry += (my - ry) * 0.18;
        dot.style.transform = `translate(${mx}px, ${my}px)`;
        ring.style.transform = `translate(${rx}px, ${ry}px)`;
        requestAnimationFrame(frame);
    };

    window.addEventListener('pointermove', e => {
        mx = e.clientX; my = e.clientY;
        rx = mx; ry = my;
    });
    document.addEventListener('mouseleave', () => {
        dot.style.opacity = '0';
        ring.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
        dot.style.opacity = '1';
        ring.style.opacity = '1';
    });

    requestAnimationFrame(frame);
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    renderExperience();
    renderFeatured();
    renderMore();
    renderSkills();
    renderBenchmarks();
    splitHeroName();

    setupTheme();
    setupNav();
    setupForm();
    setupMarquee();
    setupClock();
    setupCopyEmail();
    setupScrolling();
    setupCtaTip();
    setupMagnetic();

    setupCardStack();
    setupCardGlow();
    setupSpotlight();
    setupSectionTracker();
    setupMaskReveal();
    setupTerminal();
    setupKineticName();
    setupCursor();
    consoleEgg();

    // Choreography that should wait for the boot screen to lift
    runBoot(() => {
        setupSpecCard();
        setupReveals();
        setupCounters();
        setupScramble();
    });
});