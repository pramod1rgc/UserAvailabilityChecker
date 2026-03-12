import { Component, inject, Signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import {UserService} from './services/user-service'
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { catchError, concat, debounceTime, distinctUntilChanged, map, Observable, of, startWith, switchMap } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';

type AvailabilityStatus = 'idle' | 'checking' | 'available' | 'taken';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet,ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'UserAvailabilityChecker';
 private userService = inject(UserService);
 usernameControl = new FormControl('',Validators.required);

 private status$ = this.usernameControl.valueChanges.pipe(
    // a. Performance: Debounce (wait for user to stop typing)
    debounceTime(400), 
    
    // b. Performance: Don't check if value hasn't actually changed
    distinctUntilChanged(), 

    // c. Logic: Switch to checking state immediately on new value
    switchMap(value => {
      if (!value || value.trim() === '') {
        return of('idle' as AvailabilityStatus);
      }
      // d. Async Check: SwitchMap cancels previous pending requests
      return concat(of('checking' as AvailabilityStatus),
       this.userService.checkUsernameAvailability(value).pipe(
        map(isTaken => (isTaken ? 'taken' : 'available') as AvailabilityStatus),
        // Handle potential API errors gracefully
        catchError(() => of('idle' as AvailabilityStatus)) 
         ));
    }),
    // Initial state
    startWith('idle' as AvailabilityStatus)
  );
   // 3. Modern State: Convert the Observable to a Signal
  // This eliminates the need for the AsyncPipe in this specific context
  status: Signal<AvailabilityStatus | undefined> = toSignal(this.status$, { initialValue: 'idle' });

  // Helper for template to check current state easily
  isState(state: AvailabilityStatus): boolean {
    return this.status() === state;
  }
  save() {
    console.log(JSON.stringify(this.usernameControl.value));
  }
}




