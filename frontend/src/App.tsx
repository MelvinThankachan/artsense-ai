import {
  useState,
  useEffect,
  useRef,
  type ChangeEvent,
  type FormEvent,
} from "react";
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
// import { Progress } from "@/components/ui/progress";
import { ModeToggle } from "./components/ui/mode-toggle";
import { LabeledProgress } from "@/components/ui/labeled-progress";
import { applyPaintingTheme, resetPaintingTheme } from "@/lib/extract-theme";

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
    <div className="min-h-screen bg-background py-10 px-4 sm:px-8 text-foreground transition-colors duration-300">
      <div
        className={`mx-auto space-y-8 transition-all duration-300 ${
          hasResults ? "max-w-6xl" : "max-w-2xl"
        }`}
      >
        {/* Header */}
        <Card className="relative">
          <div className="absolute top-4 right-4">
            <ModeToggle />
          </div>

          <CardHeader className="text-center space-y-2 pt-10 sm:pt-6">
            <div className="mx-auto inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium">
              <Palette className="w-3.5 h-3.5" />
              <span>SigLIP2 · 137 WikiArt Movements</span>
            </div>
            <CardTitle className="text-3xl font-bold tracking-tight">
              ArtSense AI
            </CardTitle>
            <CardDescription className="text-muted-foreground text-sm">
              Upload a painting to identify its broad artistic era and specific
              movement
            </CardDescription>
          </CardHeader>
        </Card>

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
                  <label className="flex flex-col flex-1 items-center justify-center border-2 border-dashed border-border rounded-lg p-6 cursor-pointer hover:border-primary/60 hover:bg-muted/50 transition-colors">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    {previewUrl ? (
                      <div className="space-y-3 text-center my-auto">
                        <img
                          src={previewUrl}
                          alt="Selected artwork"
                          className="max-h-96 mx-auto rounded-md object-contain shadow-sm"
                        />
                        <p className="text-xs text-muted-foreground flex items-center justify-center gap-1.5">
                          <ImageIcon className="w-3.5 h-3.5" />
                          {selectedFile?.name} (click to change)
                        </p>
                      </div>
                    ) : (
                      <div className="text-center space-y-2 py-8">
                        <Upload className="w-8 h-8 mx-auto text-muted-foreground" />
                        <p className="text-sm font-medium text-foreground">
                          Click to choose an artwork image
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Supports oil paintings, sketches, prints, and digital
                          art
                        </p>
                      </div>
                    )}
                  </label>

                  <Button
                    type="submit"
                    className="w-full cursor-pointer disabled:pointer-events-auto disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground disabled:opacity-100 disabled:border disabled:border-border"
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
              <Card className="border-destructive/50 bg-destructive/10">
                <CardContent className="pt-6 flex items-center gap-2 text-destructive text-sm">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Column: Prediction Results (Appears once results exist) */}
          {results && (
            <div
              ref={resultsRef}
              className="flex flex-col justify-between space-y-6 h-full scroll-mt-6"
            >
              {/* Primary Era Highlight */}
              <Card className="bg-primary text-primary-foreground border-primary shadow-md">
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto mb-1">
                    <Badge
                      variant="secondary"
                      className="bg-primary-foreground/15 text-primary-foreground hover:bg-primary-foreground/20 border-transparent"
                    >
                      Primary Art Era
                    </Badge>
                  </div>
                  <CardTitle className="text-2xl text-primary-foreground">
                    {results.broad_eras[0].era}
                  </CardTitle>
                  <CardDescription className="text-base font-semibold text-primary-foreground/85">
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
                <CardContent className="space-y-3">
                  {results.broad_eras.map((item) => (
                    <LabeledProgress
                      key={item.era}
                      value={item.confidence}
                      label={item.era}
                      displayValue={`${item.confidence}%`}
                    />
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
                <CardContent className="space-y-3">
                  {results.top_styles.map((item) => {
                    const relativeWidth =
                      (item.confidence / results.top_styles[0].confidence) *
                      100;
                    return (
                      <LabeledProgress
                        key={item.style}
                        value={relativeWidth}
                        label={item.style}
                        sublabel={item.era}
                        displayValue={`${item.confidence}%`}
                      />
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
