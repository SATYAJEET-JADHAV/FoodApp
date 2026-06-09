import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { App } from './app';
import { AppRoutingModule } from './app-routing-module';

import { Home } from './pages/home/home';
import { Landing } from './pages/landing/landing';
import { About } from './pages/about/about';
import { Gallery } from './pages/gallery/gallery';
import { Login } from './pages/login/login';
import { Signup } from './pages/signup/signup';
import { Veg } from './pages/veg/veg';
import { Nonveg } from './pages/nonveg/nonveg';
import { Drinks } from './pages/drinks/drinks';
import { Cart } from './pages/cart/cart';

@NgModule({
  declarations: [
    App,
    Home,
    Landing,
    About,
    Gallery,
    Login,
    Signup,
    Veg,
    Nonveg,
    Drinks,
    Cart
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [App]
})
export class AppModule { }