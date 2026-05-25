import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit, OnDestroy {
  
  // Storage arrays for users
  users: any[] = [];
  filteredUsers: any[] = [];
  
  // Search and loading states
  searchQuery: string = '';
  isLoading: boolean = true;
  errorMessage: string = '';
  
  // Student's name to display in navbar
  studentName: string = '';

  // Store the subscription so we can clean it up when leaving the component
  private userSubscription!: Subscription;

  // Injected the user service and router
  constructor(
    private userService: UserService,
    private router: Router
  ) { }

  ngOnInit(): void {
    // 1. Get the name stored in localStorage during login
    this.studentName = localStorage.getItem('studentName') || 'Guest';

    // 2. Fetch users using the service and the Observable pattern
    this.userSubscription = this.userService.getUsers().subscribe({
      next: (data) => {
        this.users = data;
        this.filteredUsers = data; // Initially, show all users
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error fetching users:', error);
        this.errorMessage = 'Could not load users. Please check your internet connection!';
        this.isLoading = false;
      }
    });
  }

  // Simple filtering logic that runs whenever the user types in the search box
  onSearchChange(): void {
    const query = this.searchQuery.trim().toLowerCase();

    if (!query) {
      this.filteredUsers = this.users; // If search is empty, show everyone
    } else {
      this.filteredUsers = this.users.filter(user => {
        // Match username (case insensitive) OR check if the ID matches the query
        const usernameMatch = user.username.toLowerCase().includes(query);
        const idMatch = user.id.toString() === query; // exact match for ID
        
        return usernameMatch || idMatch;
      });
    }
  }

  // Clear search and reset table
  clearSearch(): void {
    this.searchQuery = '';
    this.filteredUsers = this.users;
  }

  // Handle Logout
  logout(): void {
    // Remove name from localStorage and go back to login screen
    localStorage.removeItem('studentName');
    this.router.navigate(['/login']);
  }

  // Clean up subscription to prevent memory leaks (good coding practice!)
  ngOnDestroy(): void {
    if (this.userSubscription) {
      this.userSubscription.unsubscribe();
    }
  }
}
