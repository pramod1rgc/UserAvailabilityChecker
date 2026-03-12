import { Injectable } from '@angular/core';
import { delay, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private existingUsernames = ['admin', 'user', 'test', 'angular'];

  checkUsernameAvailability(username: string): Observable<boolean> {
    // Simulate network latency of 800ms
    return of(this.existingUsernames.includes(username.toLowerCase())).pipe(
      delay(800)
    );
  }
}