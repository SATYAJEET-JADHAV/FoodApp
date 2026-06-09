import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Landing } from './pages/landing/landing';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Gallery } from './pages/gallery/gallery';
import { Login } from './pages/login/login';
import { Signup } from './pages/signup/signup';
import { Veg } from './pages/veg/veg';
import { Nonveg } from './pages/nonveg/nonveg';
import { Drinks } from './pages/drinks/drinks';
import { Cart } from './pages/cart/cart';

const routes: Routes = [
  { path: '', redirectTo: 'landing', pathMatch: 'full' },
  { path: 'landing', component: Landing },
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'gallery', component: Gallery },
  { path: 'login', component: Login },
  { path: 'signup', component: Signup },
  { path: 'veg', component: Veg },
  { path: 'nonveg', component: Nonveg },
  { path: 'drinks', component: Drinks },
  { path: 'cart', component: Cart },
  { path: '**', redirectTo: 'landing' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }