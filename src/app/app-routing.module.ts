import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { SignupComponent } from './features/auth/signup/signup.component';
import { HomeComponent } from './features/home/home.component';
import { ResetPasswordComponent } from './features/auth/reset-password/reset-password.component';
import { ForgotPasswordComponent } from './features/auth/forgot-password/forgot-password.component';

import { ProfileComponent } from './profile/profile.component';
import { authGuard } from './core/auth.guard';
import { Pagenotfound404Component } from './features/pagenotfound404/pagenotfound404.component';
import { AllbrandsComponent } from './features/allbrands/allbrands.component';
import { BrandpageComponent } from './features/allbrands/brandpage/brandpage.component';
import { CategorypageComponent } from './features/category/categorypage/categorypage.component';
import { CartComponent } from './features/addtocart/cart/cart.component';
import { ViewproductdetailsComponent } from './features/viewproduct/viewproductdetails/viewproductdetails.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    component: HomeComponent,
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'signup',
    component: SignupComponent,
  },
  {
    path: 'forgot-password',
    component: ForgotPasswordComponent,
  },
  {
    path: 'reset-password',
    component: ResetPasswordComponent,
  },
  {
    path: 'profile',
    component: ProfileComponent,
    canActivate: [authGuard],
  },
  {
    path: 'allbrands',
    component: AllbrandsComponent,
  },
  {
    path: 'allbrands/:brand',
    component: BrandpageComponent,
  },
  {
    path: 'category/:categoryName',
    component: CategorypageComponent,
  },
  {
    path: 'cart',
    component: CartComponent,
  },
  {
    path: 'viewproductdetails/:id',
    component: ViewproductdetailsComponent,
  },
  {
    path: '**',
    component: Pagenotfound404Component,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
