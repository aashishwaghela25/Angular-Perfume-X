import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { AuthModule } from './features/auth/auth.module';
import { HomeModule } from './features/home/home.module';
import { SharedModule } from './shared/shared.module';
import { AllbrandsModule } from './features/allbrands/allbrands.module';
import { CategoryModule } from './features/category/category.module';

import { AuthInterceptor } from './core/auth.interceptor';
import { ProfileComponent } from './profile/profile.component';
import { Pagenotfound404Component } from './features/pagenotfound404/pagenotfound404.component';
import { AllbrandsComponent } from './features/allbrands/allbrands.component';
import { AddtocartModule } from './features/addtocart/addtocart.module';
import { OrdersModule } from './features/orders/orders.module';
import { ViewproductModule } from './features/viewproduct/viewproduct.module';
import { AttarComponent } from './features/attar/attar/attar.component';
import { BathandbodycareModule } from './features/bathandbodycare/bathandbodycare.module';
import { HomefragranceModule } from './features/homefragrance/homefragrance.module';

@NgModule({
  declarations: [
    AppComponent,
    ProfileComponent,
    Pagenotfound404Component,
    AllbrandsComponent,
    AttarComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    SharedModule,
    AuthModule,
    HomeModule,
    CategoryModule,
    AllbrandsModule,
    AddtocartModule,
    ViewproductModule,
    OrdersModule,
    BathandbodycareModule,
    HomefragranceModule,
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true,
    },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
