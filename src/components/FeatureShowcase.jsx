import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const features = [
  {
    title: "TEXT HEADING DISPLAY",
    description: [
      "Lorem ipsum dolor sit amet consectetur adipiscing elit, sed do eiusmod.",
      "Ut enim minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip.",
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque.",
      "Excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit.",
    ],
    image: "https://picsum.photos/300/600?random=1",
  },
  {
    title: "ANOTHER HEADING",
    description: [
      "Second feature example description goes here.",
      "All text updates when you switch feature.",
      "Supports multiple bullet points.",
    ],
    image: "https://picsum.photos/300/600?random=2",
  },
  {
    title: "THIRD HEADING",
    description: [
      "Third showcase feature with different text.",
      "Auto switches when scrolling.",
    ],
    image: "https://picsum.photos/300/600?random=3",
  },
];

export default function FeatureShowcase() {
  const [active, setActive] = useState(0);
  const showcaseRef = useRef(null);

  // Scroll auto-switch logic
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let index = 0;
          const interval = setInterval(() => {
            setActive((prev) => {
              if (prev === features.length - 1) {
                clearInterval(interval);
                return prev;
              }
              return prev + 1;
            });
          }, 2000);
        }
      },
      { threshold: 0.5 }
    );
    if (showcaseRef.current) observer.observe(showcaseRef.current);
    return () => observer.disconnect();
  }, []);

  const prevFeature = () =>
    setActive((prev) => (prev === 0 ? features.length - 1 : prev - 1));
  const nextFeature = () =>
    setActive((prev) => (prev === features.length - 1 ? 0 : prev + 1));

  return (
    <section
      ref={showcaseRef}
      className="relative flex flex-col lg:flex-row items-center justify-center gap-10 px-6 py-12 lg:sticky lg:top-0 bg-white"
    >
      {/* Left: Text + Arrows */}
      <div className="flex-1">
        <p className="text-sm mb-2">Feature No. {active + 1}</p>
        <h2 className="text-2xl font-bold mb-4">{features[active].title}</h2>
        <ul className="list-disc list-inside space-y-2 mb-6">
          {features[active].description.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ul>
        <div className="flex gap-2">
          <button
            onClick={prevFeature}
            className="p-2 border rounded hover:bg-gray-100"
          >
            <ChevronLeft />
          </button>
          <button
            onClick={nextFeature}
            className="p-2 border rounded hover:bg-gray-100"
          >
            <ChevronRight />
          </button>
        </div>
      </div>

      {/* Middle: iPhone Frame */}
      <div className="flex-1 flex justify-center">
        <svg
          viewBox="0 0 400 800"
          className="w-[220px] h-[440px] lg:w-[280px] lg:h-[560px]"
        >
          {/* Phone body */}
          <rect
            x="5"
            y="5"
            width="390"
            height="790"
            rx="60"
            ry="60"
            stroke="black"
            strokeWidth="10"
            fill="white"
          />
          {/* Notch */}
          <rect x="120" y="5" width="160" height="25" rx="10" fill="black" />
          {/* Screen */}
          <foreignObject x="20" y="40" width="360" height="740">
            <img
              src={features[active].image}
              alt="feature"
              className="w-full h-full object-cover rounded-[40px]"
            />
          </foreignObject>
        </svg>
      </div>

      {/* Right: Feature List */}
      <div className="flex-1">
        <h3 className="font-bold mb-4">Feature Showcase</h3>
        <ul className="space-y-2">
          {features.map((f, i) => (
            <li
              key={i}
              onClick={() => setActive(i)}
              className={`cursor-pointer ${
                active === i ? "text-blue-600 font-semibold" : ""
              }`}
            >
              Feature {i + 1} : {f.title}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
