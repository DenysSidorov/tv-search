import axios from 'axios';
import type { SearchResult, Show } from './types';
import { BASE_URL, REQUEST_TIMEOUT } from '@/application/constants.ts';

export const api = axios.create({ baseURL: BASE_URL, timeout: REQUEST_TIMEOUT });

export async function searchShows(query: string, signal: AbortSignal): Promise<Show[]> {
  const { data } = await api.get<SearchResult[]>('/search/shows', { params: { q: query }, signal });
  return data.map((result) => result.show);
}

export async function getShowDetails(id: number, signal: AbortSignal): Promise<Show> {
  const { data } = await api.get<Show>(`/shows/${id}`, { params: { embed: 'cast' }, signal });
  return data;
}
