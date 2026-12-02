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
import { type PredictionResponse } from "@/types/classification";
import { applyPaintingTheme, resetPaintingTheme } from "@/lib/extract-theme";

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

  const processFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      setError("Please upload a valid image file (JPG, PNG, or WEBP).");
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setSelectedFile(file);
    setPreviewUrl(objectUrl);
    setResults(null);
    setError("");
    applyPaintingTheme(objectUrl);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
    e.target.value = "";
  };

  const handleReset = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setResults(null);
    setError("");
    resetPaintingTheme();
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
          hasResults ? "max-w-6xl" : "max-w-4xl"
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
            hasResults={hasResults}
            error={error}
            onFileChange={handleFileChange}
            onFileDrop={processFile}
            onReset={handleReset}
            onSubmit={handleClassify}
          />

          {results && <PredictionResults ref={resultsRef} results={results} />}
        </div>
      </div>
    </div>
  );
}
