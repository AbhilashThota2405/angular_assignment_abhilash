import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule, FormsModule } from '@angular/forms'; // Required for Reactive Forms and ngModel search input
import { HttpClientModule } from '@angular/common/http'; // Required for making API calls to JSONPlaceholder

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    DashboardComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule, // Registered for LoginComponent
    FormsModule,         // Registered for search ngModel in DashboardComponent
    HttpClientModule     // Registered for our UserService API calls
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
