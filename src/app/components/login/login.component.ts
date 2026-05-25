import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
  
  // Declaring our form group
  loginForm!: FormGroup;

  // We inject the Router service so we can redirect to the dashboard page
  constructor(private router: Router) { }

  ngOnInit(): void {
    // Initializing the Reactive Form with validation rules
    this.loginForm = new FormGroup({
      name: new FormControl('', [
        Validators.required, 
        Validators.minLength(3) // Name must be at least 3 characters
      ]),
      email: new FormControl('', [
        Validators.required, 
        Validators.email // Must be a valid email format
      ]),
      password: new FormControl('', [
        Validators.required, 
        Validators.minLength(6) // Password must be at least 6 characters
      ])
    });
  }

  // Helper getters to easily access form controls in the HTML template
  get name() { return this.loginForm.get('name'); }
  get email() { return this.loginForm.get('email'); }
  get password() { return this.loginForm.get('password'); }

  // This runs when the student clicks the Login button
  onSubmit(): void {
    if (this.loginForm.valid) {
      console.log('Login successful! Form values:', this.loginForm.value);
      
      // Save the name in localStorage so we can display it nicely on the dashboard
      localStorage.setItem('studentName', this.loginForm.value.name);
      
      // Navigate to the dashboard route
      this.router.navigate(['/dashboard']);
    } else {
      // Mark all fields as touched if form is invalid to show validation errors
      this.loginForm.markAllAsTouched();
    }
  }
}
