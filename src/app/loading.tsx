import React from 'react';

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center space-y-8">
      <div className="relative w-24 h-24">
        <div className="absolute inset-0 border-2 border-primary/20 rounded-full"></div>
        <div className="absolute inset-0 border-t-2 border-primary rounded-full animate-spin"></div>
        <div className="absolute inset-4 border-2 border-secondary/20 rounded-full"></div>
        <div className="absolute inset-4 border-b-2 border-secondary rounded-full animate-spin-slow"></div>
      </div>
      <div className="flex flex-col items-center gap-2">
        <span className="text-[10px] uppercase tracking-[0.5em] text-primary font-bold animate-pulse">Synchronizing Core</span>
        <div className="h-0.5 w-32 bg-white/5 rounded-full overflow-hidden">
          <div className="h-full bg-primary w-1/2 animate-shimmer"></div>
        </div>
      </div>
    </div>
  );
}