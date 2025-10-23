// src/pages/Home.jsx
import Beams from "../components/Beams";
import { useLanguage } from "../components/LanguageContext";
import translations from "../hooks/translations";

export default function Portfolio() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <>
      <div
        style={{
          width: "100%",
          height: "100vh",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Fon effekti */}
        <Beams
          beamWidth={2}
          beamHeight={15}
          beamNumber={12}
          lightColor="#ffffff"
          speed={2}
          noiseIntensity={1.75}
          scale={0.2}
          rotation={0}
        />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <h1 className=" text-3xl sm:text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
            {t.aboutme}
          </h1>
        </div>
      </div>
    </>
  );
}
