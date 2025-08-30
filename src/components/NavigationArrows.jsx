export default function NavigationArrows({ onPrev, onNext }) {
  return (
    <div className="flex items-center space-x-4 mt-6 text-blue-600 font-bold text-xl">
      <button onClick={onPrev}>←</button>
      <button onClick={onNext}>→</button>
    </div>
  );
}
