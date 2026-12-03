import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-my-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './my-profile.html',
  styleUrl: './my-profile.css'
})
export class MyProfile {
  isEditing = false;
  showFun = false;

  user = {
    name: 'Shravani',
    tagline: 'Queen of Invitations 👑',
    email: 'shravani@gmail.com',
    phone: '+91 98765 43210',
    city: 'Solapur, Maharashtra',
    birthday: '12 Oct',
    image: 'my1.jpeg', // 👈 Your photo
    cover: 'my2.jpeg', // 👈 Your cover photo
    level: 'Gold Creator',
    points: 850,
    designs: 12,
    likes: 240,
    followers: 1200
  };

  // Funny titles - changes on click
  funTitles = [
    'Queen of Invitations 👑',
    'Party Planner Extraordinaire 🎉',
    'Card Ki Rani 👸',
    'Design Wali Didi ✨',
    'Invitation Superstar 🌟',
    'Procrastinator Level: Pro 😴'
  ];
  titleIndex = 0;

  badges = [
    { emoji: '🏆', title: 'Top Creator', desc: 'Made 10+ designs' },
    { emoji: '❤️', title: 'Loved', desc: 'Got 200+ likes' },
    { emoji: '🎂', title: 'Birthday Star', desc: '5 Birthday cards' },
    { emoji: '💍', title: 'Wedding Pro', desc: '3 Wedding cards' },
    { emoji: '🔥', title: 'On Fire', desc: '7 days active' },
    { emoji: '🌟', title: 'Superstar', desc: '1000+ followers' },
  ];

  myPhotos = ['my1.jpeg', 'my2.jpeg', 'my3.jpeg', 'my4.jpeg', 'my5.jpeg', 'my6.jpeg'];

  changeTitle() {
    this.titleIndex = (this.titleIndex + 1) % this.funTitles.length;
    this.user.tagline = this.funTitles[this.titleIndex];
  }

  changePhoto(photo: string) {
    this.user.image = photo;
  }

  toggleEdit() {
    this.isEditing = !this.isEditing;
  }

  saveProfile() {
    this.isEditing = false;
    alert('Profile Saved! You look cute today 😍');
  }

  surpriseMe() {
    this.showFun = true;
    setTimeout(() => this.showFun = false, 3000);
  }
}