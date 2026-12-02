type Props = {
  score: number;
  summary: string;
  strengths: string[];
  missingKeywords: string[];
  improvements: { section: string; suggestion: string }[];
};

function scoreColor(score: number) {
  if (score >= 75) return "text-green-600 border-green-500";
  if (score >= 50) return "text-amber-600 border-amber-500";
  return "text-red-600 border-red-500";
}

export default function AnalysisResult({
  score,
  summary,
  strengths,
  missingKeywords,
  improvements,
}: Props) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-5">
        <div
          className={`flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-4 text-3xl font-bold ${scoreColor(score)}`}
        >
          {score}
        </div>
        <div>
          <h2 className="text-xl font-semibold">Skor kecocokan</h2>
          <p className="mt-1 text-sm text-gray-600">{summary}</p>
        </div>
      </div>

      <div>
        <h3 className="mb-2 font-semibold">Kekuatan</h3>
        <ul className="list-disc space-y-1 pl-5 text-sm">
          {strengths.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="mb-2 font-semibold">Kata kunci yang kurang</h3>
        {missingKeywords.length === 0 ? (
          <p className="text-sm text-gray-500">Tidak ada. Bagus!</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {missingKeywords.map((k, i) => (
              <span
                key={i}
                className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800"
              >
                {k}
              </span>
            ))}
          </div>
        )}
      </div>

      <div>
        <h3 className="mb-2 font-semibold">Saran perbaikan</h3>
        <div className="space-y-3">
          {improvements.map((item, i) => (
            <div key={i} className="rounded-lg bg-gray-50 p-3 text-sm">
              <p className="font-medium">{item.section}</p>
              <p className="mt-1 text-gray-700">{item.suggestion}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}