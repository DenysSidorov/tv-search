export interface Image {
  medium: string;
  original: string;
}

export interface Channel {
  name: string;
}

export interface Show {
  id: number;
  name: string;
  language: string | null;
  genres: string[];
  status: string | null;
  runtime: number | null;
  averageRuntime: number | null;
  premiered: string | null;
  ended: string | null;
  officialSite: string | null;
  schedule: { time: string; days: string[] };
  rating: { average: number | null };
  network: Channel | null;
  webChannel: Channel | null;
  image: Image | null;
  summary: string | null;
  _embedded?: { cast?: CastMember[] };
}

export interface SearchResult {
  score: number;
  show: Show;
}

export interface CastMember {
  person: { id: number; name: string; image: Image | null };
  character: { id: number; name: string };
}
