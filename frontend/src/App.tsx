import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  Upload,
  Sparkles,
  Palette,
  AlertCircle,
  Image as ImageIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const API_URL = "http://127.0.0.1:8000/api/classify/";

interface BroadEra {
  era: string;
  confidence: number;
}

interface SubStyle {
  style: string;
  era: string;
  confidence: number;
}

interface PredictionResponse {
  broad_eras: BroadEra[];
  top_styles: SubStyle[];
}

export default function App() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [results, setResults] = useState<PredictionResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setResults(null);
    setError("");
  };

  const handleClassify = async (e: FormEvent) => {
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
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-8 text-slate-900">
      <div
        className={`mx-auto space-y-8 transition-all duration-300 ${
          hasResults ? "max-w-6xl" : "max-w-2xl"
        }`}
      >
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-medium">
            <Palette className="w-3.5 h-3.5" />
            <span>SigLIP2 · 137 WikiArt Movements</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">ArtSense AI</h1>
          <p className="text-slate-500 text-sm">
            Upload a painting to identify its broad artistic era and specific
            movement
          </p>
        </div>

        {/* Dynamic Layout: Centered single-column before prediction, 2-column split after */}
        <div
          className={
            hasResults
              ? "grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch"
              : "w-full"
          }
        >
          {/* Left / Center Column: Upload Card */}
          <div className="flex flex-col space-y-4 h-full">
            <Card className="flex flex-col flex-1">
              <CardHeader>
                <CardTitle className="text-lg">Artwork Input</CardTitle>
                <CardDescription>
                  Select a JPG, PNG, or WEBP painting image for style
                  classification
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col flex-1">
                <form
                  onSubmit={handleClassify}
                  className="flex flex-col flex-1 justify-between space-y-4"
                >
                  <label className="flex flex-col flex-1 items-center justify-center border-2 border-dashed border-slate-300 rounded-lg p-6 cursor-pointer hover:border-slate-500 hover:bg-slate-50/80 transition">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    {previewUrl ? (
                      <div className="space-y-3 text-center">
                        <img
                          src={previewUrl}
                          alt="Selected artwork"
                          className="max-h-80 mx-auto rounded-md object-contain shadow-sm"
                        />
                        <p className="text-xs text-slate-500 flex items-center justify-center gap-1.5">
                          <ImageIcon className="w-3.5 h-3.5" />
                          {selectedFile?.name} (click to change)
                        </p>
                      </div>
                    ) : (
                      <div className="text-center space-y-2 py-8">
                        <Upload className="w-8 h-8 mx-auto text-slate-400" />
                        <p className="text-sm font-medium text-slate-700">
                          Click to choose an artwork image
                        </p>
                        <p className="text-xs text-slate-400">
                          Supports oil paintings, sketches, prints, and digital
                          art
                        </p>
                      </div>
                    )}
                  </label>

                  <Button
                    type="submit"
                    className="w-full"
                    disabled={!selectedFile || loading}
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    {loading ? "Analyzing Brushstrokes..." : "Classify Artwork"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Error Alert */}
            {error && (
              <Card className="border-red-200 bg-red-50">
                <CardContent className="pt-6 flex items-center gap-2 text-red-700 text-sm">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Column: Prediction Results (Appears once results exist) */}
          {results && (
            <div className="space-y-6">
              {/* Primary Era Highlight */}
              <Card className="border-slate-900/15 bg-white">
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto mb-1">
                    <Badge variant="default">Primary Art Era</Badge>
                  </div>
                  <CardTitle className="text-2xl">
                    {results.broad_eras[0].era}
                  </CardTitle>
                  <CardDescription className="text-base font-semibold text-slate-800">
                    {results.broad_eras[0].confidence}% Aggregated Confidence
                  </CardDescription>
                </CardHeader>
              </Card>

              {/* Broad Eras Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">
                    Broad Movement Distribution
                  </CardTitle>
                  <CardDescription>
                    Combined probability across related historical movements
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {results.broad_eras.map((item) => (
                    <div key={item.era} className="space-y-1.5">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{item.era}</span>
                        <span className="text-slate-600 font-semibold">
                          {item.confidence}%
                        </span>
                      </div>
                      <Progress value={Math.min(item.confidence, 100)} />
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Fine-Grained Top 5 Sub-Styles */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">
                    Top 5 Specific Styles (Across 137 Classes)
                  </CardTitle>
                  <CardDescription>
                    Bars scaled relative to the top sub-style match
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {results.top_styles.map((item) => {
                    const relativeWidth =
                      (item.confidence / results.top_styles[0].confidence) *
                      100;
                    return (
                      <div key={item.style} className="space-y-1.5">
                        <div className="flex items-center justify-between text-sm gap-2">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-medium">{item.style}</span>
                            <Badge
                              variant="secondary"
                              className="text-xs font-normal"
                            >
                              {item.era}
                            </Badge>
                          </div>
                          <span className="text-slate-600 font-semibold shrink-0">
                            {item.confidence}%
                          </span>
                        </div>
                        <Progress value={relativeWidth} />
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
