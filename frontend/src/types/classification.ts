export interface BroadEra {
  era: string;
  confidence: number;
}

export interface SubStyle {
  style: string;
  era: string;
  confidence: number;
}

export interface PredictionResponse {
  broad_eras: BroadEra[];
  top_styles: SubStyle[];
}
