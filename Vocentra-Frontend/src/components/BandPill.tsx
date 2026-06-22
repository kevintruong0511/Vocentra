export default function BandPill({ band }: { band: number | null }) {
  if (band === null) {
    return (
      <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
        Đang chấm
      </span>
    );
  }
  return (
    <span className="rounded-full bg-indigo-600 px-3 py-1 text-sm font-semibold text-white">
      {band.toFixed(1)}
    </span>
  );
}
