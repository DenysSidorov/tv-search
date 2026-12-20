import type { RouteObject } from 'react-router';
import { SearchShowsPage } from '@/pages/search-shows/SearchShowsPage.tsx'
import { ShowDetailsPage } from '@/pages/ShowDetailsPage.tsx';
import { Layout } from '@/shared/components/Layout/Layout';
import { NotFoundPage } from '@/pages/NotFoundPage.tsx';
import { NotificationErrorBlock } from '@/shared/components/NotificationErrorBlock/NotificationErrorBlock.tsx';

export const routes: RouteObject[] = [
    {
        element: <Layout />,
        children: [
            {
                errorElement: <NotificationErrorBlock />,
                children: [
                    { index: true, element: <SearchShowsPage /> },
                    { path: 'shows/:showId', element: <ShowDetailsPage /> },
                    { path: '*', element: <NotFoundPage /> },
                ],
            },
        ],
    },
];
