// src/App.jsx
import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const features = [
  {
    id: 1,
    title: "TEXT HEADING DISPLAY",
    description: [
      "Lorem ipsum dolor sit amet consectetur adipiscing elit, sed do eiusmod.",
      "Ut enim minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip.",
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque.",
      "Excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit."
    ],
    image: "/assests/iphone.png"
  },
  {
    id: 2,
    title: "ANOTHER HEADING",
    description: [
      "Another feature description goes here.",
      "It has multiple points explaining the functionality."
    ],
    image: "/assests/iphone.png"
  },
  {
    id: 3,
    title: "THIRD HEADING",
    description: [
      "Third feature with some details.",
      "Still more points to show clarity."
    ],
    image: "/assests/iphone.png"
  },
  {
    id: 4,
    title: "FOURTH HEADING",
    description: [
      "This one also switches as you scroll.",
      "Looks just like the Apple style showcase."
    ],
    image: "/assests/iphone.png"
  },
  {
    id: 5,
    title: "FIFTH HEADING",
    description: [
      "Final feature in the sequence.",
      "After this, normal scrolling continues."
    ],
    image: "/assests/iphone.png"
  }
];


function App() {
  const [current, setCurrent] = useState(0);
  const containerRef = useRef(null);

  const nextFeature = () =>
    setCurrent((prev) => (prev + 1) % features.length);
  const prevFeature = () =>
    setCurrent((prev) => (prev - 1 + features.length) % features.length);

  // Auto-switch on scroll
  useEffect(() => {
    const handleScroll = () => {
      const section = containerRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      if (rect.top <= windowHeight / 3 && rect.bottom >= windowHeight / 3) {
        const progress =
          (windowHeight / 3 - rect.top) / (rect.height - windowHeight / 3);
        const newIndex = Math.min(
          features.length - 1,
          Math.max(0, Math.floor(progress * features.length))
        );
        setCurrent(newIndex);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      ref={containerRef}
      className="flex items-center justify-center min-h-screen bg-white px-10 sticky top-0"
    >
      {/* Left Section - Feature Info */}
      <div className="w-1/3 space-y-6">
        <p className="text-blue-500 font-medium">
          Feature No. {features[current].id}
        </p>
        <h2 className="text-2xl font-bold">{features[current].title}</h2>
        <ul className="list-disc ml-5 text-gray-500 space-y-2">
          {features[current].description.map((point, idx) => (
            <li key={idx}>{point}</li>
          ))}
        </ul>

        {/* Navigation Arrows */}
        <div className="flex gap-6 pt-4">
          <button onClick={prevFeature} className="text-blue-500">
            <ChevronLeft size={28} />
          </button>
          <button onClick={nextFeature} className="text-blue-500">
            <ChevronRight size={28} />
          </button>
        </div>
      </div>

      {/* Middle - Feature Image */}
      <div className="w-1/3 flex justify-center">
        <img
          src={features[current].image}
          alt="Feature"
          className="w-[300px] rounded-xl shadow-lg"
        />
      </div>

      {/* Right Section - Feature Showcase */}
      <div className="w-1/3 pl-10">
        <h3 className="text-lg font-semibold mb-6">Feature Showcase</h3>
        <ul className="space-y-4">
          {features.map((f, idx) => (
            <li
              key={f.id}
              className={`cursor-pointer pl-4 border-l-2 ${
                idx === current
                  ? "border-blue-500 text-blue-500 font-semibold"
                  : "border-transparent text-gray-500"
              }`}
              onClick={() => setCurrent(idx)}
            >
              Feature {f.id} : {f.title}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;