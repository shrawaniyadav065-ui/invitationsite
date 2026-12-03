import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-give-feedback',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './give-feedback.html',
  styleUrls: ['./give-feedback.css']
})
export class GiveFeedback {
  name: string = '';
  occasion: string = 'Birthday';
  mood: string = 'Loved It';
  rating: number = 5;
  message: string = '';
  msg: string = '';

  occasions = ['Birthday', 'Wedding', 'Festival', 'Baby Shower'];

  moods = [
    { name: 'Angry', emoji: '😡' },
    { name: 'Meh', emoji: '😐' },
    { name: 'Happy', emoji: '😊' },
    { name: 'Loved It', emoji: '😍' },
    { name: 'Mind Blown', emoji: '🤯' }
  ];

  setRating(star: number) {
    this.rating = star;
  }

  get moodEmoji() {
    const found = this.moods.find(m => m.name === this.mood);
    return found ? found.emoji : '😍';
  }

  async sendFeedback() {
    if (!this.name || !this.message) {
      alert('Please fill Your Name and Your Message!');
      return;
    }
    try {
      const res = await fetch('http://localhost:5000/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: this.name,
          occasion: this.occasion,
          mood: this.mood,
          rating: this.rating,
          message: this.message
        })
      });
      const data: any = await res.json();
      this.msg = data.message;
      alert('Feedback Sent Successfully!');
      this.name = ''; this.message = ''; this.rating = 5;
    } catch (err) {
      alert('Backend is not running! Start node index.js');
    }
  }
}