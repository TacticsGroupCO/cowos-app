"use client";
import { useState, useMemo, useCallback, useRef, useEffect } from "react";

/* ═══════════════════════════════════════════════════════════════
   COWOS — CEO Operating Web OS
   A daily execution system for solo founders & small agencies
   ═══════════════════════════════════════════════════════════════ */

// ── ICONS (inline SVG for zero-dep) ──────────────────────────
const I = {
  dashboard: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>,
  tasks: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>,
  projects: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg>,
  crm: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4-4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>,
  content: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
  kpis: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
  finance: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>,
  plus: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  x: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  check: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  circle: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9"/></svg>,
  zap: (p) => <svg {...p} viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10"/></svg>,
  trash: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>,
  chevronR: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>,
  loader: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>,
  edit: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  listCheck: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M10 6h11M10 12h11M10 18h11"/><path d="M3 6l2 2 4-4M3 18l2 2 4-4"/><rect x="3" y="10" width="4" height="4" rx="0.5"/></svg>,
  msg: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>,
  arrowL: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>,
  sqCheck: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>,
  calendar: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  link: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>,
  bell: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>,
  gear: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>,
  download: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  grid: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
  table: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/></svg>,
  user: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
};
const Ic = ({ name, size = 16, ...rest }) => {
  const Comp = I[name];
  return Comp ? <Comp width={size} height={size} style={{ display: "inline-block", verticalAlign: "middle", flexShrink: 0, ...rest.style }} {...rest} /> : null;
};

// ── TEAM & NOTIFICATIONS ─────────────────────────────────────
const TEAM = [
  { id: "u1", name: "Rocky", initials: "RK", color: "#2563EB" },
  { id: "u2", name: "Sara", initials: "SA", color: "#7C3AED" },
  { id: "u3", name: "Ahmed", initials: "AH", color: "#059669" },
  { id: "u4", name: "Lina", initials: "LN", color: "#D97706" },
];
const SEED_NOTIFS = [
  { id: "n1", text: "GPSC Campaign deadline in 3 weeks", type: "warning", time: "2026-03-24T08:00:00", read: false },
  { id: "n2", text: "Oasis Properties deal marked as Won", type: "success", time: "2026-03-23T16:00:00", read: false },
  { id: "n3", text: "Invoice GPSC March is overdue", type: "alert", time: "2026-03-22T09:00:00", read: true },
  { id: "n4", text: "Sara commented on ORA brand guidelines", type: "info", time: "2026-03-23T11:00:00", read: false },
];

// ── SEED DATA ────────────────────────────────────────────────
const PROJECTS = [
  { id: "p1", name: "GPSC Campaign", type: "client", status: "active", priority: "high", revenue_impact: 45000, deadline: "2026-04-15", description: "Full marketing system for GPSC including authority positioning, lead gen funnels, CRM integration, and paid media.", assigned_to: ["u1","u2"] },
  { id: "p2", name: "ORA Design Launch", type: "client", status: "active", priority: "high", revenue_impact: 32000, deadline: "2026-04-30", description: "Brand positioning and digital authority building for ORA Design across GCC markets.", assigned_to: ["u1","u3"] },
  { id: "p3", name: "TacticsGroupCo Rebrand", type: "internal", status: "active", priority: "medium", revenue_impact: 0, deadline: "2026-05-15", description: "Repositioning TacticsGroupCo as an integrated operating system rather than a traditional agency.", assigned_to: ["u1"] },
  { id: "p4", name: "Autograph Super App", type: "venture", status: "planning", priority: "high", revenue_impact: 0, deadline: "2026-06-30", description: "Super-app concept for personalized digital experiences. Vision: make 'Autograph it' a cultural verb.", assigned_to: ["u1","u4"] },
  { id: "p5", name: "AMH Comms Strategy", type: "client", status: "active", priority: "medium", revenue_impact: 28000, deadline: "2026-04-20", description: "Marketing, narrative architecture, and communication strategy for Advanced Mobility Hub.", assigned_to: ["u1","u2"] },
];
const TASKS = [
  { id: "t1", title: "Finalize GPSC funnel architecture", status: "doing", priority: "high", due: "2026-03-24", effort: "deep", impact: "high", energy: "high", project_id: "p1", today: true, assigned_to: "u1", description: "Map out full acquisition funnel: awareness → consideration → conversion. Include lead magnets, email sequences, and retargeting logic.", checklist: [{id:"ck1",text:"Map awareness stage touchpoints",done:true},{id:"ck2",text:"Design lead magnet sequence",done:true},{id:"ck3",text:"Build retargeting audience segments",done:false},{id:"ck4",text:"Connect CRM integration points",done:false}], comments: [{id:"cm1",text:"Spoke with GPSC team — they want LinkedIn as primary channel",time:"2026-03-22T10:30:00"},{id:"cm2",text:"Need to align with paid media budget before finalizing",time:"2026-03-23T14:00:00"}] },
  { id: "t2", title: "ORA brand guidelines v2", status: "todo", priority: "high", due: "2026-03-25", effort: "deep", impact: "high", energy: "high", project_id: "p2", today: true, assigned_to: "u3", description: "Update brand guidelines with revised color palette, typography scale, and usage rules for digital applications.", checklist: [{id:"ck5",text:"Finalize color palette",done:false},{id:"ck6",text:"Set typography hierarchy",done:false},{id:"ck7",text:"Create logo usage rules",done:false}], comments: [] },
  { id: "t3", title: "Review AMH press release", status: "todo", priority: "medium", due: "2026-03-24", effort: "light", impact: "medium", energy: "low", project_id: "p5", today: true, assigned_to: "u2", description: "Final review of press release for AMH mobility conference announcement.", checklist: [], comments: [{id:"cm3",text:"Draft received from comms team",time:"2026-03-23T09:00:00"}] },
  { id: "t4", title: "TacticsGroupCo positioning deck", status: "doing", priority: "high", due: "2026-03-26", effort: "deep", impact: "high", energy: "high", project_id: "p3", today: false, assigned_to: "u1", description: "Build the strategic positioning deck that frames TacticsGroupCo as an integrated operating system, not an agency.", checklist: [{id:"ck8",text:"Define positioning statement",done:true},{id:"ck9",text:"Build competitive landscape slide",done:false},{id:"ck10",text:"Create ecosystem visual",done:false}], comments: [] },
  { id: "t5", title: "GPSC LinkedIn content batch", status: "todo", priority: "medium", due: "2026-03-27", effort: "light", impact: "medium", energy: "low", project_id: "p1", today: false, assigned_to: "u2", description: "Create 5 LinkedIn posts for GPSC thought leadership series on AI in Oil & Gas.", checklist: [], comments: [] },
  { id: "t6", title: "ORA CRM setup in HubSpot", status: "todo", priority: "low", due: "2026-03-28", effort: "deep", impact: "medium", energy: "high", project_id: "p2", today: false, assigned_to: "u4", description: "Configure HubSpot pipeline stages, custom properties, and automation workflows for ORA Design.", checklist: [{id:"ck11",text:"Create pipeline stages",done:false},{id:"ck12",text:"Set up custom properties",done:false},{id:"ck13",text:"Build lead scoring model",done:false}], comments: [] },
  { id: "t7", title: "Autograph user flow wireframes", status: "todo", priority: "high", due: "2026-03-30", effort: "deep", impact: "high", energy: "high", project_id: "p4", today: false, assigned_to: "u1", description: "Design core user flows for Autograph super-app MVP: onboarding, profile creation, and first personalization.", checklist: [], comments: [] },
  { id: "t8", title: "Weekly KPI report", status: "done", priority: "low", due: "2026-03-23", effort: "light", impact: "low", energy: "low", project_id: "p3", today: false, assigned_to: "u1", description: "", checklist: [], comments: [] },
  { id: "t9", title: "Invoice GPSC March retainer", status: "todo", priority: "medium", due: "2026-03-20", effort: "light", impact: "high", energy: "low", project_id: "p1", today: true, assigned_to: "u4", description: "Send March retainer invoice and follow up on February outstanding.", checklist: [{id:"ck14",text:"Generate invoice",done:false},{id:"ck15",text:"Email to finance contact",done:false}], comments: [] },
  { id: "t10", title: "AMH event activation plan", status: "todo", priority: "medium", due: "2026-03-29", effort: "deep", impact: "medium", energy: "high", project_id: "p5", today: true, assigned_to: "u2", description: "Plan the on-ground activation strategy for AMH's mobility summit booth and speaking slot.", checklist: [], comments: [] },
];
const LEADS = [
  { id: "l1", name: "MegaCorp Industries", source: "referral", deal_value: 55000, status: "proposal", next_action: "Send revised proposal", notes: "Decision by April 5", contact_name: "Sarah Malik", contact_email: "s.malik@megacorp.com", activity: [{id:"a1",text:"Discovery call completed — strong fit for full-stack engagement",time:"2026-03-15T10:00:00"},{id:"a2",text:"Proposal v1 sent, waiting on budget approval",time:"2026-03-20T14:30:00"}] },
  { id: "l2", name: "Al Rashid Holdings", source: "linkedin", deal_value: 38000, status: "contacted", next_action: "Schedule discovery call", notes: "Interested in brand + digital", contact_name: "Omar Al Rashid", contact_email: "omar@alrashid.com", activity: [{id:"a3",text:"Connected on LinkedIn, initial interest in brand positioning",time:"2026-03-18T09:00:00"}] },
  { id: "l3", name: "NexGen Logistics", source: "website", deal_value: 22000, status: "new", next_action: "Initial outreach email", notes: "Filled contact form", contact_name: "James Park", contact_email: "j.park@nexgen.io", activity: [] },
  { id: "l4", name: "Oasis Properties", source: "event", deal_value: 40000, status: "won", next_action: "Kick-off meeting Thu", notes: "Signed March 15", contact_name: "Fatima Hassan", contact_email: "fatima@oasis.ae", activity: [{id:"a4",text:"Met at MENA PropTech Summit",time:"2026-03-10T16:00:00"},{id:"a5",text:"Contract signed — full brand + digital engagement",time:"2026-03-15T11:00:00"}] },
  { id: "l5", name: "CloudServ MENA", source: "referral", deal_value: 18000, status: "contacted", next_action: "Follow up on proposal", notes: "Budget review pending", contact_name: "Khalid Mansour", contact_email: "k.mansour@cloudserv.me", activity: [{id:"a6",text:"Referred by Oasis Properties team",time:"2026-03-19T12:00:00"}] },
  { id: "l6", name: "Delta Finance Group", source: "cold", deal_value: 30000, status: "lost", next_action: "—", notes: "Went with competitor", contact_name: "Linda Chen", contact_email: "l.chen@deltafinance.com", activity: [{id:"a7",text:"Lost — chose agency with existing finance vertical expertise",time:"2026-03-21T10:00:00"}] },
];
const CONTENT = [
  { id: "c1", idea: "Authority thread: Why agencies fail at strategy", platform: "linkedin", type: "thread", status: "ready", notes: "Focus on positioning vs execution gap. End with CTA to TacticsGroupCo.", project_id: "p3" },
  { id: "c2", idea: "GPSC case study: AI in Oil & Gas training", platform: "linkedin", type: "article", status: "draft", notes: "Include metrics from Phase 1 results. Get approval before posting.", project_id: "p1" },
  { id: "c3", idea: "Behind the scenes: Building COWOS", platform: "twitter", type: "thread", status: "idea", notes: "", project_id: null },
  { id: "c4", idea: "ORA Design project showcase reel", platform: "instagram", type: "video", status: "posted", notes: "15-second reel showing before/after office transformation.", project_id: "p2" },
  { id: "c5", idea: "TacticsGroupCo ecosystem explainer", platform: "linkedin", type: "carousel", status: "idea", notes: "Visual breakdown of the 3 solution engines.", project_id: "p3" },
  { id: "c6", idea: "AMH future mobility infographic", platform: "linkedin", type: "infographic", status: "draft", notes: "Data sourced from AMH research team. Needs design polish.", project_id: "p5" },
];
const KPIS = [
  { id: "k1", week: "W10", revenue: 28000, leads: 8, content_posted: 5, deals_closed: 1 },
  { id: "k2", week: "W11", revenue: 35000, leads: 12, content_posted: 7, deals_closed: 2 },
  { id: "k3", week: "W12", revenue: 22000, leads: 6, content_posted: 4, deals_closed: 0 },
  { id: "k4", week: "W13", revenue: 41000, leads: 15, content_posted: 8, deals_closed: 3 },
];
const FINANCE = [
  { id: "f1", type: "income", desc: "GPSC March retainer", amount: 15000, status: "paid", date: "2026-03-01", cat: "client" },
  { id: "f2", type: "income", desc: "ORA Design phase 1", amount: 12000, status: "paid", date: "2026-03-05", cat: "client" },
  { id: "f3", type: "income", desc: "Oasis Properties kick-off", amount: 20000, status: "pending", date: "2026-03-20", cat: "client" },
  { id: "f4", type: "expense", desc: "Figma + tools subscription", amount: 450, status: "paid", date: "2026-03-01", cat: "tools" },
  { id: "f5", type: "expense", desc: "Freelance designer", amount: 3000, status: "pending", date: "2026-03-15", cat: "team" },
  { id: "f6", type: "expense", desc: "Ad spend — GPSC", amount: 5000, status: "paid", date: "2026-03-10", cat: "media" },
  { id: "f7", type: "income", desc: "AMH comms retainer", amount: 10000, status: "paid", date: "2026-03-01", cat: "client" },
];

// ── UTILS ────────────────────────────────────────────────────
const uid = () => `_${Math.random().toString(36).slice(2,9)}`;
const fmtFull = (n) => new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(n);

// ── DESIGN TOKENS ────────────────────────────────────────────
const C = {
  bg: "#FAFAFA", surface: "#FFFFFF", surfaceAlt: "#F6F6F8",
  border: "#EBEBEF", borderLight: "#F2F2F5",
  text: "#18181B", textSec: "#71717A", textTer: "#A1A1AA",
  accent: "#18181B",
  blue: "#2563EB", blueLight: "#EFF6FF", blueSoft: "#DBEAFE",
  green: "#059669", greenLight: "#ECFDF5",
  amber: "#D97706", amberLight: "#FFFBEB",
  red: "#DC2626", redLight: "#FEF2F2",
  purple: "#7C3AED", purpleLight: "#F5F3FF",
  sidebar: "#111113", sidebarHover: "rgba(255,255,255,0.06)",
  sidebarActive: "rgba(255,255,255,0.1)", sidebarText: "rgba(255,255,255,0.5)",
  sidebarTextActive: "#FFFFFF",
};
const priorityMap = { high: { c: C.red, bg: C.redLight, l: "High" }, medium: { c: C.amber, bg: C.amberLight, l: "Medium" }, low: { c: C.textTer, bg: C.surfaceAlt, l: "Low" } };
const typeColorMap = { client: C.blue, internal: C.purple, venture: C.green, learning: C.amber };

// ── STYLES ───────────────────────────────────────────────────
const font = "'Instrument Sans', -apple-system, BlinkMacSystemFont, sans-serif";
const S = {
  input: { width: "100%", padding: "7px 10px", borderRadius: 6, border: `1px solid ${C.border}`, fontSize: 13, color: C.text, fontFamily: font, outline: "none", background: C.surface, boxSizing: "border-box" },
  select: { width: "100%", padding: "7px 10px", borderRadius: 6, border: `1px solid ${C.border}`, fontSize: 13, color: C.text, fontFamily: font, outline: "none", background: C.surface, boxSizing: "border-box", cursor: "pointer" },
  btnPrimary: { padding: "7px 16px", borderRadius: 6, border: "none", background: C.accent, color: "#fff", fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: font },
  btnGhost: { padding: "7px 16px", borderRadius: 6, border: `1px solid ${C.border}`, background: "transparent", color: C.text, fontSize: 12, fontWeight: 500, cursor: "pointer", fontFamily: font },
};

// ── PRIMITIVES ───────────────────────────────────────────────
function Badge({ children, color = C.textTer, bg }) {
  return <span style={{ display: "inline-flex", alignItems: "center", fontSize: 10, fontWeight: 600, padding: "1px 7px", borderRadius: 4, background: bg || `${color}12`, color, letterSpacing: "0.04em", textTransform: "uppercase", lineHeight: "18px", whiteSpace: "nowrap" }}>{children}</span>;
}
function Pill({ active, children, onClick, count }) {
  return (
    <button onClick={onClick} style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "5px 12px", borderRadius: 6, border: `1px solid ${active ? C.blue : C.border}`, background: active ? C.blueLight : C.surface, color: active ? C.blue : C.textSec, fontSize: 12, fontWeight: 500, cursor: "pointer", fontFamily: font, transition: "all 0.12s" }}>
      {children}
      {count != null && <span style={{ fontSize: 10, fontWeight: 700, background: active ? C.blue : C.border, color: active ? "#fff" : C.textSec, borderRadius: 8, padding: "0 5px", lineHeight: "16px" }}>{count}</span>}
    </button>
  );
}
function Metric({ label, value, sub, onClick }) {
  return (
    <div onClick={onClick} style={{ background: C.surface, border: `1px solid ${C.borderLight}`, borderRadius: 10, padding: "16px 18px", flex: 1, minWidth: 150, cursor: onClick ? "pointer" : "default", transition: "box-shadow 0.12s" }}
      onMouseEnter={e => { if (onClick) e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.05)"; }}
      onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
      <div style={{ fontSize: 11, fontWeight: 500, color: C.textTer, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 24, fontWeight: 700, color: C.text, letterSpacing: "-0.03em", lineHeight: 1.1 }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: C.textTer, marginTop: 5 }}>{sub}</div>}
    </div>
  );
}
function Empty({ text }) { return <div style={{ padding: "36px 20px", textAlign: "center", color: C.textTer, fontSize: 13 }}>{text}</div>; }
function Avatar({ userId, size = 20 }) {
  const u = TEAM.find(t => t.id === userId);
  if (!u) return null;
  return <div title={u.name} style={{ width: size, height: size, borderRadius: "50%", background: u.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.42, fontWeight: 700, color: "#fff", flexShrink: 0, letterSpacing: "-0.02em" }}>{u.initials}</div>;
}
function AvatarStack({ userIds = [], size = 20 }) {
  return <div style={{ display: "flex" }}>{(userIds||[]).map((id, i) => <div key={id} style={{ marginLeft: i > 0 ? -6 : 0, zIndex: userIds.length - i }}><Avatar userId={id} size={size} /></div>)}</div>;
}
const getUser = (id) => TEAM.find(t => t.id === id);

// ── MODAL ────────────────────────────────────────────────────
function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)", backdropFilter: "blur(3px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 999 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: C.surface, borderRadius: 12, width: "94%", maxWidth: 480, maxHeight: "85vh", overflow: "auto", boxShadow: "0 20px 60px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.04)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 18px", borderBottom: `1px solid ${C.borderLight}` }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: C.text }}>{title}</span>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: C.textTer, padding: 2 }}><Ic name="x" size={16} /></button>
        </div>
        <div style={{ padding: "16px 18px" }}>{children}</div>
      </div>
    </div>
  );
}
function Field({ label, children }) {
  return <div style={{ marginBottom: 12 }}><label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textTer, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</label>{children}</div>;
}
function Row2({ children }) { return <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>{children}</div>; }
function ModalActions({ onCancel, onSubmit, label = "Create" }) {
  return <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 16, paddingTop: 12, borderTop: `1px solid ${C.borderLight}` }}>
    <button style={S.btnGhost} onClick={onCancel}>Cancel</button>
    <button style={S.btnPrimary} onClick={onSubmit}>{label}</button>
  </div>;
}

// ── BAR CHART ────────────────────────────────────────────────
function BarChart({ data, dataKey, color = C.blue, labelKey = "week", h = 110 }) {
  const max = Math.max(...data.map(d => d[dataKey]), 1);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 5, height: h }}>
      {data.map((d, i) => {
        const barH = Math.max((d[dataKey] / max) * (h - 28), 3);
        const val = d[dataKey] >= 1000 ? `${(d[dataKey]/1000).toFixed(0)}k` : d[dataKey];
        return (
          <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
            <span style={{ fontSize: 10, fontWeight: 600, color: C.textSec }}>{val}</span>
            <div style={{ width: "100%", height: barH, background: color, borderRadius: 4, transition: "height 0.25s ease" }} />
            <span style={{ fontSize: 10, color: C.textTer }}>{d[labelKey]}</span>
          </div>
        );
      })}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// MAIN APP
// ══════════════════════════════════════════════════════════════
export default function COWOS() {
  const [page, setPage] = useState("dashboard");
  const [tasks, setTasks] = useState(TASKS);
  const [projects, setProjects] = useState(PROJECTS);
  const [leads, setLeads] = useState(LEADS);
  const [content, setContent] = useState(CONTENT);
  const [kpis, setKpis] = useState(KPIS);
  const [finance, setFinance] = useState(FINANCE);
  const [modal, setModal] = useState(null);
  const [taskView, setTaskView] = useState("today");
  const [collapsed, setCollapsed] = useState(false);
  const [detail, setDetail] = useState(null); // {type:'task'|'project'|'lead'|'content', id:string}
  const [toasts, setToasts] = useState([]);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState("");
  const [notifs, setNotifs] = useState(SEED_NOTIFS);
  const [showNotifs, setShowNotifs] = useState(false);
  const [taskMode, setTaskMode] = useState("list"); // list | kanban | table
  const [showDone, setShowDone] = useState(true);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiKey, setAiKey] = useState("");
  const [aiMessages, setAiMessages] = useState([]);
  const [aiInput, setAiInput] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [notifSettings, setNotifSettings] = useState({ sound: true, browser: true, email: false, frequency: "realtime" });
  const unreadCount = notifs.filter(n => !n.read).length;
  const markAllRead = useCallback(() => setNotifs(p => p.map(n => ({ ...n, read: true }))), []);

  // ── Progress helpers (checklist → task, tasks → project) ──
  const taskProgress = useCallback((t) => {
    const ck = t.checklist || [];
    if (ck.length === 0) return t.status === "done" ? 100 : t.status === "doing" ? 50 : 0;
    return Math.round((ck.filter(c => c.done).length / ck.length) * 100);
  }, []);
  const projectProgress = useCallback((pId) => {
    const pt = tasks.filter(t => t.project_id === pId);
    if (pt.length === 0) return 0;
    return Math.round(pt.reduce((sum, t) => sum + taskProgress(t), 0) / pt.length);
  }, [tasks, taskProgress]);

  // ── Toast system ──
  const toast = useCallback((msg) => {
    const id = uid();
    setToasts(p => [...p, { id, msg }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 2400);
  }, []);

  // ── Keyboard shortcuts ──
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); setCmdOpen(p => !p); setCmdQuery(""); }
      if (e.key === "Escape") { setCmdOpen(false); setDetail(null); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // ── Notification engine: check overdue + upcoming every 30s ──
  const pushNotif = useCallback((text, type = "info") => {
    const n = { id: uid(), text, type, time: new Date().toISOString(), read: false };
    setNotifs(p => [n, ...p]);
    // Browser notification
    if (notifSettings.browser && typeof Notification !== "undefined" && Notification.permission === "granted") {
      new Notification("COWOS", { body: text, icon: "/favicon.ico" });
    }
  }, [notifSettings.browser]);

  useEffect(() => {
    // Request browser notification permission
    if (notifSettings.browser && typeof Notification !== "undefined" && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, [notifSettings.browser]);

  useEffect(() => {
    const today = "2026-03-24";
    const interval = setInterval(() => {
      const overdue = tasks.filter(t => t.due < today && t.status !== "done");
      overdue.forEach(t => {
        const existing = notifs.find(n => n.text.includes(t.title) && n.type === "alert" && !n.read);
        if (!existing) {
          pushNotif(`Overdue: ${t.title} (due ${t.due})`, "alert");
        }
      });
    }, 60000); // check every 60s
    return () => clearInterval(interval);
  }, [tasks, notifs, pushNotif]);

  const todayTasks = useMemo(() => tasks.filter(t => t.today && t.status !== "done"), [tasks]);
  const deepTasks = useMemo(() => tasks.filter(t => t.effort === "deep" && t.status !== "done"), [tasks]);
  const clientProjectIds = useMemo(() => projects.filter(p => p.type === "client").map(p => p.id), [projects]);
  const clientTasks = useMemo(() => tasks.filter(t => clientProjectIds.includes(t.project_id) && t.status !== "done"), [tasks, clientProjectIds]);
  const overdueTasks = useMemo(() => tasks.filter(t => t.due < "2026-03-24" && t.status !== "done"), [tasks]);
  const doneTasks = useMemo(() => tasks.filter(t => t.status === "done"), [tasks]);
  const allActive = useMemo(() => tasks.filter(t => t.status !== "done"), [tasks]);
  const myTasks = useMemo(() => tasks.filter(t => t.assigned_to === "u1" && t.status !== "done"), [tasks]);
  const proj = useCallback((id) => projects.find(p => p.id === id), [projects]);
  const totalIn = finance.filter(f => f.type === "income").reduce((s, f) => s + f.amount, 0);
  const totalOut = finance.filter(f => f.type === "expense").reduce((s, f) => s + f.amount, 0);
  const pipeline = leads.filter(l => !["won","lost"].includes(l.status)).reduce((s, l) => s + l.deal_value, 0);
  const lastKpi = kpis[kpis.length - 1] || {};

  const cycleStatus = useCallback((id) => {
    const o = ["todo","doing","done"];
    setTasks(p => p.map(t => {
      if (t.id !== id) return t;
      const next = o[(o.indexOf(t.status)+1)%3];
      return { ...t, status: next };
    }));
  }, []);
  const toggleToday = useCallback((id) => {
    setTasks(p => {
      const t = p.find(x => x.id === id);
      if (!t) return p;
      if (!t.today && p.filter(x => x.today && x.status !== "done").length >= 5) {
        toast("Today Focus is full — 5/5");
        return p;
      }
      toast(t.today ? "Removed from Today" : "Added to Today Focus");
      return p.map(x => x.id === id ? { ...x, today: !x.today } : x);
    });
  }, [toast]);
  const delTask = useCallback((id) => { setTasks(p => p.filter(t => t.id !== id)); toast("Task deleted"); }, [toast]);
  const delLead = useCallback((id) => { setLeads(p => p.filter(l => l.id !== id)); toast("Lead deleted"); }, [toast]);
  const delContent = useCallback((id) => { setContent(p => p.filter(c => c.id !== id)); toast("Content deleted"); }, [toast]);
  const delFinance = useCallback((id) => { setFinance(p => p.filter(f => f.id !== id)); toast("Entry deleted"); }, [toast]);
  const moveLeadStatus = useCallback((id, s) => { setLeads(p => p.map(l => l.id === id ? { ...l, status: s } : l)); toast(`Lead moved to ${s}`); }, [toast]);
  const cycleContent = useCallback((id) => {
    const o = ["idea","draft","ready","posted"];
    setContent(p => p.map(c => {
      if (c.id !== id) return c;
      const next = o[(o.indexOf(c.status)+1)%4];
      toast(`Content → ${next}`);
      return { ...c, status: next };
    }));
  }, [toast]);

  // ── Update functions for detail panels ──
  const updateTask = useCallback((id, updates) => setTasks(p => p.map(t => t.id === id ? { ...t, ...updates } : t)), []);
  const updateLead = useCallback((id, updates) => setLeads(p => p.map(l => l.id === id ? { ...l, ...updates } : l)), []);
  const updateContent = useCallback((id, updates) => setContent(p => p.map(c => c.id === id ? { ...c, ...updates } : c)), []);
  const updateProject = useCallback((id, updates) => setProjects(p => p.map(pr => pr.id === id ? { ...pr, ...updates } : pr)), []);
  const addChecklistItem = useCallback((taskId, text) => {
    if (!text.trim()) return;
    setTasks(p => p.map(t => t.id === taskId ? { ...t, checklist: [...(t.checklist||[]), { id: uid(), text, done: false }] } : t));
  }, []);
  const toggleChecklistItem = useCallback((taskId, ckId) => {
    setTasks(p => p.map(t => t.id === taskId ? { ...t, checklist: (t.checklist||[]).map(ck => ck.id === ckId ? { ...ck, done: !ck.done } : ck) } : t));
  }, []);
  const delChecklistItem = useCallback((taskId, ckId) => {
    setTasks(p => p.map(t => t.id === taskId ? { ...t, checklist: (t.checklist||[]).filter(ck => ck.id !== ckId) } : t));
  }, []);
  const addComment = useCallback((taskId, text) => {
    if (!text.trim()) return;
    setTasks(p => p.map(t => t.id === taskId ? { ...t, comments: [...(t.comments||[]), { id: uid(), text, time: new Date().toISOString() }] } : t));
  }, []);
  const addLeadActivity = useCallback((leadId, text) => {
    if (!text.trim()) return;
    setLeads(p => p.map(l => l.id === leadId ? { ...l, activity: [...(l.activity||[]), { id: uid(), text, time: new Date().toISOString() }] } : l));
  }, []);
  const openDetail = useCallback((type, id) => setDetail({ type, id }), []);
  const closeDetail = useCallback(() => setDetail(null), []);

  const nav = [
    { id: "dashboard", icon: "dashboard", label: "Dashboard" },
    { id: "tasks", icon: "tasks", label: "Tasks" },
    { id: "projects", icon: "projects", label: "Projects" },
    { id: "crm", icon: "crm", label: "CRM" },
    { id: "content", icon: "content", label: "Content" },
    { id: "kpis", icon: "kpis", label: "KPIs" },
    { id: "finance", icon: "finance", label: "Finance" },
    { id: "settings", icon: "gear", label: "Settings" },
  ];

  // ── FORMS ──────────────────────────────────────────────────
  function TaskForm() {
    const [f, sF] = useState({ title: "", priority: "medium", due: "2026-03-25", effort: "light", impact: "medium", energy: "low", project_id: projects[0]?.id, description: "", assigned_to: "u1" });
    const submit = () => { if (f.title.trim()) { setTasks(p => [...p, { ...f, id: uid(), status: "todo", today: false, checklist: [], comments: [] }]); setModal(null); toast("Task created"); } };
    return (<>
      <Field label="Task"><input style={S.input} value={f.title} onChange={e=>sF({...f,title:e.target.value})} placeholder="What needs to happen?" autoFocus /></Field>
      <Field label="Description (optional)"><textarea style={{...S.input, minHeight: 48, resize: "vertical"}} value={f.description} onChange={e=>sF({...f,description:e.target.value})} placeholder="Add context, links, or notes..." /></Field>
      <Row2>
        <Field label="Project"><select style={S.select} value={f.project_id} onChange={e=>sF({...f,project_id:e.target.value})}>{projects.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></Field>
        <Field label="Assign To"><select style={S.select} value={f.assigned_to} onChange={e=>sF({...f,assigned_to:e.target.value})}>{TEAM.map(u=><option key={u.id} value={u.id}>{u.name}</option>)}</select></Field>
      </Row2>
      <Row2>
        <Field label="Priority"><select style={S.select} value={f.priority} onChange={e=>sF({...f,priority:e.target.value})}><option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option></select></Field>
        <Field label="Due"><input style={S.input} type="date" value={f.due} onChange={e=>sF({...f,due:e.target.value})} /></Field>
        <Field label="Effort"><select style={S.select} value={f.effort} onChange={e=>sF({...f,effort:e.target.value})}><option value="deep">Deep Work</option><option value="light">Light</option></select></Field>
      </Row2>
      <Row2>
        <Field label="Impact"><select style={S.select} value={f.impact} onChange={e=>sF({...f,impact:e.target.value})}><option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option></select></Field>
        <Field label="Energy"><select style={S.select} value={f.energy} onChange={e=>sF({...f,energy:e.target.value})}><option value="high">High</option><option value="low">Low</option></select></Field>
      </Row2>
      <ModalActions onCancel={()=>setModal(null)} onSubmit={submit} label="Add Task" />
    </>);
  }
  function LeadForm() {
    const [f, sF] = useState({ name: "", source: "referral", deal_value: 0, next_action: "", notes: "", contact_name: "", contact_email: "", assigned_to: "u1" });
    const submit = () => { if (f.name.trim()) { setLeads(p => [...p, { ...f, id: uid(), status: "new", deal_value: +f.deal_value, activity: [] }]); setModal(null); toast("Lead added"); } };
    return (<>
      <Field label="Company / Contact"><input style={S.input} value={f.name} onChange={e=>sF({...f,name:e.target.value})} placeholder="Lead name" autoFocus /></Field>
      <Row2>
        <Field label="Contact Name"><input style={S.input} value={f.contact_name} onChange={e=>sF({...f,contact_name:e.target.value})} placeholder="Contact person" /></Field>
        <Field label="Contact Email"><input style={S.input} value={f.contact_email} onChange={e=>sF({...f,contact_email:e.target.value})} placeholder="email@company.com" /></Field>
      </Row2>
      <Row2>
        <Field label="Source"><select style={S.select} value={f.source} onChange={e=>sF({...f,source:e.target.value})}><option value="referral">Referral</option><option value="linkedin">LinkedIn</option><option value="website">Website</option><option value="event">Event</option><option value="cold">Cold</option></select></Field>
        <Field label="Deal Value ($)"><input style={S.input} type="number" value={f.deal_value} onChange={e=>sF({...f,deal_value:e.target.value})} /></Field>
      </Row2>
      <Row2>
        <Field label="Next Action"><input style={S.input} value={f.next_action} onChange={e=>sF({...f,next_action:e.target.value})} /></Field>
        <Field label="Owner"><select style={S.select} value={f.assigned_to} onChange={e=>sF({...f,assigned_to:e.target.value})}>{TEAM.map(u=><option key={u.id} value={u.id}>{u.name}</option>)}</select></Field>
      </Row2>
      <Field label="Notes"><textarea style={{...S.input, minHeight: 56, resize: "vertical"}} value={f.notes} onChange={e=>sF({...f,notes:e.target.value})} /></Field>
      <ModalActions onCancel={()=>setModal(null)} onSubmit={submit} label="Add Lead" />
    </>);
  }
  function ContentForm() {
    const [f, sF] = useState({ idea: "", platform: "linkedin", type: "post", project_id: "", assigned_to: "u1" });
    const submit = () => { if (f.idea.trim()) { setContent(p => [...p, { ...f, id: uid(), status: "idea", notes: "", project_id: f.project_id || null }]); setModal(null); toast("Content added"); } };
    return (<>
      <Field label="Content Idea"><textarea style={{...S.input, minHeight: 60, resize: "vertical"}} value={f.idea} onChange={e=>sF({...f,idea:e.target.value})} placeholder="What's the content about?" autoFocus /></Field>
      <Row2>
        <Field label="Platform"><select style={S.select} value={f.platform} onChange={e=>sF({...f,platform:e.target.value})}><option value="linkedin">LinkedIn</option><option value="twitter">Twitter/X</option><option value="instagram">Instagram</option><option value="youtube">YouTube</option><option value="blog">Blog</option></select></Field>
        <Field label="Format"><select style={S.select} value={f.type} onChange={e=>sF({...f,type:e.target.value})}><option value="post">Post</option><option value="thread">Thread</option><option value="article">Article</option><option value="video">Video</option><option value="carousel">Carousel</option><option value="infographic">Infographic</option></select></Field>
      </Row2>
      <Row2>
        <Field label="Linked Project"><select style={S.select} value={f.project_id} onChange={e=>sF({...f,project_id:e.target.value})}><option value="">None</option>{projects.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></Field>
        <Field label="Assign To"><select style={S.select} value={f.assigned_to} onChange={e=>sF({...f,assigned_to:e.target.value})}>{TEAM.map(u=><option key={u.id} value={u.id}>{u.name}</option>)}</select></Field>
      </Row2>
      <ModalActions onCancel={()=>setModal(null)} onSubmit={submit} label="Add Content" />
    </>);
  }
  function ProjectForm() {
    const [f, sF] = useState({ name: "", type: "client", status: "active", priority: "medium", revenue_impact: 0, deadline: "2026-04-30", description: "", assigned_to: ["u1"] });
    const submit = () => { if (f.name.trim()) { setProjects(p => [...p, { ...f, id: uid(), revenue_impact: +f.revenue_impact }]); setModal(null); toast("Project created"); } };
    return (<>
      <Field label="Project Name"><input style={S.input} value={f.name} onChange={e=>sF({...f,name:e.target.value})} autoFocus /></Field>
      <Field label="Description"><textarea style={{...S.input, minHeight: 48, resize: "vertical"}} value={f.description} onChange={e=>sF({...f,description:e.target.value})} placeholder="Project description..." /></Field>
      <Row2>
        <Field label="Type"><select style={S.select} value={f.type} onChange={e=>sF({...f,type:e.target.value})}><option value="client">Client</option><option value="internal">Internal</option><option value="venture">Venture</option><option value="learning">Learning</option></select></Field>
        <Field label="Priority"><select style={S.select} value={f.priority} onChange={e=>sF({...f,priority:e.target.value})}><option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option></select></Field>
      </Row2>
      <Row2>
        <Field label="Revenue Impact ($)"><input style={S.input} type="number" value={f.revenue_impact} onChange={e=>sF({...f,revenue_impact:e.target.value})} /></Field>
        <Field label="Deadline"><input style={S.input} type="date" value={f.deadline} onChange={e=>sF({...f,deadline:e.target.value})} /></Field>
      </Row2>
      <ModalActions onCancel={()=>setModal(null)} onSubmit={submit} label="Add Project" />
    </>);
  }
  function FinanceForm() {
    const [f, sF] = useState({ type: "income", desc: "", amount: 0, status: "pending", date: "2026-03-24", cat: "client" });
    const submit = () => { if (f.desc.trim()) { setFinance(p => [...p, { ...f, id: uid(), amount: +f.amount }]); setModal(null); toast("Finance entry added"); } };
    return (<>
      <Row2>
        <Field label="Type"><select style={S.select} value={f.type} onChange={e=>sF({...f,type:e.target.value})}><option value="income">Income</option><option value="expense">Expense</option></select></Field>
        <Field label="Category"><select style={S.select} value={f.cat} onChange={e=>sF({...f,cat:e.target.value})}><option value="client">Client</option><option value="tools">Tools</option><option value="team">Team</option><option value="media">Media</option><option value="other">Other</option></select></Field>
      </Row2>
      <Field label="Description"><input style={S.input} value={f.desc} onChange={e=>sF({...f,desc:e.target.value})} autoFocus /></Field>
      <Row2>
        <Field label="Amount ($)"><input style={S.input} type="number" value={f.amount} onChange={e=>sF({...f,amount:e.target.value})} /></Field>
        <Field label="Date"><input style={S.input} type="date" value={f.date} onChange={e=>sF({...f,date:e.target.value})} /></Field>
      </Row2>
      <Field label="Status"><select style={S.select} value={f.status} onChange={e=>sF({...f,status:e.target.value})}><option value="paid">Paid</option><option value="pending">Pending</option></select></Field>
      <ModalActions onCancel={()=>setModal(null)} onSubmit={submit} label="Add Entry" />
    </>);
  }
  function KpiForm() {
    const [f, sF] = useState({ week: `W${kpis.length+10}`, revenue: 0, leads: 0, content_posted: 0, deals_closed: 0 });
    const submit = () => { setKpis(p => [...p, { ...f, id: uid(), revenue: +f.revenue, leads: +f.leads, content_posted: +f.content_posted, deals_closed: +f.deals_closed }]); setModal(null); toast("KPIs logged"); };
    return (<>
      <Field label="Week Label"><input style={S.input} value={f.week} onChange={e=>sF({...f,week:e.target.value})} autoFocus /></Field>
      <Row2>
        <Field label="Revenue ($)"><input style={S.input} type="number" value={f.revenue} onChange={e=>sF({...f,revenue:e.target.value})} /></Field>
        <Field label="Leads"><input style={S.input} type="number" value={f.leads} onChange={e=>sF({...f,leads:e.target.value})} /></Field>
      </Row2>
      <Row2>
        <Field label="Content Posted"><input style={S.input} type="number" value={f.content_posted} onChange={e=>sF({...f,content_posted:e.target.value})} /></Field>
        <Field label="Deals Closed"><input style={S.input} type="number" value={f.deals_closed} onChange={e=>sF({...f,deals_closed:e.target.value})} /></Field>
      </Row2>
      <ModalActions onCancel={()=>setModal(null)} onSubmit={submit} label="Log Week" />
    </>);
  }

  // ── TASK ROW ───────────────────────────────────────────────
  function TaskRow({ t }) {
    const p = proj(t.project_id);
    const overdue = t.due < "2026-03-24" && t.status !== "done";
    const statusColor = t.status === "done" ? C.green : t.status === "doing" ? C.blue : C.textTer;
    const statusName = t.status === "done" ? "check" : t.status === "doing" ? "loader" : "circle";
    const prog = taskProgress(t);
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 16px", borderBottom: `1px solid ${C.borderLight}`, transition: "background 0.08s", cursor: "default", opacity: t.status === "done" ? 0.6 : 1 }}
        onMouseEnter={e => { e.currentTarget.style.background = C.surfaceAlt; e.currentTarget.style.opacity = 1; }}
        onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.opacity = t.status === "done" ? 0.6 : 1; }}>
        <button onClick={() => cycleStatus(t.id)} style={{ background: "none", border: "none", cursor: "pointer", color: statusColor, padding: 0, flexShrink: 0, display: "flex" }}><Ic name={statusName} size={16} /></button>
        <div onClick={() => openDetail("task", t.id)} style={{ flex: 1, minWidth: 0, cursor: "pointer" }}>
          <div style={{ fontSize: 13, fontWeight: 500, color: t.status === "done" ? C.textTer : C.text, textDecoration: t.status === "done" ? "line-through" : "none", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{t.title}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 2 }}>
            {p && <span style={{ fontSize: 11, color: typeColorMap[p.type] || C.textTer, fontWeight: 500 }}>{p.name}</span>}
            {prog > 0 && prog < 100 && <div style={{ width: 40, height: 3, background: C.borderLight, borderRadius: 2, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${prog}%`, background: C.blue, borderRadius: 2 }} />
            </div>}
            {(t.checklist||[]).length > 0 && <span style={{ fontSize: 10, color: C.textTer }}>
              <Ic name="sqCheck" size={10} style={{ marginRight: 2 }} />{(t.checklist||[]).filter(c=>c.done).length}/{(t.checklist||[]).length}
            </span>}
            {(t.comments||[]).length > 0 && <span style={{ fontSize: 10, color: C.textTer }}>
              <Ic name="msg" size={10} style={{ marginRight: 2 }} />{(t.comments||[]).length}
            </span>}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 5, flexShrink: 0 }}>
          {t.assigned_to && <Avatar userId={t.assigned_to} size={18} />}
          <Badge color={priorityMap[t.priority].c} bg={priorityMap[t.priority].bg}>{t.priority}</Badge>
          {overdue && <Badge color={C.red} bg={C.redLight}>Late</Badge>}
          <span style={{ fontSize: 11, color: overdue ? C.red : C.textTer, fontWeight: 500, minWidth: 44, textAlign: "right" }}>{t.due?.slice(5)}</span>
          <button onClick={() => toggleToday(t.id)} title={t.today ? "Remove from Today" : "Add to Today"} style={{ background: "none", border: "none", cursor: "pointer", padding: 1, color: t.today ? C.amber : C.borderLight, display: "flex", transition: "color 0.1s" }}
            onMouseEnter={e => { if (!t.today) e.currentTarget.style.color = C.amber; }}
            onMouseLeave={e => { if (!t.today) e.currentTarget.style.color = C.borderLight; }}><Ic name="zap" size={12} /></button>
          <button onClick={() => delTask(t.id)} style={{ background: "none", border: "none", cursor: "pointer", padding: 1, color: C.borderLight, display: "flex", transition: "color 0.1s" }}
            onMouseEnter={e => e.currentTarget.style.color = C.red}
            onMouseLeave={e => e.currentTarget.style.color = C.borderLight}><Ic name="trash" size={12} /></button>
        </div>
      </div>
    );
  }

  // ── DASHBOARD ──────────────────────────────────────────────
  function PageDashboard() {
    const activeP = projects.filter(p => p.status === "active");
    return (<div>
      <div style={{ marginBottom: 22 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: C.text, margin: 0, letterSpacing: "-0.02em" }}>Dashboard</h1>
        <p style={{ fontSize: 13, color: C.textTer, margin: "3px 0 0" }}>Tuesday, March 24 — {todayTasks.length}/5 focus slots used</p>
      </div>
      <div className="cowos-metrics" style={{ display: "flex", gap: 10, marginBottom: 18, flexWrap: "wrap" }}>
        <Metric label="Weekly Revenue" value={fmtFull(lastKpi.revenue||0)} sub={`Week ${lastKpi.week||"—"}`} onClick={()=>setPage("kpis")} />
        <Metric label="Pipeline" value={fmtFull(pipeline)} sub={`${leads.filter(l=>!["won","lost"].includes(l.status)).length} active leads`} onClick={()=>setPage("crm")} />
        <Metric label="Content" value={lastKpi.content_posted||0} sub="Posted this week" onClick={()=>setPage("content")} />
        <Metric label="Net" value={fmtFull(totalIn-totalOut)} sub={`${fmtFull(totalIn)} in · ${fmtFull(totalOut)} out`} onClick={()=>setPage("finance")} />
      </div>
      {overdueTasks.length > 0 && (
        <div onClick={() => { setPage("tasks"); setTaskView("overdue"); }} style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 14px", background: C.redLight, borderRadius: 8, marginBottom: 14, cursor: "pointer", border: `1px solid ${C.red}20` }}>
          <Ic name="calendar" size={14} style={{ color: C.red }} />
          <span style={{ fontSize: 13, fontWeight: 600, color: C.red }}>{overdueTasks.length} overdue task{overdueTasks.length > 1 ? "s" : ""}</span>
          <span style={{ fontSize: 12, color: C.red, opacity: 0.7, marginLeft: "auto" }}>View all →</span>
        </div>
      )}
      <div style={{ background: C.surface, border: `1px solid ${C.borderLight}`, borderRadius: 10, marginBottom: 18, overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", borderBottom: `1px solid ${C.borderLight}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <Ic name="zap" size={13} style={{ color: C.amber }} /><span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>Today Focus</span><span style={{ fontSize: 11, color: C.textTer, fontWeight: 500 }}>{todayTasks.length}/5</span>
          </div>
          <button onClick={()=>setModal("task")} style={{ ...S.btnPrimary, padding: "4px 10px", fontSize: 11, display: "flex", alignItems: "center", gap: 3 }}><Ic name="plus" size={12} /> Task</button>
        </div>
        {todayTasks.length === 0 ? <Empty text="No focus tasks for today." /> : todayTasks.map(t => <TaskRow key={t.id} t={t} />)}
      </div>
      <div className="cowos-grid2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div style={{ background: C.surface, border: `1px solid ${C.borderLight}`, borderRadius: 10, overflow: "hidden" }}>
          <div style={{ padding: "12px 16px", borderBottom: `1px solid ${C.borderLight}`, fontSize: 13, fontWeight: 600 }}>Active Projects</div>
          {activeP.map(p => {
            const pt = tasks.filter(t => t.project_id === p.id); const pct = projectProgress(p.id);
            return (<div key={p.id} onClick={()=>openDetail("project",p.id)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 16px", borderBottom: `1px solid ${C.borderLight}`, cursor: "pointer", transition: "background 0.08s" }}
              onMouseEnter={e=>e.currentTarget.style.background=C.surfaceAlt} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: typeColorMap[p.type], flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}><div style={{ fontSize: 13, fontWeight: 500, color: C.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.name}</div><div style={{ fontSize: 11, color: C.textTer }}>{pt.length} tasks · {pct}%</div></div>
              <div style={{ width: 48, height: 4, background: C.borderLight, borderRadius: 2, overflow: "hidden", flexShrink: 0 }}><div style={{ height: "100%", width: `${pct}%`, background: typeColorMap[p.type], borderRadius: 2 }} /></div>
            </div>);
          })}
        </div>
        <div style={{ background: C.surface, border: `1px solid ${C.borderLight}`, borderRadius: 10, overflow: "hidden" }}>
          <div style={{ padding: "12px 16px", borderBottom: `1px solid ${C.borderLight}`, fontSize: 13, fontWeight: 600 }}>Pipeline</div>
          {["new","contacted","proposal"].map(s => {
            const cl = { new: C.blue, contacted: C.amber, proposal: C.purple }[s]; const items = leads.filter(l => l.status === s);
            return (<div key={s} onClick={()=>setPage("crm")} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "9px 16px", borderBottom: `1px solid ${C.borderLight}`, cursor: "pointer", transition: "background 0.08s" }}
              onMouseEnter={e=>e.currentTarget.style.background=C.surfaceAlt} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
              <div style={{ display: "flex", alignItems: "center", gap: 7 }}><div style={{ width: 6, height: 6, borderRadius: "50%", background: cl }} /><span style={{ fontSize: 13, fontWeight: 500, textTransform: "capitalize" }}>{s}</span></div>
              <div><span style={{ fontSize: 13, fontWeight: 600 }}>{items.length}</span><span style={{ fontSize: 11, color: C.textTer, marginLeft: 6 }}>{fmtFull(items.reduce((a,l)=>a+l.deal_value,0))}</span></div>
            </div>);
          })}
          <div style={{ display: "flex", justifyContent: "space-between", padding: "9px 16px" }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: C.green }}>Won: {leads.filter(l=>l.status==="won").length}</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: C.red }}>Lost: {leads.filter(l=>l.status==="lost").length}</span>
          </div>
        </div>
      </div>

      {/* Analytics Row */}
      {(() => {
        const totalTasks = tasks.length;
        const completedTasks = tasks.filter(t => t.status === "done").length;
        const avgTaskProg = totalTasks > 0 ? Math.round(tasks.reduce((s, t) => s + taskProgress(t), 0) / totalTasks) : 0;
        const deepCount = tasks.filter(t => t.effort === "deep" && t.status !== "done").length;
        const avgProjProg = projects.length > 0 ? Math.round(projects.reduce((s, p) => s + projectProgress(p.id), 0) / projects.length) : 0;
        const doneProjects = projects.filter(p => p.status === "completed").length;
        const wonDeals = leads.filter(l => l.status === "won").reduce((s, l) => s + l.deal_value, 0);
        const contentPosted = content.filter(c => c.status === "posted").length;
        const totalContent = content.length;
        const pendingActions = tasks.filter(t => t.status !== "done" && t.due <= "2026-03-25").length;

        const ringSize = 52;
        const ringStroke = 4;
        const ringRadius = (ringSize - ringStroke) / 2;
        const ringCirc = 2 * Math.PI * ringRadius;
        const Ring = ({ pct, color }) => (
          <svg width={ringSize} height={ringSize} style={{ flexShrink: 0 }}>
            <circle cx={ringSize/2} cy={ringSize/2} r={ringRadius} fill="none" stroke={C.borderLight} strokeWidth={ringStroke} />
            <circle cx={ringSize/2} cy={ringSize/2} r={ringRadius} fill="none" stroke={color} strokeWidth={ringStroke}
              strokeDasharray={ringCirc} strokeDashoffset={ringCirc - (pct/100)*ringCirc} strokeLinecap="round"
              transform={`rotate(-90 ${ringSize/2} ${ringSize/2})`} style={{ transition: "stroke-dashoffset 0.4s" }} />
            <text x={ringSize/2} y={ringSize/2} textAnchor="middle" dominantBaseline="central" style={{ fontSize: 11, fontWeight: 700, fill: C.text, fontFamily: font }}>{pct}%</text>
          </svg>
        );

        return (<>
          <div className="cowos-analytics" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginTop: 14 }}>
            <div style={{ background: C.surface, border: `1px solid ${C.borderLight}`, borderRadius: 10, padding: "14px 16px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={()=>{setPage("tasks");setTaskView("all");}}>
              <Ring pct={avgTaskProg} color={C.green} />
              <div><div style={{ fontSize: 12, fontWeight: 600, color: C.text }}>Task Progress</div><div style={{ fontSize: 11, color: C.textTer }}>{completedTasks} done · {totalTasks - completedTasks} active</div></div>
            </div>
            <div style={{ background: C.surface, border: `1px solid ${C.borderLight}`, borderRadius: 10, padding: "14px 16px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={()=>setPage("projects")}>
              <Ring pct={avgProjProg} color={C.blue} />
              <div><div style={{ fontSize: 12, fontWeight: 600, color: C.text }}>Project Progress</div><div style={{ fontSize: 11, color: C.textTer }}>{doneProjects} done · {projects.length - doneProjects} active</div></div>
            </div>
            <div style={{ background: C.surface, border: `1px solid ${C.borderLight}`, borderRadius: 10, padding: "14px 16px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={()=>setPage("content")}>
              <Ring pct={totalContent > 0 ? Math.round((contentPosted/totalContent)*100) : 0} color={C.purple} />
              <div><div style={{ fontSize: 12, fontWeight: 600, color: C.text }}>Content Rate</div><div style={{ fontSize: 11, color: C.textTer }}>{contentPosted}/{totalContent} posted</div></div>
            </div>
            <div style={{ background: C.surface, border: `1px solid ${C.borderLight}`, borderRadius: 10, padding: "14px 16px" }}>
              <div style={{ fontSize: 11, fontWeight: 500, color: C.textTer, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>Revenue Won</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: C.green, letterSpacing: "-0.02em" }}>{fmtFull(wonDeals)}</div>
              <div style={{ fontSize: 11, color: C.textTer, marginTop: 2 }}>{pendingActions} tasks due soon · {deepCount} deep work</div>
            </div>
          </div>
        </>);
      })()}
    </div>);
  }

  // ── TASKS ──────────────────────────────────────────────────
  function PageTasks() {
    const viewMap = { today: todayTasks, deep: deepTasks, client: clientTasks, overdue: overdueTasks, done: doneTasks, all: showDone ? tasks : allActive, mine: myTasks };
    const list = viewMap[taskView] || [];
    const kanbanCols = [{id:"todo",label:"To Do",c:C.textTer},{id:"doing",label:"In Progress",c:C.blue},{id:"done",label:"Done",c:C.green}];
    const [dragId, setDragId] = useState(null);

    // CSV export
    const exportCSV = () => {
      const rows = [["Title","Status","Priority","Due","Effort","Project","Assigned"].join(","),
        ...tasks.map(t => [t.title,t.status,t.priority,t.due,t.effort,proj(t.project_id)?.name||"",getUser(t.assigned_to)?.name||""].map(v=>`"${v}"`).join(","))];
      const blob = new Blob([rows.join("\n")], { type: "text/csv" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "cowos-tasks.csv"; a.click(); toast("Tasks exported");
    };

    return (<div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>Tasks</h1>
        <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
          {/* View mode toggle */}
          <div style={{ display: "flex", border: `1px solid ${C.border}`, borderRadius: 6, overflow: "hidden", marginRight: 6 }}>
            {[["list","tasks"],["kanban","grid"],["table","table"]].map(([m,ic]) => (
              <button key={m} onClick={()=>setTaskMode(m)} style={{ padding: "4px 8px", border: "none", background: taskMode===m ? C.accent : "transparent", color: taskMode===m ? "#fff" : C.textTer, cursor: "pointer", display: "flex" }}>
                <Ic name={ic} size={13} />
              </button>
            ))}
          </div>
          <button onClick={exportCSV} style={{ ...S.btnGhost, padding: "5px 10px", fontSize: 11, display: "flex", alignItems: "center", gap: 3 }}><Ic name="download" size={12} /> CSV</button>
          <button onClick={()=>setModal("task")} style={S.btnPrimary}><span style={{ display: "flex", alignItems: "center", gap: 4 }}><Ic name="plus" size={13} /> New Task</span></button>
        </div>
      </div>
      <div className="cowos-pills" style={{ display: "flex", gap: 5, marginBottom: 14, flexWrap: "wrap", alignItems: "center" }}>
        {[["today","Today",todayTasks],["mine","My Tasks",myTasks],["deep","Deep Work",deepTasks],["client","Client",clientTasks],["overdue","Overdue",overdueTasks],["all","All",showDone ? tasks : allActive],["done","Done",doneTasks]].map(([k,l,a])=>
          <Pill key={k} active={taskView===k} onClick={()=>setTaskView(k)} count={a.length}>{l}</Pill>)}
        <span style={{ marginLeft: "auto" }} />
        <button onClick={()=>setShowDone(!showDone)} style={{ fontSize: 11, color: showDone ? C.blue : C.textTer, background: "none", border: "none", cursor: "pointer", fontFamily: font, fontWeight: 500, display: "flex", alignItems: "center", gap: 4 }}>
          <Ic name={showDone ? "check" : "circle"} size={12} /> {showDone ? "Showing done" : "Hiding done"}
        </button>
      </div>

      {/* LIST VIEW */}
      {taskMode === "list" && (
        <div style={{ background: C.surface, border: `1px solid ${C.borderLight}`, borderRadius: 10, overflow: "hidden" }}>
          {taskView==="today" && todayTasks.length>=5 && <div style={{ padding: "7px 16px", background: C.amberLight, fontSize: 12, color: C.amber, fontWeight: 500 }}>Today is full — 5/5 tasks. Complete one to add more.</div>}
          {list.length === 0 ? <Empty text="No tasks in this view." /> : list.map(t => <TaskRow key={t.id} t={t} />)}
        </div>
      )}

      {/* KANBAN VIEW */}
      {taskMode === "kanban" && (
        <div style={{ display: "flex", gap: 10 }}>
          {kanbanCols.map(col => {
            const colTasks = list.length > 0 ? list.filter(t => t.status === col.id) : tasks.filter(t => t.status === col.id);
            return (
              <div key={col.id} onDragOver={e=>e.preventDefault()} onDrop={()=>{if(dragId){updateTask(dragId,{status:col.id});setDragId(null);toast(`Task → ${col.label}`);}}}
                style={{ flex: 1, background: C.surfaceAlt, borderRadius: 10, border: `1px solid ${C.borderLight}`, minHeight: 200 }}>
                <div style={{ padding: "10px 12px", borderBottom: `1px solid ${C.borderLight}`, display: "flex", alignItems: "center", gap: 5 }}>
                  <div style={{ width: 7, height: 7, borderRadius: "50%", background: col.c }} />
                  <span style={{ fontSize: 12, fontWeight: 600, color: C.text }}>{col.label}</span>
                  <span style={{ fontSize: 10, color: C.textTer, fontWeight: 600 }}>{colTasks.length}</span>
                </div>
                <div style={{ padding: 6, display: "flex", flexDirection: "column", gap: 6 }}>
                  {colTasks.map(t => {
                    const p = proj(t.project_id);
                    return (
                      <div key={t.id} draggable onDragStart={()=>setDragId(t.id)} onDragEnd={()=>setDragId(null)}
                        style={{ background: C.surface, borderRadius: 8, padding: "10px 12px", border: `1px solid ${C.borderLight}`, cursor: "grab", transition: "box-shadow 0.12s" }}
                        onMouseEnter={e=>e.currentTarget.style.boxShadow="0 2px 8px rgba(0,0,0,0.06)"} onMouseLeave={e=>e.currentTarget.style.boxShadow="none"}>
                        <div onClick={()=>openDetail("task",t.id)} style={{ cursor: "pointer" }}>
                          <div style={{ fontSize: 13, fontWeight: 500, color: C.text, marginBottom: 4 }}>{t.title}</div>
                          {p && <div style={{ fontSize: 11, color: typeColorMap[p.type], fontWeight: 500, marginBottom: 6 }}>{p.name}</div>}
                        </div>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                          <div style={{ display: "flex", gap: 3, alignItems: "center" }}>
                            <Badge color={priorityMap[t.priority].c} bg={priorityMap[t.priority].bg}>{t.priority}</Badge>
                            <span style={{ fontSize: 10, color: C.textTer }}>{t.due?.slice(5)}</span>
                          </div>
                          {t.assigned_to && <Avatar userId={t.assigned_to} size={18} />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TABLE VIEW */}
      {taskMode === "table" && (
        <div style={{ background: C.surface, border: `1px solid ${C.borderLight}`, borderRadius: 10, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, fontFamily: font }}>
            <thead><tr style={{ borderBottom: `1px solid ${C.borderLight}` }}>
              {["Task","Project","Status","Priority","Due","Effort","Assigned",""].map(h => <th key={h} style={{ padding: "8px 12px", textAlign: "left", fontSize: 10, fontWeight: 600, color: C.textTer, textTransform: "uppercase", letterSpacing: "0.06em" }}>{h}</th>)}
            </tr></thead>
            <tbody>{(list.length > 0 ? list : allActive).map(t => {
              const p = proj(t.project_id);
              return (
                <tr key={t.id} style={{ borderBottom: `1px solid ${C.borderLight}`, cursor: "pointer", transition: "background 0.06s" }}
                  onMouseEnter={e=>e.currentTarget.style.background=C.surfaceAlt} onMouseLeave={e=>e.currentTarget.style.background="transparent"}
                  onClick={()=>openDetail("task",t.id)}>
                  <td style={{ padding: "8px 12px", fontWeight: 500, maxWidth: 240, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t.title}</td>
                  <td style={{ padding: "8px 12px", color: p ? typeColorMap[p.type] : C.textTer, fontSize: 12 }}>{p?.name||"—"}</td>
                  <td style={{ padding: "8px 12px" }}><Badge color={t.status==="done"?C.green:t.status==="doing"?C.blue:C.textTer}>{t.status}</Badge></td>
                  <td style={{ padding: "8px 12px" }}><Badge color={priorityMap[t.priority].c} bg={priorityMap[t.priority].bg}>{t.priority}</Badge></td>
                  <td style={{ padding: "8px 12px", fontSize: 12, color: t.due<"2026-03-24"&&t.status!=="done"?C.red:C.textTer }}>{t.due}</td>
                  <td style={{ padding: "8px 12px" }}><Badge color={t.effort==="deep"?C.purple:C.textTer}>{t.effort}</Badge></td>
                  <td style={{ padding: "8px 12px" }}>{t.assigned_to && <Avatar userId={t.assigned_to} size={18} />}</td>
                  <td style={{ padding: "8px 12px" }} onClick={e=>e.stopPropagation()}><button onClick={()=>delTask(t.id)} style={{ background: "none", border: "none", cursor: "pointer", color: C.borderLight, display: "flex" }}
                    onMouseEnter={e=>e.currentTarget.style.color=C.red} onMouseLeave={e=>e.currentTarget.style.color=C.borderLight}><Ic name="trash" size={12} /></button></td>
                </tr>
              );
            })}</tbody>
          </table>
        </div>
      )}
    </div>);
  }

  // ── PROJECTS ───────────────────────────────────────────────
  function PageProjects() {
    return (<div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>Projects</h1>
        <button onClick={()=>setModal("project")} style={S.btnPrimary}><span style={{ display: "flex", alignItems: "center", gap: 4 }}><Ic name="plus" size={13} /> New Project</span></button>
      </div>
      <div style={{ display: "grid", gap: 10 }}>
        {projects.map(p => {
          const pt = tasks.filter(t => t.project_id === p.id); const d = pt.filter(t => t.status === "done").length; const pct = projectProgress(p.id); const tc = typeColorMap[p.type];
          return (<div key={p.id} onClick={()=>openDetail("project",p.id)} style={{ background: C.surface, border: `1px solid ${C.borderLight}`, borderRadius: 10, padding: "16px 18px", cursor: "pointer", transition: "box-shadow 0.12s" }}
            onMouseEnter={e=>e.currentTarget.style.boxShadow="0 2px 8px rgba(0,0,0,0.05)"} onMouseLeave={e=>e.currentTarget.style.boxShadow="none"}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 30, height: 30, borderRadius: 7, background: `${tc}10`, display: "flex", alignItems: "center", justifyContent: "center" }}><Ic name="projects" size={14} style={{ color: tc }} /></div>
                <div><div style={{ fontSize: 14, fontWeight: 600 }}>{p.name}</div><div style={{ fontSize: 11, color: C.textTer, textTransform: "capitalize" }}>{p.type} · {p.status}</div></div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <Badge color={priorityMap[p.priority].c} bg={priorityMap[p.priority].bg}>{p.priority}</Badge>
                {p.revenue_impact > 0 && <span style={{ fontSize: 13, fontWeight: 600, color: C.green }}>{fmtFull(p.revenue_impact)}</span>}
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <div style={{ flex: 1, height: 5, background: C.borderLight, borderRadius: 3, overflow: "hidden" }}><div style={{ height: "100%", width: `${pct}%`, background: tc, borderRadius: 3, transition: "width 0.25s" }} /></div>
              <span style={{ fontSize: 12, fontWeight: 600, color: C.textSec, minWidth: 30 }}>{pct}%</span>
            </div>
            <div style={{ display: "flex", gap: 12, fontSize: 11, color: C.textTer, alignItems: "center" }}>
              <span>{pt.length} tasks</span><span>{d} done</span><span>{pt.filter(t=>t.status==="doing").length} in progress</span>
              <span style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6 }}>
                <AvatarStack userIds={p.assigned_to} size={16} />
                {p.deadline && <span>Due {p.deadline.slice(5)}</span>}
              </span>
            </div>
          </div>);
        })}
      </div>
    </div>);
  }

  // ── CRM ────────────────────────────────────────────────────
  function PageCRM() {
    const cols = [{id:"new",label:"New",c:C.blue},{id:"contacted",label:"Contacted",c:C.amber},{id:"proposal",label:"Proposal",c:C.purple},{id:"won",label:"Won",c:C.green},{id:"lost",label:"Lost",c:C.red}];
    const [drag, setDrag] = useState(null);
    return (<div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>CRM Pipeline</h1>
        <button onClick={()=>setModal("lead")} style={S.btnPrimary}><span style={{ display: "flex", alignItems: "center", gap: 4 }}><Ic name="plus" size={13} /> New Lead</span></button>
      </div>
      <div className="cowos-kanban" style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 8 }}>
        {cols.map(col => {
          const items = leads.filter(l => l.status === col.id); const val = items.reduce((s,l)=>s+l.deal_value, 0);
          return (<div key={col.id} onDragOver={e=>e.preventDefault()} onDrop={()=>{if(drag){moveLeadStatus(drag,col.id);setDrag(null);}}}
            style={{ flex: 1, minWidth: 180, background: C.surfaceAlt, borderRadius: 10, border: `1px solid ${C.borderLight}`, display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "10px 12px", borderBottom: `1px solid ${C.borderLight}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 5 }}><div style={{ width: 7, height: 7, borderRadius: "50%", background: col.c }} /><span style={{ fontSize: 12, fontWeight: 600 }}>{col.label}</span><span style={{ fontSize: 10, color: C.textTer, fontWeight: 600 }}>{items.length}</span></div>
              <span style={{ fontSize: 10, fontWeight: 600, color: C.textTer }}>{fmtFull(val)}</span>
            </div>
            <div style={{ padding: 6, flex: 1, display: "flex", flexDirection: "column", gap: 6, minHeight: 80 }}>
              {items.map(l => (
                <div key={l.id} draggable onDragStart={()=>setDrag(l.id)} onDragEnd={()=>setDrag(null)}
                  style={{ background: C.surface, borderRadius: 8, padding: "10px 12px", border: `1px solid ${C.borderLight}`, cursor: "grab", transition: "box-shadow 0.12s" }}
                  onMouseEnter={e=>e.currentTarget.style.boxShadow="0 3px 10px rgba(0,0,0,0.06)"} onMouseLeave={e=>e.currentTarget.style.boxShadow="none"}>
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 3, cursor: "pointer" }} onClick={()=>openDetail("lead",l.id)}>{l.name}</div>
                  <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 5, letterSpacing: "-0.02em" }}>{fmtFull(l.deal_value)}</div>
                  <div style={{ fontSize: 11, color: C.textSec, marginBottom: 4, lineHeight: 1.3 }}>{l.next_action}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", gap: 3, alignItems: "center" }}>
                      <Badge color={C.textTer}>{l.source}</Badge>
                      {(l.activity||[]).length > 0 && <span style={{ fontSize: 10, color: C.textTer }}><Ic name="msg" size={9} style={{marginRight:1}}/>{l.activity.length}</span>}
                    </div>
                    <button onClick={()=>delLead(l.id)} style={{ background: "none", border: "none", cursor: "pointer", padding: 1, color: C.borderLight, display: "flex" }}
                      onMouseEnter={e=>e.currentTarget.style.color=C.red} onMouseLeave={e=>e.currentTarget.style.color=C.borderLight}><Ic name="trash" size={11} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>);
        })}
      </div>
    </div>);
  }

  // ── CONTENT ────────────────────────────────────────────────
  function PageContent() {
    const cols = [{id:"idea",label:"Ideas",emoji:"💡"},{id:"draft",label:"Drafts",emoji:"✏️"},{id:"ready",label:"Ready",emoji:"🚀"},{id:"posted",label:"Posted",emoji:"✅"}];
    const platformC = { linkedin: "#0A66C2", twitter: "#1DA1F2", instagram: "#E4405F", youtube: "#FF0000", blog: C.textSec };
    return (<div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>Content Pipeline</h1>
        <button onClick={()=>setModal("content")} style={S.btnPrimary}><span style={{ display: "flex", alignItems: "center", gap: 4 }}><Ic name="plus" size={13} /> New Content</span></button>
      </div>
      <div className="cowos-kanban" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
        {cols.map(col => (
          <div key={col.id} style={{ background: C.surfaceAlt, borderRadius: 10, border: `1px solid ${C.borderLight}` }}>
            <div style={{ padding: "10px 12px", borderBottom: `1px solid ${C.borderLight}`, display: "flex", alignItems: "center", gap: 5 }}>
              <span style={{ fontSize: 13 }}>{col.emoji}</span><span style={{ fontSize: 12, fontWeight: 600 }}>{col.label}</span><span style={{ fontSize: 10, color: C.textTer, fontWeight: 600 }}>{content.filter(c=>c.status===col.id).length}</span>
            </div>
            <div style={{ padding: 6, display: "flex", flexDirection: "column", gap: 6, minHeight: 60 }}>
              {content.filter(c=>c.status===col.id).map(item => (
                <div key={item.id} style={{ background: C.surface, borderRadius: 7, padding: "9px 11px", border: `1px solid ${C.borderLight}`, cursor: "pointer", transition: "box-shadow 0.1s" }}
                  onMouseEnter={e=>e.currentTarget.style.boxShadow="0 1px 4px rgba(0,0,0,0.05)"} onMouseLeave={e=>e.currentTarget.style.boxShadow="none"}>
                  <div onClick={()=>openDetail("content",item.id)} style={{ fontSize: 12, fontWeight: 500, marginBottom: 6, lineHeight: 1.4 }}>{item.idea}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", gap: 3 }}><Badge color={platformC[item.platform]||C.textTer}>{item.platform}</Badge><Badge color={C.textTer}>{item.type}</Badge></div>
                    <div style={{ display: "flex", gap: 3 }}>
                      <button onClick={()=>cycleContent(item.id)} style={{ background: "none", border: "none", cursor: "pointer", padding: 1, color: C.textTer, display: "flex" }} title="Advance"><Ic name="chevronR" size={12} /></button>
                      <button onClick={()=>delContent(item.id)} style={{ background: "none", border: "none", cursor: "pointer", padding: 1, color: C.borderLight, display: "flex" }}
                        onMouseEnter={e=>e.currentTarget.style.color=C.red} onMouseLeave={e=>e.currentTarget.style.color=C.borderLight}><Ic name="trash" size={11} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>);
  }

  // ── KPIs ───────────────────────────────────────────────────
  function PageKPIs() {
    return (<div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>KPI Tracker</h1>
        <button onClick={()=>setModal("kpi")} style={S.btnPrimary}><span style={{ display: "flex", alignItems: "center", gap: 4 }}><Ic name="plus" size={13} /> Log Week</span></button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 18 }}>
        {[["Revenue","revenue",C.green],["Leads","leads",C.blue],["Content Posted","content_posted",C.purple],["Deals Closed","deals_closed",C.amber]].map(([label,key,color]) => (
          <div key={key} style={{ background: C.surface, border: `1px solid ${C.borderLight}`, borderRadius: 10, padding: "14px 16px" }}>
            <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 10 }}>{label}</div>
            <BarChart data={kpis} dataKey={key} color={color} />
          </div>
        ))}
      </div>
      <div style={{ background: C.surface, border: `1px solid ${C.borderLight}`, borderRadius: 10, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, fontFamily: font }}>
          <thead><tr style={{ borderBottom: `1px solid ${C.borderLight}` }}>
            {["Week","Revenue","Leads","Content","Deals"].map(h => <th key={h} style={{ padding: "9px 16px", textAlign: "left", fontSize: 10, fontWeight: 600, color: C.textTer, textTransform: "uppercase", letterSpacing: "0.06em" }}>{h}</th>)}
          </tr></thead>
          <tbody>{kpis.map(k => (
            <tr key={k.id} style={{ borderBottom: `1px solid ${C.borderLight}` }}>
              <td style={{ padding: "9px 16px", fontWeight: 600 }}>{k.week}</td>
              <td style={{ padding: "9px 16px", color: C.green, fontWeight: 600 }}>{fmtFull(k.revenue)}</td>
              <td style={{ padding: "9px 16px" }}>{k.leads}</td>
              <td style={{ padding: "9px 16px" }}>{k.content_posted}</td>
              <td style={{ padding: "9px 16px" }}>{k.deals_closed}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>);
  }

  // ── FINANCE ────────────────────────────────────────────────
  function PageFinance() {
    const pendIn = finance.filter(f=>f.type==="income"&&f.status==="pending").reduce((s,f)=>s+f.amount,0);
    const pendOut = finance.filter(f=>f.type==="expense"&&f.status==="pending").reduce((s,f)=>s+f.amount,0);
    const tbl = (type, color, label) => {
      const rows = finance.filter(f => f.type === type);
      return (<div style={{ background: C.surface, border: `1px solid ${C.borderLight}`, borderRadius: 10, overflow: "hidden", marginBottom: 14 }}>
        <div style={{ padding: "10px 16px", borderBottom: `1px solid ${C.borderLight}`, fontSize: 13, fontWeight: 600, color }}>{label}</div>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, fontFamily: font }}>
          <thead><tr style={{ borderBottom: `1px solid ${C.borderLight}` }}>
            {["Description","Category","Amount","Status","Date",""].map(h => <th key={h} style={{ padding: "7px 16px", textAlign: "left", fontSize: 10, fontWeight: 600, color: C.textTer, textTransform: "uppercase", letterSpacing: "0.06em" }}>{h}</th>)}
          </tr></thead>
          <tbody>{rows.map(f => (
            <tr key={f.id} style={{ borderBottom: `1px solid ${C.borderLight}` }}>
              <td style={{ padding: "9px 16px", fontWeight: 500 }}>{f.desc}</td>
              <td style={{ padding: "9px 16px" }}><Badge color={C.textTer}>{f.cat}</Badge></td>
              <td style={{ padding: "9px 16px", fontWeight: 600, color }}>{fmtFull(f.amount)}</td>
              <td style={{ padding: "9px 16px" }}><span onClick={()=>{setFinance(p=>p.map(x=>x.id===f.id?{...x,status:x.status==="paid"?"pending":"paid"}:x));toast(f.status==="paid"?"Marked as pending":"Marked as paid");}} style={{ cursor: "pointer" }}><Badge color={f.status==="paid"?C.green:C.amber} bg={f.status==="paid"?C.greenLight:C.amberLight}>{f.status}</Badge></span></td>
              <td style={{ padding: "9px 16px", color: C.textTer }}>{f.date}</td>
              <td style={{ padding: "9px 16px" }}><button onClick={()=>delFinance(f.id)} style={{ background: "none", border: "none", cursor: "pointer", color: C.borderLight, display: "flex" }}
                onMouseEnter={e=>e.currentTarget.style.color=C.red} onMouseLeave={e=>e.currentTarget.style.color=C.borderLight}><Ic name="trash" size={12} /></button></td>
            </tr>
          ))}</tbody>
        </table>
      </div>);
    };
    return (<div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>Finance</h1>
        <div style={{ display: "flex", gap: 5 }}>
          <button onClick={() => {
            const rows = [["Type","Description","Amount","Status","Date","Category"].join(","),
              ...finance.map(f => [f.type,f.desc,f.amount,f.status,f.date,f.cat].map(v=>`"${v}"`).join(","))];
            const blob = new Blob([rows.join("\n")], { type: "text/csv" });
            const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "cowos-finance.csv"; a.click(); toast("Finance exported");
          }} style={{ ...S.btnGhost, padding: "5px 10px", fontSize: 11, display: "flex", alignItems: "center", gap: 3 }}><Ic name="download" size={12} /> CSV</button>
          <button onClick={()=>setModal("finance")} style={S.btnPrimary}><span style={{ display: "flex", alignItems: "center", gap: 4 }}><Ic name="plus" size={13} /> Add Entry</span></button>
        </div>
      </div>
      <div style={{ display: "flex", gap: 10, marginBottom: 18, flexWrap: "wrap" }}>
        <Metric label="Total Income" value={fmtFull(totalIn)} sub={`${fmtFull(pendIn)} pending`} />
        <Metric label="Total Expenses" value={fmtFull(totalOut)} sub={`${fmtFull(pendOut)} pending`} />
        <Metric label="Net" value={fmtFull(totalIn-totalOut)} sub={totalIn-totalOut>=0?"Positive":"Negative"} />
      </div>
      {tbl("income", C.green, "Income")}
      {tbl("expense", C.red, "Expenses")}
    </div>);
  }

  // ── SETTINGS ───────────────────────────────────────────────
  function PageSettings() {
    const [ws, setWs] = useState({ name: "COWOS", tagline: "CEO Operating Web OS" });
    const [usr, setUsr] = useState({ name: "Rocky", email: "rocky@tacticsgroup.co", phone: "+971 50 000 0000" });
    const [integrations, setIntegrations] = useState({ claude: { connected: false, key: "" }, slack: { connected: false, key: "" }, hubspot: { connected: false, key: "" } });
    const [showKey, setShowKey] = useState(null);
    const cardStyle = { background: C.surface, border: `1px solid ${C.borderLight}`, borderRadius: 10, padding: "18px 20px", marginBottom: 14 };
    const sectionTitle = { fontSize: 14, fontWeight: 600, color: C.text, marginBottom: 14, display: "flex", alignItems: "center", gap: 8 };
    const Toggle = ({ on, onToggle, label }) => (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 0" }}>
        <span style={{ fontSize: 13, color: C.text }}>{label}</span>
        <button onClick={onToggle} style={{ width: 36, height: 20, borderRadius: 10, border: "none", background: on ? C.blue : C.border, cursor: "pointer", position: "relative", transition: "background 0.15s" }}>
          <div style={{ width: 16, height: 16, borderRadius: "50%", background: "#fff", position: "absolute", top: 2, left: on ? 18 : 2, transition: "left 0.15s", boxShadow: "0 1px 3px rgba(0,0,0,0.15)" }} />
        </button>
      </div>
    );

    return (<div style={{ maxWidth: 640 }}>
      <h1 style={{ fontSize: 20, fontWeight: 700, margin: "0 0 20px" }}>Settings</h1>

      {/* Workspace */}
      <div style={cardStyle}>
        <div style={sectionTitle}><Ic name="grid" size={15} /> Workspace</div>
        <Row2>
          <Field label="App Name"><input style={S.input} value={ws.name} onChange={e=>setWs({...ws,name:e.target.value})} /></Field>
          <Field label="Tagline"><input style={S.input} value={ws.tagline} onChange={e=>setWs({...ws,tagline:e.target.value})} /></Field>
        </Row2>
      </div>

      {/* User Profile */}
      <div style={cardStyle}>
        <div style={sectionTitle}><Ic name="user" size={15} /> User Profile</div>
        <Row2>
          <Field label="Name"><input style={S.input} value={usr.name} onChange={e=>setUsr({...usr,name:e.target.value})} /></Field>
          <Field label="Email"><input style={S.input} value={usr.email} onChange={e=>setUsr({...usr,email:e.target.value})} /></Field>
        </Row2>
        <Field label="Phone"><input style={S.input} value={usr.phone} onChange={e=>setUsr({...usr,phone:e.target.value})} /></Field>
      </div>

      {/* Team */}
      <div style={cardStyle}>
        <div style={sectionTitle}><Ic name="crm" size={15} /> Team Members</div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {TEAM.map(u => (
            <div key={u.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 14px", background: C.surfaceAlt, borderRadius: 8, border: `1px solid ${C.borderLight}` }}>
              <Avatar userId={u.id} size={24} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{u.name}</div>
                <div style={{ fontSize: 11, color: C.textTer }}>{tasks.filter(t => t.assigned_to === u.id && t.status !== "done").length} active tasks</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Notification Settings */}
      <div style={cardStyle}>
        <div style={sectionTitle}><Ic name="bell" size={15} /> Notification Settings</div>
        <Toggle label="Browser Push Notifications" on={notifSettings.browser} onToggle={()=>setNotifSettings(p=>({...p,browser:!p.browser}))} />
        <Toggle label="Sound Alerts" on={notifSettings.sound} onToggle={()=>setNotifSettings(p=>({...p,sound:!p.sound}))} />
        <Toggle label="Email Notifications" on={notifSettings.email} onToggle={()=>setNotifSettings(p=>({...p,email:!p.email}))} />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 0" }}>
          <span style={{ fontSize: 13, color: C.text }}>Check Frequency</span>
          <select style={{ ...S.select, width: "auto" }} value={notifSettings.frequency} onChange={e=>setNotifSettings(p=>({...p,frequency:e.target.value}))}>
            <option value="realtime">Real-time</option>
            <option value="5min">Every 5 minutes</option>
            <option value="15min">Every 15 minutes</option>
            <option value="hourly">Hourly</option>
          </select>
        </div>
        {notifSettings.browser && typeof Notification !== "undefined" && Notification.permission !== "granted" && (
          <button onClick={() => Notification.requestPermission().then(p => { if (p === "granted") toast("Browser notifications enabled"); })}
            style={{ ...S.btnPrimary, marginTop: 8, fontSize: 11 }}>Enable Browser Notifications</button>
        )}
      </div>

      {/* Preferences */}
      <div style={cardStyle}>
        <div style={sectionTitle}><Ic name="gear" size={15} /> Preferences</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 0" }}>
          <span style={{ fontSize: 13, color: C.text }}>Default Task View</span>
          <select style={{ ...S.select, width: "auto" }} value={taskMode} onChange={e=>setTaskMode(e.target.value)}>
            <option value="list">List</option><option value="kanban">Kanban</option><option value="table">Table</option>
          </select>
        </div>
      </div>

      {/* Integrations — Clickable with API key inputs */}
      <div style={cardStyle}>
        <div style={sectionTitle}><Ic name="link" size={15} /> Integrations</div>
        {[
          { key: "claude", name: "Claude AI", desc: "AI assistant for task prioritization and updates", color: C.purple, hasChat: true },
          { key: "slack", name: "Slack", desc: "Send notifications to Slack channels", color: "#E01E5A" },
          { key: "hubspot", name: "HubSpot", desc: "Sync CRM leads and contacts", color: "#FF7A59" },
        ].map(int => {
          const conn = integrations[int.key];
          return (
            <div key={int.key} style={{ padding: "12px 14px", background: C.surfaceAlt, borderRadius: 8, border: `1px solid ${C.borderLight}`, marginBottom: 8 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{int.name}</div>
                  <div style={{ fontSize: 11, color: C.textTer }}>{int.desc}</div>
                </div>
                <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                  {int.hasChat && conn.key && (
                    <button onClick={() => setAiOpen(true)} style={{ ...S.btnPrimary, padding: "4px 10px", fontSize: 11, background: int.color }}>Open Chat</button>
                  )}
                  <Badge color={conn.connected ? C.green : C.textTer} bg={conn.connected ? C.greenLight : C.surfaceAlt}>
                    {conn.connected ? "Connected" : "Not connected"}
                  </Badge>
                </div>
              </div>
              {showKey === int.key ? (
                <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
                  <input style={{ ...S.input, flex: 1, fontSize: 12 }} type="password" placeholder={`Enter ${int.name} API key...`}
                    value={conn.key} onChange={e => setIntegrations(p => ({...p, [int.key]: {...p[int.key], key: e.target.value}}))} />
                  <button onClick={() => {
                    if (conn.key.trim()) {
                      setIntegrations(p => ({...p, [int.key]: {...p[int.key], connected: true}}));
                      toast(`${int.name} connected`);
                      if (int.key === "claude") setAiKey(conn.key);
                    }
                    setShowKey(null);
                  }} style={{ ...S.btnPrimary, padding: "5px 12px", fontSize: 11 }}>Save</button>
                  <button onClick={() => setShowKey(null)} style={{ ...S.btnGhost, padding: "5px 10px", fontSize: 11 }}>Cancel</button>
                </div>
              ) : (
                <button onClick={() => setShowKey(int.key)} style={{ ...S.btnGhost, padding: "4px 10px", fontSize: 11, marginTop: 4 }}>
                  {conn.connected ? "Update API Key" : "Connect →"}
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Data Export */}
      <div style={cardStyle}>
        <div style={sectionTitle}><Ic name="download" size={15} /> Data Export</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button onClick={() => {
            const rows = [["Title","Status","Priority","Due","Project","Assigned"].join(","),
              ...tasks.map(t => [t.title,t.status,t.priority,t.due,proj(t.project_id)?.name||"",getUser(t.assigned_to)?.name||""].map(v=>`"${v}"`).join(","))];
            const blob = new Blob([rows.join("\n")], { type: "text/csv" });
            const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "cowos-tasks.csv"; a.click(); toast("Tasks exported");
          }} style={S.btnGhost}>Tasks CSV</button>
          <button onClick={() => {
            const rows = [["Type","Description","Amount","Status","Date","Category"].join(","),
              ...finance.map(f => [f.type,f.desc,f.amount,f.status,f.date,f.cat].map(v=>`"${v}"`).join(","))];
            const blob = new Blob([rows.join("\n")], { type: "text/csv" });
            const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "cowos-finance.csv"; a.click(); toast("Finance exported");
          }} style={S.btnGhost}>Finance CSV</button>
          <button onClick={() => {
            const rows = [["Name","Source","Deal Value","Status","Next Action","Notes"].join(","),
              ...leads.map(l => [l.name,l.source,l.deal_value,l.status,l.next_action,l.notes].map(v=>`"${v}"`).join(","))];
            const blob = new Blob([rows.join("\n")], { type: "text/csv" });
            const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "cowos-crm.csv"; a.click(); toast("CRM exported");
          }} style={S.btnGhost}>CRM CSV</button>
        </div>
      </div>
    </div>);
  }

  // ═══════════════════════════════════════════════════════════
  // DETAIL PANELS (slide-out)
  // ═══════════════════════════════════════════════════════════
  const detailPanelStyle = { position: "fixed", top: 0, right: 0, width: "min(480px, 90vw)", height: "100vh", background: C.surface, boxShadow: "-8px 0 30px rgba(0,0,0,0.08)", zIndex: 998, display: "flex", flexDirection: "column", overflow: "hidden", borderLeft: `1px solid ${C.border}` };
  const detailHeader = { display: "flex", alignItems: "center", gap: 10, padding: "14px 18px", borderBottom: `1px solid ${C.borderLight}`, flexShrink: 0 };
  const detailBody = { flex: 1, overflow: "auto", padding: "16px 18px" };
  const detailSection = { marginBottom: 18 };
  const detailLabel = { fontSize: 11, fontWeight: 600, color: C.textTer, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6, display: "flex", alignItems: "center", gap: 5 };

  function DetailBackdrop() {
    if (!detail) return null;
    return <div onClick={closeDetail} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.15)", zIndex: 997 }} />;
  }

  function TaskDetail() {
    const t = tasks.find(x => x.id === detail?.id);
    if (!t) return null;
    const p = proj(t.project_id);
    const [newCk, setNewCk] = useState("");
    const [newComment, setNewComment] = useState("");
    const [editTitle, setEditTitle] = useState(false);
    const [titleVal, setTitleVal] = useState(t.title);
    const [descVal, setDescVal] = useState(t.description || "");
    const ckDone = (t.checklist||[]).filter(c=>c.done).length;
    const ckTotal = (t.checklist||[]).length;
    const statusColor = t.status === "done" ? C.green : t.status === "doing" ? C.blue : C.textTer;

    return (<div style={detailPanelStyle}>
      <div style={detailHeader}>
        <button onClick={closeDetail} style={{ background: "none", border: "none", cursor: "pointer", color: C.textTer, display: "flex", padding: 2 }}><Ic name="arrowL" size={16} /></button>
        <span style={{ fontSize: 14, fontWeight: 600, flex: 1 }}>Task Detail</span>
        <button onClick={() => { delTask(t.id); closeDetail(); }} style={{ background: "none", border: "none", cursor: "pointer", color: C.textTer, display: "flex", padding: 2 }}
          onMouseEnter={e=>e.currentTarget.style.color=C.red} onMouseLeave={e=>e.currentTarget.style.color=C.textTer}><Ic name="trash" size={15} /></button>
      </div>
      <div style={detailBody}>
        {/* Title */}
        <div style={{ marginBottom: 14 }}>
          {editTitle ? (
            <input style={{...S.input, fontSize: 16, fontWeight: 600, padding: "6px 8px"}} value={titleVal} onChange={e=>setTitleVal(e.target.value)} autoFocus
              onBlur={() => { updateTask(t.id, { title: titleVal }); setEditTitle(false); }}
              onKeyDown={e => { if (e.key === "Enter") { updateTask(t.id, { title: titleVal }); setEditTitle(false); } }} />
          ) : (
            <div onClick={() => setEditTitle(true)} style={{ fontSize: 16, fontWeight: 600, color: C.text, cursor: "pointer", padding: "6px 0", borderBottom: `1px dashed transparent`, transition: "border 0.1s" }}
              onMouseEnter={e=>e.currentTarget.style.borderBottomColor=C.border} onMouseLeave={e=>e.currentTarget.style.borderBottomColor="transparent"}>{t.title}</div>
          )}
        </div>

        {/* Meta row */}
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
          <button onClick={() => cycleStatus(t.id)} style={{ ...S.btnGhost, padding: "4px 10px", fontSize: 11, color: statusColor, borderColor: statusColor, display: "flex", alignItems: "center", gap: 4 }}>
            <Ic name={t.status === "done" ? "check" : t.status === "doing" ? "loader" : "circle"} size={12} /> {t.status}
          </button>
          <Badge color={priorityMap[t.priority].c} bg={priorityMap[t.priority].bg}>{t.priority}</Badge>
          {t.effort === "deep" && <Badge color={C.purple} bg={C.purpleLight}>Deep Work</Badge>}
          <Badge color={C.textTer}>{t.impact} impact</Badge>
          <Badge color={C.textTer}>{t.energy} energy</Badge>
        </div>

        {/* Project + Due */}
        <div style={{ display: "flex", gap: 16, marginBottom: 16, fontSize: 12 }}>
          {p && <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <Ic name="projects" size={13} style={{ color: typeColorMap[p.type] }} />
            <span style={{ color: typeColorMap[p.type], fontWeight: 500, cursor: "pointer" }} onClick={() => { closeDetail(); setTimeout(() => openDetail("project", p.id), 50); }}>{p.name}</span>
          </div>}
          <div style={{ display: "flex", alignItems: "center", gap: 5, color: C.textSec }}>
            <Ic name="calendar" size={13} /> <span>{t.due}</span>
          </div>
          <button onClick={() => toggleToday(t.id)} style={{ display: "flex", alignItems: "center", gap: 4, background: "none", border: "none", cursor: "pointer", fontSize: 12, color: t.today ? C.amber : C.textTer, fontWeight: 500 }}>
            <Ic name="zap" size={12} /> {t.today ? "In Today" : "Add to Today"}
          </button>
        </div>

        {/* Assigned To */}
        <div style={detailSection}>
          <div style={detailLabel}><Ic name="user" size={12} /> Assigned To</div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {t.assigned_to && <Avatar userId={t.assigned_to} size={24} />}
            <select style={{ ...S.select, width: "auto", flex: 1 }} value={t.assigned_to||""} onChange={e => { updateTask(t.id, { assigned_to: e.target.value }); toast(`Assigned to ${getUser(e.target.value)?.name}`); }}>
              <option value="">Unassigned</option>
              {TEAM.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
            </select>
          </div>
        </div>
        <div style={detailSection}>
          <div style={detailLabel}><Ic name="edit" size={12} /> Description</div>
          <textarea style={{ ...S.input, minHeight: 64, resize: "vertical" }} value={descVal}
            onChange={e => setDescVal(e.target.value)}
            onBlur={() => updateTask(t.id, { description: descVal })}
            placeholder="Add task details, context, or links..." />
        </div>

        {/* Checklist */}
        <div style={detailSection}>
          <div style={detailLabel}>
            <Ic name="listCheck" size={12} /> Checklist
            {ckTotal > 0 && <span style={{ fontWeight: 700, color: ckDone === ckTotal ? C.green : C.textSec, fontSize: 11 }}>{ckDone}/{ckTotal}</span>}
          </div>
          {ckTotal > 0 && <div style={{ height: 3, background: C.borderLight, borderRadius: 2, marginBottom: 8, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${ckTotal > 0 ? (ckDone/ckTotal)*100 : 0}%`, background: ckDone === ckTotal ? C.green : C.blue, borderRadius: 2, transition: "width 0.2s" }} />
          </div>}
          {(t.checklist||[]).map(ck => (
            <div key={ck.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 0", borderBottom: `1px solid ${C.borderLight}` }}>
              <button onClick={() => toggleChecklistItem(t.id, ck.id)} style={{ background: "none", border: "none", cursor: "pointer", color: ck.done ? C.green : C.textTer, display: "flex", padding: 0, flexShrink: 0 }}>
                <Ic name={ck.done ? "check" : "circle"} size={14} />
              </button>
              <span style={{ fontSize: 13, color: ck.done ? C.textTer : C.text, textDecoration: ck.done ? "line-through" : "none", flex: 1 }}>{ck.text}</span>
              <button onClick={() => delChecklistItem(t.id, ck.id)} style={{ background: "none", border: "none", cursor: "pointer", color: C.borderLight, display: "flex", padding: 1 }}
                onMouseEnter={e=>e.currentTarget.style.color=C.red} onMouseLeave={e=>e.currentTarget.style.color=C.borderLight}><Ic name="x" size={12} /></button>
            </div>
          ))}
          <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
            <input style={{ ...S.input, flex: 1 }} placeholder="Add checklist item..." value={newCk} onChange={e=>setNewCk(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter") { addChecklistItem(t.id, newCk); setNewCk(""); } }} />
            <button onClick={() => { addChecklistItem(t.id, newCk); setNewCk(""); }} style={{ ...S.btnPrimary, padding: "6px 12px", fontSize: 11 }}>Add</button>
          </div>
        </div>

        {/* Activity / Comments */}
        <div style={detailSection}>
          <div style={detailLabel}><Ic name="msg" size={12} /> Activity</div>
          {(t.comments||[]).length === 0 && <div style={{ fontSize: 12, color: C.textTer, marginBottom: 8 }}>No activity yet.</div>}
          {(t.comments||[]).map(cm => (
            <div key={cm.id} style={{ padding: "8px 0", borderBottom: `1px solid ${C.borderLight}` }}>
              <div style={{ fontSize: 12, color: C.text, lineHeight: 1.4 }}>{cm.text}</div>
              <div style={{ fontSize: 10, color: C.textTer, marginTop: 3 }}>{new Date(cm.time).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}</div>
            </div>
          ))}
          <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
            <input style={{ ...S.input, flex: 1 }} placeholder="Add a note..." value={newComment} onChange={e=>setNewComment(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter") { addComment(t.id, newComment); setNewComment(""); } }} />
            <button onClick={() => { addComment(t.id, newComment); setNewComment(""); }} style={{ ...S.btnPrimary, padding: "6px 12px", fontSize: 11 }}>Post</button>
          </div>
        </div>
      </div>
    </div>);
  }

  function ProjectDetail() {
    const p = projects.find(x => x.id === detail?.id);
    if (!p) return null;
    const pt = tasks.filter(t => t.project_id === p.id);
    const d = pt.filter(t => t.status === "done").length;
    const pct = projectProgress(p.id);
    const tc = typeColorMap[p.type];
    const projContent = content.filter(c => c.project_id === p.id);
    const [editName, setEditName] = useState(false);
    const [nameVal, setNameVal] = useState(p.name);
    const [descVal, setDescVal] = useState(p.description || "");
    const [editing, setEditing] = useState(false);

    return (<div style={detailPanelStyle}>
      <div style={detailHeader}>
        <button onClick={closeDetail} style={{ background: "none", border: "none", cursor: "pointer", color: C.textTer, display: "flex", padding: 2 }}><Ic name="arrowL" size={16} /></button>
        <div style={{ width: 24, height: 24, borderRadius: 6, background: `${tc}10`, display: "flex", alignItems: "center", justifyContent: "center" }}><Ic name="projects" size={12} style={{ color: tc }} /></div>
        <span style={{ fontSize: 14, fontWeight: 600, flex: 1 }}>
          {editName ? <input style={{...S.input, fontSize: 14, fontWeight: 600, padding: "2px 6px"}} value={nameVal} onChange={e=>setNameVal(e.target.value)} autoFocus
            onBlur={()=>{updateProject(p.id,{name:nameVal});setEditName(false);}}
            onKeyDown={e=>{if(e.key==="Enter"){updateProject(p.id,{name:nameVal});setEditName(false);}}} />
          : <span onClick={()=>setEditName(true)} style={{ cursor: "pointer" }}>{p.name}</span>}
        </span>
        <button onClick={()=>setEditing(!editing)} style={{ background: "none", border: "none", cursor: "pointer", color: editing ? C.blue : C.textTer, display: "flex", padding: 2 }} title="Toggle edit"><Ic name="edit" size={14} /></button>
      </div>
      <div style={detailBody}>
        {/* Meta — editable when editing mode */}
        {editing ? (
          <div style={{ ...detailSection }}>
            <Row2>
              <Field label="Type"><select style={S.select} value={p.type} onChange={e=>updateProject(p.id,{type:e.target.value})}><option value="client">Client</option><option value="internal">Internal</option><option value="venture">Venture</option><option value="learning">Learning</option></select></Field>
              <Field label="Status"><select style={S.select} value={p.status} onChange={e=>updateProject(p.id,{status:e.target.value})}><option value="planning">Planning</option><option value="active">Active</option><option value="paused">Paused</option><option value="completed">Completed</option></select></Field>
            </Row2>
            <Row2>
              <Field label="Priority"><select style={S.select} value={p.priority} onChange={e=>updateProject(p.id,{priority:e.target.value})}><option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option></select></Field>
              <Field label="Revenue Impact ($)"><input style={S.input} type="number" value={p.revenue_impact} onChange={e=>updateProject(p.id,{revenue_impact:+e.target.value})} /></Field>
            </Row2>
            <Field label="Deadline"><input style={S.input} type="date" value={p.deadline||""} onChange={e=>updateProject(p.id,{deadline:e.target.value})} /></Field>
          </div>
        ) : (
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
            <Badge color={tc}>{p.type}</Badge>
            <Badge color={priorityMap[p.priority].c} bg={priorityMap[p.priority].bg}>{p.priority}</Badge>
            <Badge color={p.status==="active"?C.green:C.textTer}>{p.status}</Badge>
            {p.revenue_impact > 0 && <Badge color={C.green} bg={C.greenLight}>{fmtFull(p.revenue_impact)}</Badge>}
            {p.deadline && <span style={{ fontSize: 12, color: C.textSec, display: "flex", alignItems: "center", gap: 4 }}><Ic name="calendar" size={12} /> Due {p.deadline}</span>}
          </div>
        )}

        {/* Assigned */}
        <div style={detailSection}>
          <div style={detailLabel}><Ic name="user" size={12} /> Team</div>
          <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
            <AvatarStack userIds={p.assigned_to} size={24} />
            <span style={{ fontSize: 12, color: C.textSec }}>{(p.assigned_to||[]).map(id=>getUser(id)?.name).filter(Boolean).join(", ")}</span>
          </div>
        </div>

        {/* Description */}
        <div style={detailSection}>
          <div style={detailLabel}><Ic name="edit" size={12} /> Description</div>
          <textarea style={{ ...S.input, minHeight: 64, resize: "vertical" }} value={descVal}
            onChange={e => setDescVal(e.target.value)}
            onBlur={() => updateProject(p.id, { description: descVal })}
            placeholder="Project description..." />
        </div>

        {/* Progress */}
        <div style={{ ...detailSection }}>
          <div style={detailLabel}>Progress</div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ flex: 1, height: 6, background: C.borderLight, borderRadius: 3, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${pct}%`, background: tc, borderRadius: 3, transition: "width 0.25s" }} />
            </div>
            <span style={{ fontSize: 13, fontWeight: 700, color: C.text }}>{pct}%</span>
          </div>
          <div style={{ fontSize: 12, color: C.textSec, marginTop: 4 }}>{d} of {pt.length} tasks completed</div>
        </div>

        {/* Tasks */}
        <div style={detailSection}>
          <div style={detailLabel}><Ic name="tasks" size={12} /> Tasks ({pt.length})</div>
          <div style={{ background: C.surfaceAlt, borderRadius: 8, overflow: "hidden", border: `1px solid ${C.borderLight}` }}>
            {pt.length === 0 ? <Empty text="No tasks linked." /> : pt.map(t => (
              <div key={t.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", borderBottom: `1px solid ${C.borderLight}`, cursor: "pointer" }}
                onClick={() => { closeDetail(); setTimeout(() => openDetail("task", t.id), 50); }}>
                <Ic name={t.status==="done"?"check":t.status==="doing"?"loader":"circle"} size={14} style={{ color: t.status==="done"?C.green:t.status==="doing"?C.blue:C.textTer }} />
                <span style={{ fontSize: 12, fontWeight: 500, color: t.status==="done"?C.textTer:C.text, textDecoration: t.status==="done"?"line-through":"none", flex: 1 }}>{t.title}</span>
                {t.assigned_to && <Avatar userId={t.assigned_to} size={16} />}
                <Badge color={priorityMap[t.priority].c} bg={priorityMap[t.priority].bg}>{t.priority}</Badge>
              </div>
            ))}
          </div>
        </div>

        {/* Linked Content */}
        {projContent.length > 0 && <div style={detailSection}>
          <div style={detailLabel}><Ic name="content" size={12} /> Content ({projContent.length})</div>
          {projContent.map(c => (
            <div key={c.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 0", borderBottom: `1px solid ${C.borderLight}`, cursor: "pointer" }}
              onClick={() => { closeDetail(); setTimeout(() => openDetail("content", c.id), 50); }}>
              <span style={{ fontSize: 12, flex: 1, color: C.text }}>{c.idea}</span>
              <Badge color={C.textTer}>{c.status}</Badge>
            </div>
          ))}
        </div>}
      </div>
    </div>);
  }

  function LeadDetail() {
    const l = leads.find(x => x.id === detail?.id);
    if (!l) return null;
    const [newActivity, setNewActivity] = useState("");
    const [editAction, setEditAction] = useState(false);
    const [actionVal, setActionVal] = useState(l.next_action);
    const [notesVal, setNotesVal] = useState(l.notes);
    const statusC = { new: C.blue, contacted: C.amber, proposal: C.purple, won: C.green, lost: C.red };
    const statuses = ["new","contacted","proposal","won","lost"];

    return (<div style={detailPanelStyle}>
      <div style={detailHeader}>
        <button onClick={closeDetail} style={{ background: "none", border: "none", cursor: "pointer", color: C.textTer, display: "flex", padding: 2 }}><Ic name="arrowL" size={16} /></button>
        <span style={{ fontSize: 14, fontWeight: 600, flex: 1 }}>{l.name}</span>
        <button onClick={() => { delLead(l.id); closeDetail(); }} style={{ background: "none", border: "none", cursor: "pointer", color: C.textTer, display: "flex", padding: 2 }}
          onMouseEnter={e=>e.currentTarget.style.color=C.red} onMouseLeave={e=>e.currentTarget.style.color=C.textTer}><Ic name="trash" size={15} /></button>
      </div>
      <div style={detailBody}>
        {/* Deal value */}
        <div style={{ fontSize: 28, fontWeight: 700, color: C.text, letterSpacing: "-0.03em", marginBottom: 14 }}>{fmtFull(l.deal_value)}</div>

        {/* Status pipeline */}
        <div style={{ display: "flex", gap: 3, marginBottom: 18 }}>
          {statuses.map(s => (
            <button key={s} onClick={() => moveLeadStatus(l.id, s)}
              style={{ flex: 1, padding: "6px 0", borderRadius: 5, border: `1px solid ${l.status === s ? statusC[s] : C.borderLight}`, background: l.status === s ? `${statusC[s]}12` : "transparent", color: l.status === s ? statusC[s] : C.textTer, fontSize: 10, fontWeight: 600, textTransform: "uppercase", cursor: "pointer", fontFamily: font, transition: "all 0.1s", letterSpacing: "0.03em" }}>
              {s}
            </button>
          ))}
        </div>

        {/* Contact info */}
        {(l.contact_name || l.contact_email) && <div style={detailSection}>
          <div style={detailLabel}><Ic name="crm" size={12} /> Contact</div>
          {l.contact_name && <div style={{ fontSize: 13, fontWeight: 500, color: C.text }}>{l.contact_name}</div>}
          {l.contact_email && <div style={{ fontSize: 12, color: C.blue, marginTop: 2 }}>{l.contact_email}</div>}
        </div>}

        {/* Next action */}
        <div style={detailSection}>
          <div style={detailLabel}>Next Action</div>
          {editAction ? (
            <input style={S.input} value={actionVal} onChange={e=>setActionVal(e.target.value)} autoFocus
              onBlur={() => { updateLead(l.id, { next_action: actionVal }); setEditAction(false); }}
              onKeyDown={e => { if (e.key === "Enter") { updateLead(l.id, { next_action: actionVal }); setEditAction(false); } }} />
          ) : (
            <div onClick={() => setEditAction(true)} style={{ fontSize: 13, color: C.text, padding: "6px 0", cursor: "pointer", borderBottom: "1px dashed transparent", transition: "border 0.1s" }}
              onMouseEnter={e=>e.currentTarget.style.borderBottomColor=C.border} onMouseLeave={e=>e.currentTarget.style.borderBottomColor="transparent"}>
              {l.next_action || "Set next action..."}
            </div>
          )}
        </div>

        {/* Notes */}
        <div style={detailSection}>
          <div style={detailLabel}>Notes</div>
          <textarea style={{ ...S.input, minHeight: 52, resize: "vertical" }} value={notesVal}
            onChange={e => setNotesVal(e.target.value)}
            onBlur={() => updateLead(l.id, { notes: notesVal })}
            placeholder="Deal notes..." />
        </div>

        {/* Source + Owner */}
        <div style={{ display: "flex", gap: 6, marginBottom: 16, alignItems: "center" }}>
          <Badge color={C.textTer}>{l.source}</Badge>
          <span style={{ fontSize: 11, color: C.textTer, margin: "0 4px" }}>·</span>
          <span style={{ fontSize: 11, color: C.textTer }}>Owner:</span>
          <select style={{ ...S.select, width: "auto", padding: "3px 8px", fontSize: 11 }} value={l.assigned_to||"u1"} onChange={e => { updateLead(l.id, { assigned_to: e.target.value }); toast(`Lead assigned to ${getUser(e.target.value)?.name}`); }}>
            {TEAM.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
          </select>
        </div>

        {/* Activity */}
        <div style={detailSection}>
          <div style={detailLabel}><Ic name="msg" size={12} /> Activity Log</div>
          {(l.activity||[]).length === 0 && <div style={{ fontSize: 12, color: C.textTer, marginBottom: 8 }}>No activity logged.</div>}
          {(l.activity||[]).map(a => (
            <div key={a.id} style={{ padding: "8px 0", borderBottom: `1px solid ${C.borderLight}` }}>
              <div style={{ fontSize: 12, color: C.text, lineHeight: 1.4 }}>{a.text}</div>
              <div style={{ fontSize: 10, color: C.textTer, marginTop: 3 }}>{new Date(a.time).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}</div>
            </div>
          ))}
          <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
            <input style={{ ...S.input, flex: 1 }} placeholder="Log activity..." value={newActivity} onChange={e=>setNewActivity(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter") { addLeadActivity(l.id, newActivity); setNewActivity(""); } }} />
            <button onClick={() => { addLeadActivity(l.id, newActivity); setNewActivity(""); }} style={{ ...S.btnPrimary, padding: "6px 12px", fontSize: 11 }}>Log</button>
          </div>
        </div>
      </div>
    </div>);
  }

  function ContentDetail() {
    const c = content.find(x => x.id === detail?.id);
    if (!c) return null;
    const [notesVal, setNotesVal] = useState(c.notes || "");
    const [ideaVal, setIdeaVal] = useState(c.idea);
    const [editIdea, setEditIdea] = useState(false);
    const p = c.project_id ? proj(c.project_id) : null;
    const platformC = { linkedin: "#0A66C2", twitter: "#1DA1F2", instagram: "#E4405F", youtube: "#FF0000", blog: C.textSec };
    const statusFlow = ["idea","draft","ready","posted"];
    const statusEmoji = { idea: "💡", draft: "✏️", ready: "🚀", posted: "✅" };

    return (<div style={detailPanelStyle}>
      <div style={detailHeader}>
        <button onClick={closeDetail} style={{ background: "none", border: "none", cursor: "pointer", color: C.textTer, display: "flex", padding: 2 }}><Ic name="arrowL" size={16} /></button>
        <span style={{ fontSize: 14, fontWeight: 600, flex: 1 }}>Content Detail</span>
        <button onClick={() => { delContent(c.id); closeDetail(); }} style={{ background: "none", border: "none", cursor: "pointer", color: C.textTer, display: "flex", padding: 2 }}
          onMouseEnter={e=>e.currentTarget.style.color=C.red} onMouseLeave={e=>e.currentTarget.style.color=C.textTer}><Ic name="trash" size={15} /></button>
      </div>
      <div style={detailBody}>
        {/* Idea (editable) */}
        <div style={{ marginBottom: 14 }}>
          {editIdea ? (
            <textarea style={{...S.input, fontSize: 15, fontWeight: 600, minHeight: 60, resize: "vertical"}} value={ideaVal} onChange={e=>setIdeaVal(e.target.value)} autoFocus
              onBlur={() => { updateContent(c.id, { idea: ideaVal }); setEditIdea(false); }} />
          ) : (
            <div onClick={() => setEditIdea(true)} style={{ fontSize: 15, fontWeight: 600, color: C.text, cursor: "pointer", lineHeight: 1.4, padding: "4px 0", borderBottom: "1px dashed transparent", transition: "border 0.1s" }}
              onMouseEnter={e=>e.currentTarget.style.borderBottomColor=C.border} onMouseLeave={e=>e.currentTarget.style.borderBottomColor="transparent"}>{c.idea}</div>
          )}
        </div>

        {/* Status flow */}
        <div style={{ display: "flex", gap: 3, marginBottom: 18 }}>
          {statusFlow.map(s => (
            <button key={s} onClick={() => updateContent(c.id, { status: s })}
              style={{ flex: 1, padding: "7px 0", borderRadius: 5, border: `1px solid ${c.status === s ? C.blue : C.borderLight}`, background: c.status === s ? C.blueLight : "transparent", color: c.status === s ? C.blue : C.textTer, fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: font, transition: "all 0.1s", display: "flex", alignItems: "center", justifyContent: "center", gap: 3 }}>
              <span style={{ fontSize: 12 }}>{statusEmoji[s]}</span> {s}
            </button>
          ))}
        </div>

        {/* Meta */}
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
          <Badge color={platformC[c.platform] || C.textTer}>{c.platform}</Badge>
          <Badge color={C.textTer}>{c.type}</Badge>
          {p && <span style={{ fontSize: 12, color: typeColorMap[p.type], fontWeight: 500, display: "flex", alignItems: "center", gap: 4, cursor: "pointer" }}
            onClick={() => { closeDetail(); setTimeout(() => openDetail("project", p.id), 50); }}>
            <Ic name="link" size={11} /> {p.name}
          </span>}
        </div>

        {/* Platform selector */}
        <div style={detailSection}>
          <div style={detailLabel}>Platform</div>
          <select style={S.select} value={c.platform} onChange={e=>updateContent(c.id, { platform: e.target.value })}>
            <option value="linkedin">LinkedIn</option><option value="twitter">Twitter/X</option><option value="instagram">Instagram</option><option value="youtube">YouTube</option><option value="blog">Blog</option>
          </select>
        </div>

        {/* Format */}
        <div style={detailSection}>
          <div style={detailLabel}>Format</div>
          <select style={S.select} value={c.type} onChange={e=>updateContent(c.id, { type: e.target.value })}>
            <option value="post">Post</option><option value="thread">Thread</option><option value="article">Article</option><option value="video">Video</option><option value="carousel">Carousel</option><option value="infographic">Infographic</option>
          </select>
        </div>

        {/* Assigned + Project */}
        <Row2>
          <div style={detailSection}>
            <div style={detailLabel}><Ic name="user" size={12} /> Assigned To</div>
            <select style={S.select} value={c.assigned_to||""} onChange={e => { updateContent(c.id, { assigned_to: e.target.value }); toast(`Content assigned to ${getUser(e.target.value)?.name||"nobody"}`); }}>
              <option value="">Unassigned</option>
              {TEAM.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
            </select>
          </div>
          <div style={detailSection}>
            <div style={detailLabel}><Ic name="projects" size={12} /> Linked Project</div>
            <select style={S.select} value={c.project_id||""} onChange={e => updateContent(c.id, { project_id: e.target.value || null })}>
              <option value="">None</option>
              {projects.map(pr => <option key={pr.id} value={pr.id}>{pr.name}</option>)}
            </select>
          </div>
        </Row2>

        {/* Notes */}
        <div style={detailSection}>
          <div style={detailLabel}><Ic name="edit" size={12} /> Notes</div>
          <textarea style={{ ...S.input, minHeight: 80, resize: "vertical" }} value={notesVal}
            onChange={e => setNotesVal(e.target.value)}
            onBlur={() => updateContent(c.id, { notes: notesVal })}
            placeholder="Content notes, copy draft, references..." />
        </div>
      </div>
    </div>);
  }

  function DetailPanel() {
    if (!detail) return null;
    const panels = { task: TaskDetail, project: ProjectDetail, lead: LeadDetail, content: ContentDetail };
    const Panel = panels[detail.type];
    return Panel ? <><DetailBackdrop /><Panel /></> : null;
  }

  // ═══════════════════════════════════════════════════════════
  // RENDER
  // ═══════════════════════════════════════════════════════════
  const pages = { dashboard: PageDashboard, tasks: PageTasks, projects: PageProjects, crm: PageCRM, content: PageContent, kpis: PageKPIs, finance: PageFinance, settings: PageSettings };
  const Page = pages[page] || PageDashboard;
  const modals = { task: ["New Task", TaskForm], lead: ["New Lead", LeadForm], content: ["New Content", ContentForm], project: ["New Project", ProjectForm], finance: ["New Finance Entry", FinanceForm], kpi: ["Log Weekly KPIs", KpiForm] };
  const [mTitle, MForm] = modal ? (modals[modal] || ["", null]) : ["", null];

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: font, background: C.bg, color: C.text, fontSize: 13, lineHeight: 1.5, WebkitFontSmoothing: "antialiased" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 5px; height: 5px; }
        ::-webkit-scrollbar-thumb { background: #D4D4D8; border-radius: 10px; }
        ::-webkit-scrollbar-track { background: transparent; }
        input:focus, select:focus, textarea:focus { border-color: ${C.blue} !important; box-shadow: 0 0 0 2px ${C.blueLight}; }
        @keyframes toastIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (max-width: 768px) {
          .cowos-sidebar { position: fixed !important; z-index: 900 !important; height: 100vh !important; }
          .cowos-main { margin-left: 0 !important; }
          .cowos-metrics { grid-template-columns: 1fr 1fr !important; }
          .cowos-analytics { grid-template-columns: 1fr 1fr !important; }
          .cowos-grid2 { grid-template-columns: 1fr !important; }
          .cowos-kanban { flex-direction: column !important; }
          .cowos-kanban > div { min-width: 0 !important; }
          .cowos-topbar-actions { display: none !important; }
          .cowos-detail { width: 100vw !important; }
        }
        @media (max-width: 480px) {
          .cowos-metrics { grid-template-columns: 1fr !important; }
          .cowos-analytics { grid-template-columns: 1fr !important; }
          .cowos-pills { gap: 3px !important; }
          .cowos-pills > button { padding: 4px 8px !important; font-size: 11px !important; }
        }
      `}</style>

      {/* SIDEBAR */}
      <div className="cowos-sidebar" style={{ width: collapsed ? 52 : 200, background: C.sidebar, display: "flex", flexDirection: "column", transition: "width 0.18s ease", flexShrink: 0, overflow: "hidden", borderRight: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ padding: collapsed ? "16px 10px" : "16px 14px", borderBottom: "1px solid rgba(255,255,255,0.06)", cursor: "pointer" }} onClick={()=>setCollapsed(!collapsed)}>
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <div style={{ width: 26, height: 26, borderRadius: 6, background: "linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <span style={{ color: "#fff", fontSize: 11, fontWeight: 800, letterSpacing: "-0.02em" }}>C</span>
            </div>
            {!collapsed && <span style={{ color: "#fff", fontSize: 14, fontWeight: 700, letterSpacing: "-0.03em" }}>COWOS</span>}
          </div>
        </div>
        <nav style={{ flex: 1, padding: "8px 6px" }}>
          {nav.map(item => {
            const act = page === item.id;
            return (
              <button key={item.id} onClick={()=>setPage(item.id)}
                style={{ display: "flex", alignItems: "center", gap: 9, width: "100%", padding: "8px 10px", borderRadius: 6, border: "none",
                  background: act ? C.sidebarActive : "transparent", color: act ? C.sidebarTextActive : C.sidebarText,
                  cursor: "pointer", fontSize: 13, fontWeight: act ? 600 : 400, fontFamily: font, marginBottom: 1, transition: "all 0.1s",
                  justifyContent: collapsed ? "center" : "flex-start" }}
                onMouseEnter={e => { if (!act) { e.currentTarget.style.background = C.sidebarHover; e.currentTarget.style.color = C.sidebarTextActive; } }}
                onMouseLeave={e => { if (!act) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = C.sidebarText; } }}>
                <Ic name={item.icon} size={16} />
                {!collapsed && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>
        {!collapsed && <div style={{ padding: "10px 14px", borderTop: "1px solid rgba(255,255,255,0.06)" }}><div style={{ fontSize: 9, color: "rgba(255,255,255,0.2)", textTransform: "uppercase", letterSpacing: "0.1em" }}>CEO Operating Web OS</div></div>}
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 22px", borderBottom: `1px solid ${C.border}`, background: C.surface, flexShrink: 0 }}>
          <span style={{ fontSize: 12, fontWeight: 500, color: C.textTer, textTransform: "capitalize" }}>{page==="kpis"?"KPIs":page}</span>
          <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
            {/* Notifications bell */}
            <div style={{ position: "relative", marginRight: 2 }}>
              <button onClick={()=>setShowNotifs(!showNotifs)} style={{ background: "none", border: "none", cursor: "pointer", color: C.textTer, display: "flex", padding: 4, position: "relative" }}>
                <Ic name="bell" size={16} />
                {unreadCount > 0 && <span style={{ position: "absolute", top: 0, right: 0, width: 14, height: 14, borderRadius: "50%", background: C.red, color: "#fff", fontSize: 9, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{unreadCount}</span>}
              </button>
              {showNotifs && (
                <div style={{ position: "absolute", top: 32, right: 0, width: 320, background: C.surface, borderRadius: 10, border: `1px solid ${C.borderLight}`, boxShadow: "0 10px 30px rgba(0,0,0,0.1)", zIndex: 1000, overflow: "hidden" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", borderBottom: `1px solid ${C.borderLight}` }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>Notifications</span>
                    <button onClick={markAllRead} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 11, color: C.blue, fontWeight: 500, fontFamily: font }}>Mark all read</button>
                  </div>
                  <div style={{ maxHeight: 280, overflow: "auto" }}>
                    {notifs.length === 0 ? <Empty text="No notifications." /> : notifs.map(n => {
                      const typeC = { warning: C.amber, success: C.green, alert: C.red, info: C.blue }[n.type] || C.textTer;
                      return (
                        <div key={n.id} onClick={()=>setNotifs(p=>p.map(x=>x.id===n.id?{...x,read:true}:x))}
                          style={{ display: "flex", gap: 8, padding: "10px 14px", borderBottom: `1px solid ${C.borderLight}`, background: n.read ? "transparent" : C.blueLight, cursor: "pointer", transition: "background 0.08s" }}>
                          <div style={{ width: 6, height: 6, borderRadius: "50%", background: n.read ? "transparent" : typeC, flexShrink: 0, marginTop: 5 }} />
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 12, color: C.text, lineHeight: 1.4 }}>{n.text}</div>
                            <div style={{ fontSize: 10, color: C.textTer, marginTop: 2 }}>{new Date(n.time).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
            <button onClick={() => { setCmdOpen(true); setCmdQuery(""); }}
              style={{ display: "flex", alignItems: "center", gap: 6, padding: "4px 10px", borderRadius: 5, border: `1px solid ${C.border}`, background: "transparent", fontSize: 11, fontWeight: 500, color: C.textTer, cursor: "pointer", fontFamily: font, transition: "all 0.1s", marginRight: 4 }}
              onMouseEnter={e=>{e.currentTarget.style.borderColor=C.text;e.currentTarget.style.color=C.text;}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor=C.border;e.currentTarget.style.color=C.textTer;}}>
              Search... <span style={{ fontSize: 9, background: C.surfaceAlt, padding: "1px 5px", borderRadius: 3, fontWeight: 700, letterSpacing: "0.02em" }}>⌘K</span>
            </button>
            {[["Task","task"],["Lead","lead"],["Content","content"]].map(([l,m]) => (
              <button key={m} onClick={()=>setModal(m)} className="cowos-topbar-actions"
                style={{ display: "flex", alignItems: "center", gap: 3, padding: "4px 10px", borderRadius: 5, border: `1px solid ${C.border}`, background: "transparent", fontSize: 11, fontWeight: 500, color: C.textSec, cursor: "pointer", fontFamily: font, transition: "all 0.1s" }}
                onMouseEnter={e=>{e.currentTarget.style.borderColor=C.text;e.currentTarget.style.color=C.text;}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor=C.border;e.currentTarget.style.color=C.textSec;}}>
                <Ic name="plus" size={11} /> {l}
              </button>
            ))}
          </div>
        </div>
        <div style={{ flex: 1, overflow: "auto", padding: 22 }}><Page /></div>
      </div>

      <Modal open={!!modal} onClose={()=>setModal(null)} title={mTitle}>{MForm && <MForm />}</Modal>
      <DetailPanel />

      {/* ── TOAST NOTIFICATIONS ── */}
      <div style={{ position: "fixed", bottom: 20, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", gap: 6, zIndex: 1100, pointerEvents: "none" }}>
        {toasts.map(t => (
          <div key={t.id} style={{ background: C.accent, color: "#fff", padding: "8px 18px", borderRadius: 8, fontSize: 13, fontWeight: 500, fontFamily: font, boxShadow: "0 4px 16px rgba(0,0,0,0.15)", animation: "toastIn 0.2s ease", whiteSpace: "nowrap" }}>
            {t.msg}
          </div>
        ))}
      </div>

      {/* ── COMMAND PALETTE (Cmd+K) ── */}
      {cmdOpen && (
        <div onClick={() => setCmdOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)", backdropFilter: "blur(3px)", display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: "15vh", zIndex: 1200 }}>
          <div onClick={e => e.stopPropagation()} style={{ background: C.surface, borderRadius: 12, width: "94%", maxWidth: 480, boxShadow: "0 20px 60px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.04)", overflow: "hidden" }}>
            <div style={{ padding: "12px 16px", borderBottom: `1px solid ${C.borderLight}`, display: "flex", alignItems: "center", gap: 8 }}>
              <Ic name="dashboard" size={14} style={{ color: C.textTer }} />
              <input style={{ ...S.input, border: "none", padding: 0, fontSize: 14, background: "transparent" }} placeholder="Jump to..." autoFocus
                value={cmdQuery} onChange={e => setCmdQuery(e.target.value)}
                onKeyDown={e => { if (e.key === "Escape") setCmdOpen(false); }} />
              <span style={{ fontSize: 10, color: C.textTer, background: C.surfaceAlt, padding: "2px 6px", borderRadius: 4, fontWeight: 600, flexShrink: 0 }}>ESC</span>
            </div>
            <div style={{ maxHeight: 320, overflow: "auto" }}>
              {/* Navigation */}
              {nav.filter(n => !cmdQuery || n.label.toLowerCase().includes(cmdQuery.toLowerCase())).map(n => (
                <div key={n.id} onClick={() => { setPage(n.id); setCmdOpen(false); }}
                  style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", cursor: "pointer", transition: "background 0.06s" }}
                  onMouseEnter={e => e.currentTarget.style.background = C.surfaceAlt}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  <Ic name={n.icon} size={15} style={{ color: C.textSec }} />
                  <span style={{ fontSize: 13, fontWeight: 500, color: C.text }}>{n.label}</span>
                  <span style={{ fontSize: 11, color: C.textTer, marginLeft: "auto" }}>Page</span>
                </div>
              ))}
              {/* Quick actions */}
              {(!cmdQuery || "new task".includes(cmdQuery.toLowerCase())) && (
                <div onClick={() => { setModal("task"); setCmdOpen(false); }}
                  style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", cursor: "pointer", transition: "background 0.06s" }}
                  onMouseEnter={e => e.currentTarget.style.background = C.surfaceAlt}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  <Ic name="plus" size={15} style={{ color: C.blue }} />
                  <span style={{ fontSize: 13, fontWeight: 500, color: C.text }}>New Task</span>
                  <span style={{ fontSize: 11, color: C.textTer, marginLeft: "auto" }}>Action</span>
                </div>
              )}
              {(!cmdQuery || "new lead".includes(cmdQuery.toLowerCase())) && (
                <div onClick={() => { setModal("lead"); setCmdOpen(false); }}
                  style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", cursor: "pointer", transition: "background 0.06s" }}
                  onMouseEnter={e => e.currentTarget.style.background = C.surfaceAlt}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  <Ic name="plus" size={15} style={{ color: C.green }} />
                  <span style={{ fontSize: 13, fontWeight: 500, color: C.text }}>New Lead</span>
                  <span style={{ fontSize: 11, color: C.textTer, marginLeft: "auto" }}>Action</span>
                </div>
              )}
              {(!cmdQuery || "new content".includes(cmdQuery.toLowerCase())) && (
                <div onClick={() => { setModal("content"); setCmdOpen(false); }}
                  style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", cursor: "pointer", transition: "background 0.06s" }}
                  onMouseEnter={e => e.currentTarget.style.background = C.surfaceAlt}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  <Ic name="plus" size={15} style={{ color: C.purple }} />
                  <span style={{ fontSize: 13, fontWeight: 500, color: C.text }}>New Content</span>
                  <span style={{ fontSize: 11, color: C.textTer, marginLeft: "auto" }}>Action</span>
                </div>
              )}
              {/* Search projects + tasks */}
              {cmdQuery.length >= 2 && (
                <>
                  {projects.filter(p => p.name.toLowerCase().includes(cmdQuery.toLowerCase())).map(p => (
                    <div key={p.id} onClick={() => { openDetail("project", p.id); setCmdOpen(false); }}
                      style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", cursor: "pointer", transition: "background 0.06s" }}
                      onMouseEnter={e => e.currentTarget.style.background = C.surfaceAlt}
                      onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                      <Ic name="projects" size={15} style={{ color: typeColorMap[p.type] }} />
                      <span style={{ fontSize: 13, fontWeight: 500, color: C.text }}>{p.name}</span>
                      <span style={{ fontSize: 11, color: C.textTer, marginLeft: "auto" }}>Project</span>
                    </div>
                  ))}
                  {tasks.filter(t => t.title.toLowerCase().includes(cmdQuery.toLowerCase())).slice(0, 5).map(t => (
                    <div key={t.id} onClick={() => { openDetail("task", t.id); setCmdOpen(false); }}
                      style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", cursor: "pointer", transition: "background 0.06s" }}
                      onMouseEnter={e => e.currentTarget.style.background = C.surfaceAlt}
                      onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                      <Ic name="tasks" size={15} style={{ color: C.textSec }} />
                      <span style={{ fontSize: 13, fontWeight: 500, color: C.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t.title}</span>
                      <span style={{ fontSize: 11, color: C.textTer, marginLeft: "auto", flexShrink: 0 }}>Task</span>
                    </div>
                  ))}
                  {leads.filter(l => l.name.toLowerCase().includes(cmdQuery.toLowerCase())).map(l => (
                    <div key={l.id} onClick={() => { openDetail("lead", l.id); setCmdOpen(false); }}
                      style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", cursor: "pointer", transition: "background 0.06s" }}
                      onMouseEnter={e => e.currentTarget.style.background = C.surfaceAlt}
                      onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                      <Ic name="crm" size={15} style={{ color: C.textSec }} />
                      <span style={{ fontSize: 13, fontWeight: 500, color: C.text }}>{l.name}</span>
                      <span style={{ fontSize: 11, color: C.textTer, marginLeft: "auto" }}>Lead</span>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── CLAUDE AI CHAT MODAL ── */}
      {aiOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", backdropFilter: "blur(3px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1300 }}
          onClick={() => setAiOpen(false)}>
          <div onClick={e => e.stopPropagation()} style={{ background: C.surface, borderRadius: 14, width: "94%", maxWidth: 520, height: "70vh", maxHeight: 560, display: "flex", flexDirection: "column", boxShadow: "0 25px 60px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.04)", overflow: "hidden" }}>
            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 18px", borderBottom: `1px solid ${C.borderLight}`, flexShrink: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 24, height: 24, borderRadius: 6, background: `${C.purple}18`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Ic name="msg" size={13} style={{ color: C.purple }} />
                </div>
                <span style={{ fontSize: 14, fontWeight: 600 }}>Claude AI Assistant</span>
              </div>
              <button onClick={() => setAiOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", color: C.textTer, padding: 2 }}><Ic name="x" size={16} /></button>
            </div>

            {/* API key prompt if no key */}
            {!aiKey ? (
              <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 30 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: `${C.purple}12`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
                  <Ic name="link" size={22} style={{ color: C.purple }} />
                </div>
                <div style={{ fontSize: 15, fontWeight: 600, color: C.text, marginBottom: 6 }}>Connect Claude AI</div>
                <div style={{ fontSize: 12, color: C.textTer, marginBottom: 16, textAlign: "center", lineHeight: 1.5 }}>Enter your Anthropic API key to enable AI-powered task prioritization, summaries, and workspace analysis.</div>
                <div style={{ display: "flex", gap: 6, width: "100%", maxWidth: 340 }}>
                  <input style={{ ...S.input, flex: 1 }} type="password" placeholder="sk-ant-api..." value={aiKey} onChange={e => setAiKey(e.target.value)} />
                  <button onClick={() => { if (aiKey.trim()) { toast("Claude AI connected"); setAiMessages([{ role: "assistant", text: "Connected. I have context on your tasks, projects, CRM, and content. What would you like to work on?" }]); } }}
                    style={S.btnPrimary}>Connect</button>
                </div>
                <div style={{ fontSize: 10, color: C.textTer, marginTop: 10 }}>Key is stored locally. Never sent to third parties.</div>
              </div>
            ) : (
              <>
                {/* Messages */}
                <div style={{ flex: 1, overflow: "auto", padding: "14px 18px", display: "flex", flexDirection: "column", gap: 10 }}>
                  {aiMessages.length === 0 && (
                    <div style={{ textAlign: "center", padding: 30, color: C.textTer, fontSize: 13 }}>
                      Ask Claude to analyze your workspace, prioritize tasks, draft content, or suggest improvements.
                    </div>
                  )}
                  {aiMessages.map((m, i) => (
                    <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
                      <div style={{
                        maxWidth: "80%", padding: "10px 14px", borderRadius: 10,
                        background: m.role === "user" ? C.accent : C.surfaceAlt,
                        color: m.role === "user" ? "#fff" : C.text,
                        fontSize: 13, lineHeight: 1.5,
                        borderBottomRightRadius: m.role === "user" ? 3 : 10,
                        borderBottomLeftRadius: m.role === "user" ? 10 : 3,
                      }}>
                        {m.text}
                      </div>
                    </div>
                  ))}
                  {aiLoading && (
                    <div style={{ display: "flex", gap: 4, padding: "10px 14px" }}>
                      {[0,1,2].map(i => <div key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: C.textTer, animation: `pulse 1s ease ${i*0.15}s infinite` }} />)}
                    </div>
                  )}
                </div>

                {/* Input */}
                <div style={{ padding: "12px 18px", borderTop: `1px solid ${C.borderLight}`, display: "flex", gap: 8, flexShrink: 0 }}>
                  <input style={{ ...S.input, flex: 1 }} placeholder="Ask Claude..." value={aiInput}
                    onChange={e => setAiInput(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === "Enter" && aiInput.trim() && !aiLoading) {
                        const userMsg = aiInput.trim();
                        setAiMessages(p => [...p, { role: "user", text: userMsg }]);
                        setAiInput("");
                        setAiLoading(true);

                        // Build context summary
                        const ctx = `Tasks: ${tasks.length} total, ${tasks.filter(t=>t.status==="done").length} done, ${overdueTasks.length} overdue. Projects: ${projects.length}. Leads: ${leads.length}, pipeline ${fmtFull(pipeline)}. Content: ${content.length} items.`;

                        // Call Anthropic API
                        fetch("https://api.anthropic.com/v1/messages", {
                          method: "POST",
                          headers: { "Content-Type": "application/json", "x-api-key": aiKey, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" },
                          body: JSON.stringify({
                            model: "claude-sonnet-4-20250514",
                            max_tokens: 600,
                            system: `You are an AI assistant inside COWOS (CEO Operating Web OS). You help a CEO manage tasks, projects, CRM, and content. Be concise, strategic, actionable. Current workspace: ${ctx}`,
                            messages: [...aiMessages.map(m => ({ role: m.role, content: m.text })), { role: "user", content: userMsg }]
                          })
                        })
                        .then(r => r.json())
                        .then(data => {
                          const reply = data.content?.[0]?.text || data.error?.message || "Could not get a response. Check your API key.";
                          setAiMessages(p => [...p, { role: "assistant", text: reply }]);
                        })
                        .catch(err => {
                          setAiMessages(p => [...p, { role: "assistant", text: `Error: ${err.message}. Make sure your API key is valid.` }]);
                        })
                        .finally(() => setAiLoading(false));
                      }
                    }} />
                  <button onClick={() => {
                    if (aiInput.trim() && !aiLoading) {
                      // Trigger same logic as Enter key
                      const ev = new KeyboardEvent("keydown", { key: "Enter" });
                      document.querySelector("[placeholder='Ask Claude...']")?.dispatchEvent(ev);
                    }
                  }} disabled={aiLoading || !aiInput.trim()} style={{ ...S.btnPrimary, opacity: aiLoading || !aiInput.trim() ? 0.5 : 1 }}>Send</button>
                </div>

                {/* Quick prompts */}
                <div style={{ padding: "0 18px 12px", display: "flex", gap: 4, flexWrap: "wrap", flexShrink: 0 }}>
                  {["Prioritize my tasks for today", "Summarize overdue items", "Draft a LinkedIn post", "What should I focus on?"].map(q => (
                    <button key={q} onClick={() => {
                      setAiInput(q);
                    }} style={{ padding: "3px 8px", borderRadius: 4, border: `1px solid ${C.borderLight}`, background: "transparent", fontSize: 10, color: C.textSec, cursor: "pointer", fontFamily: font }}>
                      {q}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
