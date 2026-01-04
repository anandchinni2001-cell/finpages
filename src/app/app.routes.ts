import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Service } from './components/service/service';
import { AboutUs } from './components/about-us/about-us';

export const routes: Routes = [
      { path: '', component: Home }, 
      {path:'services',component:Service} ,
       {path:'about',component:AboutUs} ,
];
