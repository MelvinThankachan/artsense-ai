import { type ChangeEvent, type SubmitEvent } from "react";
import {
  Upload,
  Sparkles,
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

interface ArtworkUploadCardProps {
  selectedFile: File | null;
  previewUrl: string | null;
  loading: boolean;
  error: string;
  onFileChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: SubmitEvent<HTMLFormElement>) => void;
}

export function ArtworkUploadCard({
  selectedFile,
  previewUrl,
  loading,
  error,
  onFileChange,
  onSubmit,
}: ArtworkUploadCardProps) {
  return (
    <div className="flex flex-col space-y-4 h-full">
      <Card className="flex flex-col flex-1">
        <CardHeader>
          <CardTitle className="text-lg">Artwork Input</CardTitle>
          <CardDescription>
            Select a JPG, PNG, or WEBP painting image for style classification
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col flex-1">
          <form
            onSubmit={onSubmit}
            className="flex flex-col flex-1 justify-between space-y-4"
          >
            <label className="flex flex-col flex-1 items-center justify-center border-2 border-dashed border-border rounded-lg p-6 cursor-pointer hover:border-primary/60 hover:bg-muted/50 transition-colors">
              <input
                type="file"
                accept="image/*"
                onChange={onFileChange}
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
                    Supports oil paintings, sketches, prints, and digital art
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
  );
}
