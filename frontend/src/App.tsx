import {
  useState,
  useEffect,
  useRef,
  type ChangeEvent,
  type SubmitEvent,
} from "react";
import { HeaderCard } from "@/components/HeaderCard";
import { ArtworkUploadCard } from "@/components/ArtworkUploadCard";
import { PredictionResults } from "@/components/PredictionResults";
import { applyPaintingTheme } from "@/lib/extract-theme";
import { type PredictionResponse } from "@/types/classification";

const API_URL = "http://127.0.0.1:8000/api/classify/";

export default function App() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [results, setResults] = useState<PredictionResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const resultsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (results && window.innerWidth < 1024) {
      resultsRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [results]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const objectUrl = URL.createObjectURL(file);
    setSelectedFile(file);
    setPreviewUrl(objectUrl);
    setResults(null);
    setError("");
    applyPaintingTheme(objectUrl);
  };

  const handleClassify = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedFile) return;

    setLoading(true);
    setError("");

    const formData = new FormData();
    formData.append("image", selectedFile);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to classify artwork.");
      }

      setResults(data.predictions);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not connect to Django backend.",
      );
    } finally {
      setLoading(false);
    }
  };

  const hasResults = Boolean(results);

  return (
    <div className="min-h-screen bg-background py-10 px-4 sm:px-8 text-foreground transition-colors duration-300">
      <div
        className={`mx-auto space-y-8 transition-all duration-300 ${
          hasResults ? "max-w-6xl" : "max-w-2xl"
        }`}
      >
        <HeaderCard />

        <div
          className={
            hasResults
              ? "grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch"
              : "w-full"
          }
        >
          <ArtworkUploadCard
            selectedFile={selectedFile}
            previewUrl={previewUrl}
            loading={loading}
            error={error}
            onFileChange={handleFileChange}
            onSubmit={handleClassify}
          />

          {results && <PredictionResults ref={resultsRef} results={results} />}
        </div>
      </div>
    </div>
  );
}
