import { useState, useEffect } from 'react';

const GITHUB_URL = 'https://github.com/Shreyank5478/Smart-Campus-Service-Management';

type TicketStatus = 'Pending' | 'In Progress' | 'Resolved';

const STATUS_STYLE: Record<TicketStatus, { bg: string; text: string }> = {
  'Pending':     { bg: '#fef9c3', text: '#854d0e' },
  'In Progress': { bg: '#dbeafe', text: '#1d4ed8' },
  'Resolved':    { bg: '#dcfce7', text: '#166534' },
};

const TICKETS = [
  { id: 'REQ-20260901-003', category: 'IT / Wi-Fi',  location: 'Block C, Lab 3B',     desc: 'Wi-Fi disconnecting every 10 minutes during lectures', status: 'Resolved'    as TicketStatus, student: 'Priya Menon',   date: '1 Sep 2026' },
  { id: 'REQ-20260902-011', category: 'Electrical',  location: 'Block A, Corridor 2', desc: 'Fluorescent lights flickering near the staircase',    status: 'In Progress' as TicketStatus, student: 'Rahul Kulkarni', date: '2 Sep 2026' },
  { id: 'REQ-20260902-019', category: 'Plumbing',    location: 'Block B, Floor 1 WC', desc: 'Water leakage from ceiling near washroom entrance',    status: 'Pending'     as TicketStatus, student: 'Anjali Shah',   date: '2 Sep 2026' },
];

const STEPS = [
  { n: '01', title: 'Submit a Request',      body: 'Students sign in with their campus email, describe the issue, attach a photo, and drop a location. Done in under a minute.' },
  { n: '02', title: 'Staff Takes Ownership', body: 'Technicians see a live feed of open tickets and pick up the ones relevant to their expertise. It lands in their personal work queue.' },
  { n: '03', title: 'Issue Resolved',        body: 'Staff update progress as they work. Once fixed, they mark it resolved — the student sees the status flip in real time.' },
];

const ROLES = [
  {
    title: 'Students',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>,
    bg: '#eff6ff', border: '#bfdbfe', accent: '#2563eb',
    features: ['Submit requests with photo and location', 'Track status from Pending to Resolved', 'View full history of your past tickets', 'Real-time updates as staff respond'],
  },
  {
    title: 'Staff & Technicians',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>,
    bg: '#f0fdf4', border: '#bbf7d0', accent: '#16a34a',
    features: ['Browse all unassigned requests in a live feed', 'Pick up tasks to build your personal queue', 'Update progress and mark issues resolved', 'View request photos and exact location'],
  },
  {
    title: 'Campus Admins',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
    bg: '#faf5ff', border: '#e9d5ff', accent: '#7c3aed',
    features: ['Master dashboard across all campus requests', 'Manually assign tasks to specific staff', 'Manage user accounts and role permissions', 'Monitor resolution rates and turnaround'],
  },
];

const CATEGORIES = [
  { label: 'Electrical', icon: '⚡', desc: 'Lights, sockets, wiring' },
  { label: 'Plumbing',   icon: '🪠', desc: 'Leaks, drains, fixtures' },
  { label: 'IT / Wi-Fi', icon: '📡', desc: 'Network, computers, AV' },
  { label: 'HVAC',       icon: '❄️', desc: 'AC, heating, ventilation' },
  { label: 'Cleaning',   icon: '🧹', desc: 'Spills, waste, hygiene' },
  { label: 'Civil',      icon: '🏗️', desc: 'Walls, floors, doors' },
];

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const [activeTicket, setActiveTicket] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setActiveTicket(i => (i + 1) % TICKETS.length), 3000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const check = () => setNarrow(window.innerWidth < 900);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const ticket = TICKETS[activeTicket];
  const s = STATUS_STYLE[ticket.status];

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", background: '#fff', color: '#111827', overflowX: 'hidden' }}>

      {/* NAV */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        background: scrolled ? 'rgba(255,255,255,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,0,0,0.07)' : '1px solid transparent',
        transition: 'all 0.35s cubic-bezier(.4,0,.2,1)',
        padding: '0 clamp(1rem,4vw,2.5rem)',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 34, height: 34, background: '#2563eb', borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round">
                <path d="M9 12h6M9 16h6M9 8h6M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/>
              </svg>
            </div>
            <span style={{ fontFamily: "'Instrument Serif', serif", fontSize: 19, color: scrolled ? '#111827' : '#fff', letterSpacing: '-0.01em', transition: 'color 0.35s', lineHeight: 1 }}>
              CampusServe
            </span>
          </div>
          <button
            onClick={onGetStarted}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '9px 20px', borderRadius: 8, background: '#2563eb', color: '#fff', fontSize: 14, fontWeight: 600, border: 'none', cursor: 'pointer', transition: 'background 0.2s, transform 0.15s', letterSpacing: '-0.01em' }}
            onMouseOver={e => { e.currentTarget.style.background = '#1d4ed8'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseOut={e => { e.currentTarget.style.background = '#2563eb'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            Sign In
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ background: 'linear-gradient(140deg, #08112a 0%, #0e2149 55%, #1a3a72 100%)', minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '80px clamp(1rem,4vw,2.5rem) 60px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.045, backgroundImage: 'radial-gradient(#93c5fd 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        <div style={{ position: 'absolute', top: '10%', right: narrow ? '-10%' : '5%', width: 560, height: 560, background: 'radial-gradient(circle, rgba(37,99,235,0.22) 0%, transparent 68%)', borderRadius: '50%', filter: 'blur(10px)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '0%', left: '-5%', width: 400, height: 400, background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)', borderRadius: '50%', filter: 'blur(20px)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', display: 'grid', gridTemplateColumns: narrow ? '1fr' : '1fr 1fr', gap: narrow ? 48 : 72, alignItems: 'center', position: 'relative', zIndex: 1 }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 14px', borderRadius: 100, background: 'rgba(96,165,250,0.1)', border: '1px solid rgba(96,165,250,0.22)', marginBottom: 32 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 10px #4ade80', flexShrink: 0, display: 'inline-block' }} />
              <span style={{ fontSize: 13, color: '#93c5fd', fontWeight: 500, letterSpacing: '0.04em' }}>Live on campus</span>
            </div>
            <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(38px, 5.5vw, 70px)', fontWeight: 400, lineHeight: 1.08, color: '#fff', marginBottom: 24, letterSpacing: '-0.025em' }}>
              Your campus,<br />
              <em style={{ color: '#60a5fa', fontStyle: 'italic' }}>always running.</em>
            </h1>
            <p style={{ fontSize: 'clamp(15px,1.5vw,18px)', color: '#8faecf', lineHeight: 1.75, marginBottom: 44, maxWidth: 480 }}>
              A unified portal for students to report broken infrastructure, staff to track and resolve it, and admins to keep everything accountable — in real time.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button
                onClick={onGetStarted}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 30px', borderRadius: 10, background: '#2563eb', color: '#fff', fontSize: 15, fontWeight: 700, border: 'none', cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 0 40px rgba(37,99,235,0.45)', letterSpacing: '-0.01em' }}
                onMouseOver={e => { e.currentTarget.style.background = '#1d4ed8'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseOut={e => { e.currentTarget.style.background = '#2563eb'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                Get Started
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
              <a
                href="#how-it-works"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 28px', borderRadius: 10, background: 'rgba(255,255,255,0.06)', color: '#94a3b8', border: '1px solid rgba(255,255,255,0.1)', fontSize: 15, fontWeight: 500, textDecoration: 'none', transition: 'all 0.2s', letterSpacing: '-0.01em' }}
                onMouseOver={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; (e.currentTarget as HTMLAnchorElement).style.color = '#cbd5e1'; }}
                onMouseOut={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; (e.currentTarget as HTMLAnchorElement).style.color = '#94a3b8'; }}
              >
                How it works
              </a>
            </div>
          </div>

          {!narrow && (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <div style={{ position: 'relative', width: '100%', maxWidth: 390 }}>
                <div style={{ position: 'absolute', inset: '15%', top: '50%', background: 'radial-gradient(ellipse, rgba(37,99,235,0.4) 0%, transparent 70%)', filter: 'blur(28px)', borderRadius: '50%', pointerEvents: 'none' }} />
                <div style={{ background: '#fff', borderRadius: 18, boxShadow: '0 40px 100px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.04)', overflow: 'hidden', position: 'relative', zIndex: 1 }}>
                  <div style={{ padding: '14px 18px 12px', borderBottom: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#fafafa' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      {['#ef4444','#f59e0b','#22c55e'].map((c,i) => <div key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: c, opacity: 0.8 }} />)}
                    </div>
                    <span style={{ fontSize: 11.5, color: '#9ca3af', fontWeight: 500, letterSpacing: '0.02em' }}>Service Request</span>
                    <div style={{ width: 60 }} />
                  </div>
                  <div style={{ padding: '22px 22px 18px' }}>
                    <div style={{ fontSize: 11, color: '#9ca3af', fontFamily: 'ui-monospace,monospace', marginBottom: 14, letterSpacing: '0.06em' }}>{ticket.id}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
                      <span style={{ padding: '3px 11px', borderRadius: 100, background: '#eff6ff', color: '#1d4ed8', fontSize: 11.5, fontWeight: 700 }}>{ticket.category}</span>
                      <span style={{ padding: '3px 11px', borderRadius: 100, background: s.bg, color: s.text, fontSize: 11.5, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 5, transition: 'background 0.5s, color 0.5s' }}>
                        <span style={{ width: 5, height: 5, borderRadius: '50%', background: s.text, display: 'inline-block', flexShrink: 0, transition: 'background 0.5s' }} />
                        {ticket.status}
                      </span>
                    </div>
                    <p style={{ fontSize: 15, color: '#111827', fontWeight: 700, lineHeight: 1.45, marginBottom: 14, transition: 'all 0.3s' }}>{ticket.desc}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#6b7280', fontSize: 13, marginBottom: 20 }}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                      {ticket.location}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 16, borderTop: '1px solid #f1f5f9' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                        <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'linear-gradient(135deg,#2563eb,#1d4ed8)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 800, flexShrink: 0 }}>{ticket.student[0]}</div>
                        <span style={{ fontSize: 13, color: '#374151', fontWeight: 600 }}>{ticket.student}</span>
                      </div>
                      <span style={{ fontSize: 12, color: '#9ca3af' }}>{ticket.date}</span>
                    </div>
                  </div>
                  <div style={{ padding: '12px 22px 16px', display: 'flex', gap: 6, justifyContent: 'center', borderTop: '1px solid #f8fafc', background: '#fafafa' }}>
                    {TICKETS.map((_, i) => (
                      <button key={i} onClick={() => setActiveTicket(i)} style={{ width: i === activeTicket ? 22 : 7, height: 7, borderRadius: 4, background: i === activeTicket ? '#2563eb' : '#e2e8f0', transition: 'all 0.35s ease', border: 'none', cursor: 'pointer', padding: 0 }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        <div style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, opacity: 0.4 }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
        </div>
      </section>

      {/* STATS */}
      <section style={{ background: '#f8fafc', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 clamp(1rem,4vw,2.5rem)', display: 'grid', gridTemplateColumns: narrow ? '1fr 1fr' : 'repeat(4, 1fr)' }}>
          {[
            { n: '3',    label: 'User Roles',      sub: 'Student · Staff · Admin' },
            { n: '6+',   label: 'Service Types',   sub: 'Electrical to IT' },
            { n: 'Live', label: 'Real-time Sync',  sub: 'Firestore streaming' },
            { n: '100%', label: 'Traceable',       sub: 'Full audit trail per ticket' },
          ].map((stat, i, arr) => (
            <div key={i} style={{ padding: '28px 20px', borderRight: (!narrow && i < arr.length - 1) ? '1px solid #e2e8f0' : 'none', borderBottom: narrow && i < 2 ? '1px solid #e2e8f0' : 'none', textAlign: 'center' }}>
              <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: 38, fontWeight: 400, color: '#2563eb', lineHeight: 1, marginBottom: 6 }}>{stat.n}</div>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: '#111827', marginBottom: 3 }}>{stat.label}</div>
              <div style={{ fontSize: 12, color: '#94a3b8' }}>{stat.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" style={{ padding: 'clamp(64px,8vw,112px) clamp(1rem,4vw,2.5rem)', background: '#fff' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 72 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#2563eb', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 14 }}>Process</div>
            <h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(26px,4vw,48px)', fontWeight: 400, color: '#111827', letterSpacing: '-0.025em', lineHeight: 1.15 }}>Reported to resolved,<br />in three steps</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: narrow ? '1fr' : 'repeat(3, 1fr)', gap: narrow ? 40 : 56, position: 'relative' }}>
            {!narrow && <div style={{ position: 'absolute', top: 31, left: '18%', right: '18%', height: 1, background: 'linear-gradient(90deg, #bfdbfe, #c4b5fd)' }} />}
            {STEPS.map((step, i) => (
              <div key={i} style={{ textAlign: 'center', position: 'relative' }}>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'linear-gradient(135deg, #eff6ff, #dbeafe)', border: '2px solid #bfdbfe', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 28px', fontFamily: "'Instrument Serif', serif", fontSize: 22, color: '#2563eb', fontWeight: 400, position: 'relative', zIndex: 1, boxShadow: '0 0 0 6px #fff' }}>
                  {step.n}
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 800, color: '#111827', marginBottom: 12, letterSpacing: '-0.01em' }}>{step.title}</h3>
                <p style={{ fontSize: 15, color: '#64748b', lineHeight: 1.75 }}>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROLES */}
      <section style={{ padding: 'clamp(64px,8vw,112px) clamp(1rem,4vw,2.5rem)', background: '#f8fafc' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#2563eb', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 14 }}>Roles</div>
            <h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(26px,4vw,48px)', fontWeight: 400, color: '#111827', letterSpacing: '-0.025em', lineHeight: 1.15 }}>Built for every person<br />in the system</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: narrow ? '1fr' : 'repeat(3, 1fr)', gap: 24 }}>
            {ROLES.map((role, i) => (
              <div key={i} style={{ background: '#fff', borderRadius: 18, border: `1px solid ${role.border}`, padding: '32px', boxShadow: '0 2px 16px rgba(0,0,0,0.04)', transition: 'transform 0.25s, box-shadow 0.25s', cursor: 'default' }}
                onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 20px 48px rgba(0,0,0,0.08)'; }}
                onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 16px rgba(0,0,0,0.04)'; }}
              >
                <div style={{ width: 52, height: 52, borderRadius: 14, background: role.bg, border: `1px solid ${role.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 22 }}>{role.icon}</div>
                <h3 style={{ fontSize: 19, fontWeight: 800, color: '#111827', marginBottom: 22, letterSpacing: '-0.02em' }}>{role.title}</h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 13 }}>
                  {role.features.map((f, j) => (
                    <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14, color: '#374151', lineHeight: 1.6 }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={role.accent} strokeWidth="2.5" style={{ flexShrink: 0, marginTop: 2 }}><path d="M20 6L9 17l-5-5"/></svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COVERAGE */}
      <section style={{ padding: 'clamp(64px,8vw,112px) clamp(1rem,4vw,2.5rem)', background: '#fff' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: narrow ? '1fr' : '1fr 1fr', gap: narrow ? 48 : 80, alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#2563eb', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 14 }}>Coverage</div>
              <h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(26px,4vw,48px)', fontWeight: 400, color: '#111827', letterSpacing: '-0.025em', lineHeight: 1.15, marginBottom: 20 }}>Every kind of<br />campus problem</h2>
              <p style={{ fontSize: 16, color: '#64748b', lineHeight: 1.8, marginBottom: 36 }}>From a flickering bulb to a networking outage — organized by category so the right technician gets the right request, every time.</p>
              <button
                onClick={onGetStarted}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '13px 26px', borderRadius: 9, background: '#2563eb', color: '#fff', fontSize: 15, fontWeight: 700, border: 'none', cursor: 'pointer', transition: 'all 0.2s', letterSpacing: '-0.01em' }}
                onMouseOver={e => { e.currentTarget.style.background = '#1d4ed8'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                onMouseOut={e => { e.currentTarget.style.background = '#2563eb'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                Report an Issue
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              {CATEGORIES.map((cat, i) => (
                <div key={i} style={{ padding: '22px 20px', borderRadius: 14, border: '1px solid #e5e7eb', background: '#fafafa', transition: 'all 0.22s', cursor: 'default' }}
                  onMouseOver={e => { e.currentTarget.style.background = '#eff6ff'; e.currentTarget.style.borderColor = '#bfdbfe'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                  onMouseOut={e => { e.currentTarget.style.background = '#fafafa'; e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                  <div style={{ fontSize: 26, marginBottom: 10, lineHeight: 1 }}>{cat.icon}</div>
                  <div style={{ fontSize: 14, fontWeight: 800, color: '#111827', marginBottom: 4, letterSpacing: '-0.01em' }}>{cat.label}</div>
                  <div style={{ fontSize: 12, color: '#94a3b8', lineHeight: 1.5 }}>{cat.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: 'clamp(80px,10vw,128px) clamp(1rem,4vw,2.5rem)', background: 'linear-gradient(145deg, #08112a 0%, #0e2149 50%, #1a3a72 100%)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.04, backgroundImage: 'radial-gradient(#93c5fd 1px, transparent 1px)', backgroundSize: '28px 28px', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: '-30%', left: '50%', transform: 'translateX(-50%)', width: 700, height: 700, background: 'radial-gradient(circle, rgba(37,99,235,0.18) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 14px', borderRadius: 100, background: 'rgba(96,165,250,0.1)', border: '1px solid rgba(96,165,250,0.2)', marginBottom: 32 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 10px #4ade80', display: 'inline-block', flexShrink: 0 }} />
            <span style={{ fontSize: 13, color: '#93c5fd', fontWeight: 500 }}>Deployed & live</span>
          </div>
          <h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(32px,5vw,60px)', fontWeight: 400, color: '#fff', letterSpacing: '-0.025em', lineHeight: 1.12, marginBottom: 22 }}>Something broken?<br /><em style={{ color: '#60a5fa', fontStyle: 'italic' }}>Let us know.</em></h2>
          <p style={{ fontSize: 17, color: '#8faecf', lineHeight: 1.75, marginBottom: 44 }}>Sign in with your campus credentials and raise a ticket in under a minute. Your report goes directly to the right team.</p>
          <button
            onClick={onGetStarted}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '16px 40px', borderRadius: 11, background: '#fff', color: '#111827', fontSize: 16, fontWeight: 800, border: 'none', cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 8px 40px rgba(0,0,0,0.35)', letterSpacing: '-0.02em' }}
            onMouseOver={e => { e.currentTarget.style.background = '#f0f6ff'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
            onMouseOut={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            Open the App
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: '28px clamp(1rem,4vw,2.5rem)', background: '#060d1e', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <div style={{ width: 28, height: 28, background: '#2563eb', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round"><path d="M9 12h6M9 16h6M9 8h6M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/></svg>
            </div>
            <span style={{ fontFamily: "'Instrument Serif', serif", fontSize: 16, color: '#cbd5e1' }}>CampusServe</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
            <button onClick={onGetStarted} style={{ fontSize: 13, color: '#475569', background: 'none', border: 'none', cursor: 'pointer', transition: 'color 0.2s' }} onMouseOver={e => e.currentTarget.style.color = '#94a3b8'} onMouseOut={e => e.currentTarget.style.color = '#475569'}>Sign In</button>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" style={{ fontSize: 13, color: '#475569', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={e => e.currentTarget.style.color = '#94a3b8'} onMouseOut={e => e.currentTarget.style.color = '#475569'}>GitHub</a>
          </div>
          <span style={{ fontSize: 12, color: '#334155' }}>Built by Shreyank D. Parmar</span>
        </div>
      </footer>
    </div>
  );
}
