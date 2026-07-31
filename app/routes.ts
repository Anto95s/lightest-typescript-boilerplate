import { Home } from './pages/Home/Home.ts';
import { About } from './pages/About/index.ts';

const routes: Record<string, () => string> = {
    '/': Home,
    '/about': About
};

export default routes;