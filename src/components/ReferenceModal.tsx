import { useMemo, useState } from 'react';
import { BookOpen, Search, X } from 'lucide-react';
import { CONFUSING_PAIRS, CORE_STUDY_TIPS, EXAM_DOMAIN_BLUEPRINT } from '../data/referenceGuide';

interface ReferenceContentProps {
  compact?: boolean;
}

export function ReferenceContent({ compact = false }: ReferenceContentProps) {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'pairs' | 'core' | 'blueprint'>('pairs');

  const q = query.trim().toLowerCase();

  const filteredPairs = useMemo(
    () =>
      CONFUSING_PAIRS.filter(
        (p) =>
          !q ||
          p.pair.toLowerCase().includes(q) ||
          p.keyDifference.toLowerCase().includes(q) ||
          p.examTip.toLowerCase().includes(q)
      ),
    [q]
  );

  const filteredCore = useMemo(
    () =>
      CORE_STUDY_TIPS.filter(
        (c) =>
          !q ||
          c.service.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q) ||
          c.summary.toLowerCase().includes(q) ||
          c.memoryHook.toLowerCase().includes(q)
      ),
    [q]
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setActiveTab('pairs')}
            className={`cursor-pointer rounded border px-3 py-1.5 text-xs font-medium transition-colors ${
              activeTab === 'pairs'
                ? 'border-[#0972d3] bg-[#f0f6fc] text-[#0972d3]'
                : 'border-[#d5dbdb] bg-white text-[#414d5c] hover:bg-[#f9fafb]'
            }`}
          >
            Confusing Service Pairs ({CONFUSING_PAIRS.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('core')}
            className={`cursor-pointer rounded border px-3 py-1.5 text-xs font-medium transition-colors ${
              activeTab === 'core'
                ? 'border-[#0972d3] bg-[#f0f6fc] text-[#0972d3]'
                : 'border-[#d5dbdb] bg-white text-[#414d5c] hover:bg-[#f9fafb]'
            }`}
          >
            Core Cheat Sheet ({CORE_STUDY_TIPS.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('blueprint')}
            className={`cursor-pointer rounded border px-3 py-1.5 text-xs font-medium transition-colors ${
              activeTab === 'blueprint'
                ? 'border-[#0972d3] bg-[#f0f6fc] text-[#0972d3]'
                : 'border-[#d5dbdb] bg-white text-[#414d5c] hover:bg-[#f9fafb]'
            }`}
          >
            CLF-C02 Exam Blueprint
          </button>
        </div>

        {activeTab !== 'blueprint' && (
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-2.5 left-2.5 h-4 w-4 text-[#5f6b7a]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter services or concepts..."
              className="w-full rounded border border-[#d5dbdb] bg-white py-1.5 pr-3 pl-8 text-xs text-[#161e2d] focus:border-[#0972d3] focus:outline-none"
            />
          </div>
        )}
      </div>

      {activeTab === 'pairs' && (
        <div className={`grid gap-3 ${compact ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
          {filteredPairs.map((entry) => (
            <div key={entry.pair} className="rounded border border-[#d5dbdb] bg-white p-3.5">
              <h4 className="text-sm font-semibold text-[#161e2d]">{entry.pair}</h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[#414d5c]">{entry.keyDifference}</p>
              <div className="mt-2.5 rounded border border-[#e7edf3] bg-[#f9fafb] px-2.5 py-1.5 text-[11px] font-medium text-[#232f3e]">
                Quick Hook: {entry.examTip}
              </div>
            </div>
          ))}
          {filteredPairs.length === 0 && (
            <div className="col-span-full rounded border border-[#d5dbdb] bg-white p-6 text-center text-xs text-[#5f6b7a]">
              No matching service pairs found for "{query}".
            </div>
          )}
        </div>
      )}

      {activeTab === 'core' && (
        <div className={`grid gap-3 ${compact ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
          {filteredCore.map((item) => (
            <div key={item.service} className="rounded border border-[#d5dbdb] bg-white p-4">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-semibold text-[#161e2d]">{item.service}</h4>
                <span className="rounded border border-[#d5dbdb] bg-[#f4f6f8] px-2 py-0.5 text-[11px] font-medium text-[#414d5c]">
                  {item.category}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#414d5c]">{item.summary}</p>
              <p className="mt-2.5 border-t border-[#edf1f4] pt-2 text-[11px] font-semibold text-[#0972d3]">
                {item.memoryHook}
              </p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'blueprint' && (
        <div className="rounded border border-[#d5dbdb] bg-white">
          <div className="border-b border-[#d5dbdb] bg-[#f9fafb] px-4 py-3">
            <h4 className="text-sm font-semibold text-[#161e2d]">
              AWS Certified Cloud Practitioner (CLF-C02) Official Scoring & Domains
            </h4>
            <p className="mt-0.5 text-xs text-[#5f6b7a]">
              90 minutes · Scaled score 100–1000 (Minimum passing score: 700) · Compensatory model
            </p>
          </div>
          <div className="divide-y divide-[#edf1f4]">
            {EXAM_DOMAIN_BLUEPRINT.map((d) => (
              <div key={d.id} className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="text-sm font-semibold text-[#161e2d]">{d.name}</div>
                  <div className="mt-0.5 text-xs text-[#414d5c]">{d.summary}</div>
                </div>
                <span className="font-mono-code shrink-0 rounded border border-[#d5dbdb] bg-[#f4f6f8] px-2.5 py-1 text-xs font-semibold text-[#161e2d]">
                  {d.weight}% weight
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

interface ReferenceModalProps {
  open: boolean;
  onClose: () => void;
}

export function ReferenceModal({ open, onClose }: ReferenceModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="AWS Study Reference Drawer"
    >
      <div className="flex max-h-[86vh] w-full max-w-4xl flex-col rounded border border-[#d5dbdb] bg-[#f4f6f8] shadow-xl">
        <div className="flex items-center justify-between border-b border-[#2b374b] bg-[#161e2d] px-4 py-3 text-white">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-[#ec7211]" />
            <span className="text-sm font-semibold">CLF-C02 Quick Reference & Confusing Pairs Guide</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded p-1 text-slate-300 hover:bg-slate-700 hover:text-white"
            aria-label="Close reference guide"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="overflow-y-auto p-4">
          <ReferenceContent compact />
        </div>
      </div>
    </div>
  );
}
