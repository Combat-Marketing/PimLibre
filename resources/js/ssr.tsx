import { createInertiaApp } from '@inertiajs/react';
import createServer from '@inertiajs/react/server';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import ReactDOMServer from 'react-dom/server';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

createServer((page) =>
    createInertiaApp({
        page,
        render: ReactDOMServer.renderToString,
        title: (title) => (title ? `${title} - ${appName}` : appName),
        resolve: (name) => {
            const pages = import.meta.glob([
                './pages/**/*.tsx',
                '../../bundles/*/resources/js/Pages/**/*.tsx',
            ]);

            let path = `./pages/${name}.tsx`;

            if (name.startsWith('Admin/')) {
                path = `../../bundles/Admin/resources/js/Pages/${name}.tsx`;
            }

            return resolvePageComponent(path, pages);
        },
        setup: ({ App, props }) => {
            return <App {...props} />;
        },
    }),
);
