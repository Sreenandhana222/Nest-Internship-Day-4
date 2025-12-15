import { Routes } from '@angular/router';
import { Card } from './card/card';
import { Navbar } from './navbar/navbar';
import { Footer } from './footer/footer';
import { Singleviewlist } from './singleviewlist/singleviewlist';

import { Home } from './home/home';
import { Cart } from './cart/cart';
import { About } from './about/about';
import { Contact } from './contact/contact';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'card', component: Card },
    { path: 'cart', component: Cart },
    { path: 'about', component: About },
    { path: 'contact', component: Contact },
    { path: 'navbar', component: Navbar },
    { path: 'footer', component: Footer },
    { path: 'singleview-list/:titleid', component: Singleviewlist }
];
