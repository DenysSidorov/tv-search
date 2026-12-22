import type { Show } from '@/api/types';

export function createShow(overrides: Partial<Show> = {}): Show {
  return {
    id: 1,
    name: 'Under the Dome',
    language: 'English',
    genres: ['Drama', 'Science-Fiction', 'Thriller'],
    status: 'Ended',
    runtime: 60,
    averageRuntime: 60,
    premiered: '2013-06-24',
    ended: '2015-09-10',
    officialSite: 'http://www.cbs.com/shows/under-the-dome/',
    schedule: { time: '22:00', days: ['Thursday'] },
    rating: { average: 6.5 },
    network: { name: 'CBS' },
    webChannel: null,
    image: {
      medium: 'https://static.tvmaze.com/medium/1.jpg',
      original: 'https://static.tvmaze.com/original/1.jpg',
    },
    summary: '<p><b>Under the Dome</b> is the story of a small town.</p>',
    _embedded: {
      cast: [
        {
          person: { id: 10, name: 'Mike Vogel', image: null },
          character: { id: 11, name: 'Dale "Barbie" Barbara' },
        },
      ],
    },
    ...overrides,
  };
}
