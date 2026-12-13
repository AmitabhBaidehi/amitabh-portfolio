import React from 'react';
import { motion } from 'framer-motion';
import type { Project } from '../data/portfolioData';

interface ProjectMockupProps {
  type: Project['mockupType'];
}

export const ProjectMockup: React.FC<ProjectMockupProps> = ({ type }) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/90 dark:border-white/[0.08] bg-slate-950 text-slate-100 shadow-inner">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-slate-900/90 px-3.5 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
        </div>
        <span className="font-mono text-[10px] text-slate-400">
          {type === 'appbrief' && 'Codebase Intelligence • Nov 2026 – Present'}
          {type === 'devorbit' && 'Multi-Agent SDLC • Aug 2026 – Present'}
          {type === 'knowledgedesk' && 'Offline RAG & SQL • Aug 2026 – Nov 2026'}
          {type === 'itracker' && 'Engineering Operations • Jan 2026 – Sep 2026'}
          {type === 'qctrack' && 'Quality Governance • Feb 2026 – Jul 2026'}
          {type === 'scansharp' && 'Code & SQL Auditing • Dec 2025 – May 2026'}
          {type === 'pinchly' && 'Mobile AI & OCR • Oct 2025 – Apr 2026'}
        </span>
      </div>

      <div className="p-4 font-mono text-[11px] leading-relaxed">
        {type === 'appbrief' && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-teal-300">
              <span>.NET Codebase + SQL Server</span>
              <span className="rounded bg-teal-500/20 px-1.5 py-0.5 text-[10px]">
                OFFLINE-FIRST
              </span>
            </div>
            <div className="rounded-lg bg-slate-900 p-2.5 text-slate-300 space-y-1.5">
              <div className="flex items-center justify-between text-[10px]">
                <span>Deterministic Roslyn Analysis</span>
                <span className="text-teal-300">100%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                <motion.div
                  initial={{ width: '25%' }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-teal-400 to-emerald-400"
                />
              </div>
              <div className="text-teal-300 text-[10px]">
                → HLD, LLD, Architecture Diagrams &amp; DB Insights
              </div>
            </div>
          </div>
        )}

        {type === 'devorbit' && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-1.5 text-indigo-300">
              <span>▶ 12-Stage LangGraph Orchestration</span>
              <span className="inline-flex items-center gap-1.5 rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                GOVERNED SDLC
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
              {[
                { label: 'Orbit Analyst', color: 'border-indigo-500/40 bg-indigo-500/15 text-indigo-200' },
                { label: 'Orbit Developer', color: 'border-cyan-500/40 bg-cyan-500/15 text-cyan-200' },
                { label: 'Orbit QA', color: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200' },
                { label: 'Human Approval Gate', color: 'border-amber-500/40 bg-amber-500/15 text-amber-200' },
              ].map((node, i, arr) => (
                <React.Fragment key={node.label}>
                  <motion.span
                    animate={{ opacity: [0.75, 1, 0.75] }}
                    transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.4 }}
                    className={`rounded-lg border px-2.5 py-1.5 font-semibold ${node.color}`}
                  >
                    {node.label}
                  </motion.span>
                  {i < arr.length - 1 && (
                    <motion.span
                      animate={{ opacity: [0.35, 1, 0.35] }}
                      transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.3 }}
                      className="text-indigo-400 font-bold"
                    >
                      →
                    </motion.span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        {type === 'knowledgedesk' && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-amber-300">
              <span>Offline RAG + Read-Only SQL</span>
              <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px]">
                100% LOCAL
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-amber-100">
              <span className="rounded bg-slate-900 border border-white/10 px-2 py-1">
                PDFs &amp; SQL Server
              </span>
              <span className="text-amber-400">→</span>
              <span className="rounded bg-slate-900 border border-amber-500/30 px-2 py-1">
                Ollama (Qwen)
              </span>
              <span className="text-amber-400">→</span>
              <span className="rounded bg-amber-500/20 border border-amber-500/40 px-2 py-1 text-amber-200">
                Page-Level Citations
              </span>
            </div>
          </div>
        )}

        {type === 'itracker' && (
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-1.5 text-indigo-300">
              <span>Engineering Operations Workspace</span>
              <span className="rounded bg-indigo-500/20 px-1.5 py-0.5 text-[10px]">
                RBAC + GANTT
              </span>
            </div>
            <div className="rounded-lg bg-slate-900 p-2.5 text-slate-300 space-y-1 text-[10px]">
              <div>Code Reviews • Deployments • WorkBoard • SLA Tracking</div>
              <div className="text-indigo-300">→ Automated Reports &amp; ChatBot Assistant</div>
            </div>
          </div>
        )}

        {type === 'qctrack' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-emerald-300">
              <span>DIVE • DAISE • Turnback</span>
              <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px]">
                RCA + FMEA
              </span>
            </div>
            <div className="rounded-lg bg-slate-900 p-2.5 text-slate-300 space-y-1 text-[10px]">
              <div>Fishbone • 5-Why • FMEA • Kaizen</div>
              <div className="text-emerald-300">→ Quality Scorecards &amp; PPT/Excel Reports</div>
            </div>
          </div>
        )}

        {type === 'scansharp' && (
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-1.5 text-sky-300">
              <span>Code + SQL + SharePoint 2016</span>
              <span className="rounded bg-sky-500/20 px-1.5 py-0.5 text-[10px]">
                SCRIPTDOM + ROSLYN
              </span>
            </div>
            <div className="rounded-lg bg-slate-900 p-2.5 text-slate-300 space-y-1 text-[10px]">
              <div>Cytoscape.js Dependency Graph • WSP/CAB Extraction</div>
              <div className="text-sky-300">→ PDF &amp; Excel Remediation Reports</div>
            </div>
          </div>
        )}

        {type === 'pinchly' && (
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-1.5 text-orange-300">
              <span>Flutter Local-First Clipper</span>
              <span className="rounded bg-orange-500/20 px-1.5 py-0.5 text-[10px]">
                ML KIT + DRIFT
              </span>
            </div>
            <div className="rounded-lg bg-slate-900 p-2.5 text-slate-300 space-y-1 text-[10px]">
              <div>URL / YouTube / OCR → Gemini &amp; Groq</div>
              <div className="text-orange-300">→ Structured Markdown Notes (SQLite)</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
