import '../css/app.css';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { initializeTheme } from './hooks/use-appearance';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    resolve: (name) => {
        const pages = import.meta.glob([
            './pages/**/*.tsx',
            '../../bundles/*/resources/js/Pages/**/*.tsx',
        ]);

        let path = `./pages/${name}.tsx`;

        if (name.startsWith('Admin/')) {
            // Check if it's an Auth page
            if (name.startsWith('Admin/Auth/')) {
                path = `../../bundles/Admin/resources/js/Pages/Auth/${name.substring(11)}.tsx`;
            } else {
                path = `../../bundles/Admin/resources/js/Pages/${name.substring(6)}.tsx`;
            }
        }

        return resolvePageComponent(path, pages);
    },
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(
            <StrictMode>
                <App {...props} />
            </StrictMode>,
        );
    },
    progress: {
        color: '#4B5563',
    },
});

// This will set light / dark mode on load...
initializeTheme();
