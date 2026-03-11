import { RouterLink, Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Results } from './results/results';


export const routes: Routes = [
    {
        path: '',
        component: Home,
    },

    {
        path: 'about',
        component: About,
    },

    {
        path: 'results',
        component: Results,
    },
    {
        path: '**',
        redirectTo: ''
    }
];


