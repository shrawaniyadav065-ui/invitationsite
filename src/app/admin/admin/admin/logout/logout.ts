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
  constructor(private router: Router) { }

  heartsCaught = 0;
  totalHearts = 3;
  score = 0;
  showGame = false;
  isLoggedOut = false;
  message = 'Are you sure you want to leave? 🥺';
  emojis = ['❤️', '💖', '💝', '💌', '✨', '🎀'];


  floatingHearts: any[] = [];

  moods = [
    { emoji: '😢', label: 'Sad to see you go!', votes: 12 },
    { emoji: '😍', label: 'Love this app!', votes: 45 },
    { emoji: '🥰', label: 'Will come back soon!', votes: 38 },
    { emoji: '😴', label: 'Just taking a break', votes: 20 },
  ];
  selectedMood: any = null;

  startGame() {
    this.showGame = true;
    this.heartsCaught = 0;
    this.score = 0;
    this.message = 'Catch 3 Hearts to Unlock Logout! ❤️';
    this.spawnHearts();
  }

  spawnHearts() {
    this.floatingHearts = [];
    for (let i = 0; i < 6; i++) {
      this.floatingHearts.push({
        id: i,
        emoji: this.emojis[Math.floor(Math.random() * this.emojis.length)],
        left: Math.floor(Math.random() * 85) + 5,
        top: Math.floor(Math.random() * 60) + 15,
        caught: false,
        isBomb: i === 5 // Last one is bomb 💣
      });
    }

    this.floatingHearts[5].emoji = '💣';
  }

  catchHeart(heart: any) {
    if (heart.caught) return;
    if (heart.isBomb) {
      this.message = 'Oho! Bomb lagla! 💣 -1 Heart! Try again!';
      this.heartsCaught = Math.max(0, this.heartsCaught - 1);
      this.score = Math.max(0, this.score - 50);
      heart.caught = true;
      return;
    }
    heart.caught = true;
    this.heartsCaught++;
    this.score += 100;
    if (this.heartsCaught >= this.totalHearts) {
      this.message = 'Yay! You Won! 🎉 Logout Unlocked!';
    } else {
      this.message = `Nice! ${this.heartsCaught}/3 Hearts Caught! ${3 - this.heartsCaught} left! ❤️`;
    }
  }

  selectMood(m: any) {
    this.selectedMood = m;
    m.votes++;
  }

  stayLoggedIn() {
    alert('Yay! You stayed! We love you! 🥰❤️');
    this.showGame = false;
    this.router.navigate(['/dashboard']);
  }

  confirmLogout() {
    if (this.heartsCaught < 3) {
      alert('First catch 3 hearts! ❤️ Game khelo!');
      this.startGame();
      return;
    }
    this.isLoggedOut = true;
    this.message = 'Logged Out Successfully! Bye Bye! 👋';
    setTimeout(() => {
      localStorage.clear();
      sessionStorage.clear();
      this.router.navigate(['/login']);
    }, 2000);
  }

  cancelLogout() {
    this.showGame = false;
    this.heartsCaught = 0;
    this.message = 'Are you sure you want to leave? 🥺';
    this.router.navigate(['/dashboard']);
  }
}