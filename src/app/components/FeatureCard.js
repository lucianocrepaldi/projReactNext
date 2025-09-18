export default function FeatureCard({ title, description, ctaText, onClick }) {
  return (
    <div className="border rounded-lg p-4 bg-white dark:bg-gray-900">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">
        {description}
      </p>

      {onClick && (
        <button
          onClick={onClick}
          className="mt-3 inline-block text-blue-600 hover:underline"
        >
          {ctaText || "Ver mais"}
        </button>
      )}
    </div>
  );
}
