export default function KPIBox({ label, value, hint }) {
  return (
    <div className="border rounded-lg p-4 bg-white dark:bg-gray-900">
      <p className="text-sm text-gray-600 dark:text-gray-400">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
      {hint && (
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          {hint}
        </p>
      )}
    </div>
  );
}
