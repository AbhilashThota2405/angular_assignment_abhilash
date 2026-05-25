import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  // Free online API for student practice/testing
  private apiUrl = 'https://jsonplaceholder.typicode.com/users';

  // Injected the HttpClient here so we can make web requests
  constructor(private http: HttpClient) { }

  // Method to fetch all users. It returns an Observable, which is like a promise
  // that we can subscribe to in our dashboard component.
  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
