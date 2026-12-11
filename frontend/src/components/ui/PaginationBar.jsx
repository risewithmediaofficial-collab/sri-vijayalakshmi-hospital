import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const PaginationBar = React.memo(({
  page,
  totalPages,
  totalItems,
  pageSize = 50,
  onPageChange,
  itemLabel = 'records',
}) => {
  if (!totalItems || totalPages <= 1) return null;

  const start = (page - 1) * pageSize + 1;
  const end = Math.min(totalItems, page * pageSize);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-3 mt-3 border-t border-slate-200 text-xs text-slate-600">
      <div className="font-medium">
        Showing <span className="font-bold text-slate-900">{start}</span>–<span className="font-bold text-slate-900">{end}</span> of{' '}
        <span className="font-bold text-slate-900">{totalItems}</span> {itemLabel}
      </div>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page <= 1}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft size={14} /> Prev
        </button>
        <span className="px-2.5 py-1 font-bold text-slate-800">
          Page {page} / {totalPages}
        </span>
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          disabled={page >= totalPages}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Next <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
});

PaginationBar.displayName = 'PaginationBar';
