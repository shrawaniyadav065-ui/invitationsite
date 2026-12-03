import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-logout',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './logout.html',
  styleUrl: './logout.css'
})
export class Logout {
  userName = 'Shravani';
  userImage = 'my1.jpeg'; // 👈 Your photo here
  countdown = 5;
  isLoggingOut = false;
  showGoodbye = false;
  selectedReason = '';

  reasons = [
    { emoji: '😴', label: 'Taking a Break' },
    { emoji: '💻', label: 'Work Done' },
    { emoji: '🔒', label: 'Privacy' },
    { emoji: '👋', label: 'Just Leaving' },
  ];

  constructor(private router: Router) {
    const saved = localStorage.getItem('loggedUser');
    if (saved) this.userName = saved;
  }

  selectReason(r: string) {
    this.selectedReason = r;
  }


  startLogout() {
    this.isLoggingOut = true;


    const timer = setInterval(() => {
      this.countdown--;
      if (this.countdown <= 0) {
        clearInterval(timer);
        this.doLogout();
      }
    }, 1000);
  }

  doLogout() {
    localStorage.removeItem('loggedUser');
    localStorage.removeItem('userEmail');
    this.showGoodbye = true;

    // After 2 sec go to Login page
    setTimeout(() => {
      this.router.navigate(['/login']);
    }, 2500);
  }

  cancelLogout() {
    this.isLoggingOut = false;
    this.countdown = 5;
    this.router.navigate(['/my-designs']);
  }

  stayLoggedIn() {
    this.router.navigate(['/my-designs']);
  }
}