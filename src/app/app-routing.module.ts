import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';

// Define the routes for the student assignment
const routes: Routes = [
  // When the user opens the app, redirect them to the login page first
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  
  // Login route
  { path: 'login', component: LoginComponent },
  
  // Dashboard route
  { path: 'dashboard', component: DashboardComponent },
  
  // Wildcard fallback (in case they type something random, go back to login)
  { path: '**', redirectTo: 'login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
