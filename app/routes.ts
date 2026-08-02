import { Home } from './pages/Home/Home.ts';
import { About } from './pages/About/About.ts';

const routes: Record<string, () => string> = {
    '/': Home,
    '/about': About
};

export default routes;