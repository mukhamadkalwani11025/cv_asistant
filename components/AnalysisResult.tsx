import { Check, Lightbulb } from "lucide-react";
import { scoreTone } from "@/lib/score";

type Props = {
  score: number;
  summary: string;
  strengths: string[];
  missingKeywords: string[];
  improvements: { section: string; suggestion: string }[];
};

const RADIUS = 42;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-subtle">
      {children}
    </h3>
  );
}

export default function AnalysisResult({
  score,
  summary,
  strengths,
  missingKeywords,
  improvements,
}: Props) {
  const tone = scoreTone(score);
  const filled = (Math.min(Math.max(score, 0), 100) / 100) * CIRCUMFERENCE;

  return (
    <div className="space-y-8">
      <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
        <div className="relative h-28 w-28 shrink-0">
          <svg
            viewBox="0 0 100 100"
            className="h-full w-full -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx="50"
              cy="50"
              r={RADIUS}
              fill="none"
              strokeWidth="8"
              className="stroke-line"
            />
            <circle
              cx="50"
              cy="50"
              r={RADIUS}
              fill="none"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${filled} ${CIRCUMFERENCE}`}
              className={tone.stroke}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-3xl font-bold ${tone.text}`}>{score}</span>
            <span className="text-[10px] uppercase tracking-wide text-subtle">
              dari 100
            </span>
          </div>
        </div>
        <div>
          <p className={`text-sm font-semibold ${tone.text}`}>{tone.label}</p>
          <h2 className="text-xl font-semibold">Skor kecocokan</h2>
          <p className="mt-1 text-sm text-muted">{summary}</p>
        </div>
      </div>

      <div>
        <SectionTitle>Kekuatan</SectionTitle>
        <ul className="space-y-2">
          {strengths.map((s, i) => (
            <li key={i} className="flex gap-2 text-sm">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-600 dark:text-green-400" />
              <span>{s}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <SectionTitle>Kata kunci yang kurang</SectionTitle>
        {missingKeywords.length === 0 ? (
          <p className="text-sm text-muted">Tidak ada. Bagus!</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {missingKeywords.map((k, i) => (
              <span
                key={i}
                className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800 dark:bg-amber-950 dark:text-amber-300"
              >
                {k}
              </span>
            ))}
          </div>
        )}
      </div>

      <div>
        <SectionTitle>Saran perbaikan</SectionTitle>
        <div className="space-y-3">
          {improvements.map((item, i) => (
            <div
              key={i}
              className="flex gap-3 rounded-xl border border-line bg-surface-muted p-4 text-sm"
            >
              <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" />
              <div>
                <p className="font-medium">{item.section}</p>
                <p className="mt-1 text-muted">{item.suggestion}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}