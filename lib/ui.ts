const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold shadow-sm transition outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-60";
const md = "px-5 py-2.5 text-sm";
const lg = "px-7 py-3.5 text-base";

const primary =
  "bg-indigo-600 text-white hover:bg-indigo-700 focus-visible:ring-indigo-200 dark:focus-visible:ring-indigo-900";
const secondary =
  "border border-slate-300 bg-surface text-foreground hover:bg-surface-muted focus-visible:ring-slate-200 dark:border-slate-600 dark:focus-visible:ring-slate-700";
const danger =
  "border border-red-200 bg-surface text-red-600 hover:bg-red-50 focus-visible:ring-red-100 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950 dark:focus-visible:ring-red-900";

export const btnPrimary = `${base} ${md} ${primary}`;
export const btnPrimaryLg = `${base} ${lg} ${primary}`;
export const btnSecondary = `${base} ${md} ${secondary}`;
export const btnSecondaryLg = `${base} ${lg} ${secondary}`;
export const btnDanger = `${base} ${md} ${danger}`;

export const card =
  "rounded-2xl border border-line bg-surface p-6 shadow-sm";

export const inputBase =
  "w-full rounded-xl border border-slate-300 bg-surface px-4 py-3 text-sm text-foreground shadow-sm outline-none transition placeholder:text-subtle focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 dark:border-slate-600 dark:focus:ring-indigo-900";