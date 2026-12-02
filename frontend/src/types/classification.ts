export type BroadEra = {
  era: string;
  confidence: number;
};

export type SubStyle = {
  style: string;
  era: string;
  confidence: number;
};

export type PredictionResponse = {
  broad_eras: BroadEra[];
  top_styles: SubStyle[];
};
