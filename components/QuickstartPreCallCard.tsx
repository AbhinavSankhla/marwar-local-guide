'use client';

import Image from 'next/image';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ModelSelect } from './ModelSelect';
import { ThinkingLevelChoice } from './ThinkingLevelChoice';
import {
  MODEL_OPTIONS,
  supportsThinkingLevel,
  type SupportedModel,
  type ThinkingLevel,
} from '@/lib/gemini-live-models';

type QuickstartPreCallCardProps = {
  isLoading: boolean;
  error: string | null;
  onStartConversation: () => void;
  model: SupportedModel;
  onModelChange: (model: SupportedModel) => void;
  thinkingLevel: ThinkingLevel | undefined;
  onThinkingLevelChange: (level: ThinkingLevel | undefined) => void;
};

const SAMPLE_PROMPTS = [
  'Famous places in Jodhpur?',
  'Best shops for handicrafts?',
  'Where can I eat Mirchi Bada?',
  'Plan a one-day Jodhpur trip',
] as const;

export function QuickstartPreCallCard({
  isLoading,
  error,
  onStartConversation,
  model,
  onModelChange,
  thinkingLevel,
  onThinkingLevelChange,
}: QuickstartPreCallCardProps) {
  return (
    <div
      className="relative mx-auto flex w-[min(92vw,28.5rem)] animate-fade-up flex-col items-center overflow-hidden rounded-[22px] border border-[#2a4f7a]/70 bg-[#071121]/72 px-8 py-8 text-center shadow-[0_18px_50px_rgba(0,0,0,0.55),0_0_35px_rgba(30,144,255,0.14)] backdrop-blur-md"
      style={{
        backgroundImage:
          'linear-gradient(165deg, rgba(30,144,255,0.11) 0%, rgba(245,185,66,0.06) 50%, rgba(6,13,25,0.78) 100%)',
      }}
    >
      {/* Top Jodhpur Blue-to-Gold hairline accent */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-primary/90 to-amber-400/80" />

      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-300 backdrop-blur-sm">
        <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
        Online · Ready to listen
      </div>

      {/* MARWAR Jodhpur emblem */}
      <div className="mb-2.5 h-16 w-16 overflow-hidden rounded-full border border-amber-400/45 shadow-[0_0_24px_rgba(245,185,66,0.22),0_0_18px_rgba(56,189,248,0.22)]">
        <Image
          src="/marwar-emblem.jpg"
          alt="MARWAR Jodhpur Emblem"
          width={64}
          height={64}
          priority
          className="h-full w-full object-cover"
        />
      </div>

      <h1 className="font-royal bg-gradient-to-b from-[#fff7e6] via-[#f5d593] to-[#d49b38] bg-clip-text text-[32px] font-bold leading-[1.2] tracking-[0.14em] text-transparent drop-shadow-[0_2px_14px_rgba(245,185,66,0.22)]">
        MARWAR AI
      </h1>
      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
        Your Local Friend in the Blue City.
      </p>
      <p className="mt-3 text-sm font-medium leading-6 text-amber-300">
        Padharo Mhare Des!
      </p>
      <p className="text-xs leading-5 text-muted-foreground">
        Your local friend is ready to explore Jodhpur with you.
      </p>

      <div className="mt-5 w-full rounded-xl border border-[#1f3b5c]/70 bg-[#0b1524]/70 p-3.5 text-left">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-amber-300/90">
          Try asking MARWAR
        </p>
        <div className="flex flex-wrap gap-1.5">
          {SAMPLE_PROMPTS.map((prompt) => (
            <span
              key={prompt}
              className="rounded-md border border-[#24446b] bg-[#102136]/90 px-2.5 py-1 text-xs text-sky-100/90"
            >
              {prompt}
            </span>
          ))}
        </div>
      </div>

      <ModelSelect label="Model" options={MODEL_OPTIONS} value={model} onChange={onModelChange} disabled={isLoading} />

      {/* Plain Gemini 3.8 Live has no thinking level, so the slider is hidden. */}
      {supportsThinkingLevel(model) && (
        <ThinkingLevelChoice
          thinkingLevel={thinkingLevel}
          onThinkingLevelChange={onThinkingLevelChange}
          disabled={isLoading}
        />
      )}

      <Button
        onClick={onStartConversation}
        disabled={isLoading}
        className="mt-6 h-10 w-full rounded-lg border border-primary bg-primary text-sm font-medium text-black hover:border-white hover:bg-white hover:text-black disabled:hover:border-primary disabled:hover:bg-primary disabled:hover:text-black"
        aria-label={
          isLoading
            ? 'Connecting to MARWAR'
            : 'Talk to MARWAR'
        }
      >
        {isLoading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Connecting...
          </>
        ) : (
          'Talk to MARWAR'
        )}
      </Button>
      {error && <p className="mt-3 text-xs text-destructive">{error}</p>}
    </div>
  );
}
