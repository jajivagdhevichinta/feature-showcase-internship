export default function FeatureDetails({ feature }) {
  return (
    <div className="space-y-4">
      <h3 className="text-blue-600 font-medium">{feature.number}</h3>
      <h1 className="text-xl font-bold">{feature.heading}</h1>
      <ul className="list-disc list-inside text-gray-700 space-y-2">
        {feature.points.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>
    </div>
  );
}
