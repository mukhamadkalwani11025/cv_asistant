export function scoreTone(score: number) {
  if (score >= 75)
    return {
      label: "Sangat cocok",
      text: "text-green-600 dark:text-green-400",
      stroke: "stroke-green-500",
      border: "border-green-500",
    };
  if (score >= 50)
    return {
      label: "Cukup cocok",
      text: "text-amber-600 dark:text-amber-400",
      stroke: "stroke-amber-500",
      border: "border-amber-500",
    };
  return {
    label: "Perlu banyak perbaikan",
    text: "text-red-600 dark:text-red-400",
    stroke: "stroke-red-500",
    border: "border-red-500",
  };
}