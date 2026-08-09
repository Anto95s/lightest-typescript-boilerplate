import Home from './pages/Home/Home';
import About from './pages/About/About';
import type { Page } from './pages/Pages';

const routes: Record<string, Page> = {
    '/': Home,
    '/about': About
};

export default routes;