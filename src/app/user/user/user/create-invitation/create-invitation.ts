import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-create-invitation',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './create-invitation.html',
  styleUrl: './create-invitation.css'
})
export class CreateInvitation {
  title = 'Shravani Birthday Party';
  names = 'Shravani Yadav';
  date = '2026-10-12';
  time = '06:00 PM';
  venue = 'Satara, Maharashtra';
  message = 'Good Food + Great Vibes + Special People - Lets Celebrate!';
  hostName = 'Hosted By - Yadav Family';

  selectedOccasion = 'Birthday';
  selectedTheme = 0;
  selectedFont = 'Georgia, serif';

  occasions = [
    { name: 'Birthday', emoji: '🎂', tag: 'Celebrate You!', hint: 'Cake & Fun', text: 'Good Food + Great Vibes + Special People - Lets Celebrate!' },
    { name: 'Wedding', emoji: '💍', tag: 'Forever Begins', hint: 'Royal & Elegant', text: 'Together, Forever Begins - Two Hearts, One Soul!' },
    { name: 'Engagement', emoji: '❤️', tag: 'She Said Yes!', hint: 'Love & Rings', text: 'Forever Starts Now - Ring Ceremony Celebration!' },
    { name: 'Baby Shower', emoji: '👶', tag: 'Welcome Baby!', hint: 'Cute & Soft', text: 'A Little Star Is Coming - Welcome Baby!' },
    { name: 'Farewell', emoji: '🌸', tag: 'New Beginning', hint: 'Memories', text: 'Every End Is A New Beginning - We Will Miss You!' },
    { name: 'Anniversary', emoji: '💞', tag: 'Years Of Love', hint: 'Golden Memories', text: 'Still In Love After All These Years!' },
    { name: 'Festival', emoji: '🪔', tag: 'Lights & Love', hint: 'Diwali & Joy', text: 'Lights, Love & Family - Festival Celebration!' },
    { name: 'Graduation', emoji: '🎓', tag: 'We Did It!', hint: 'Proud Moment', text: 'We Did It! - Class Of 2026 Graduation Day!' },
  ];

  themes = [
    { name: 'Mauve Dream', bg: 'linear-gradient(180deg, #f3e8ff, #d8b4fe)', emoji: '🎂', accent: '#7c3aed' },
    { name: 'Royal Red', bg: 'linear-gradient(180deg, #7a1020, #ff6b8a)', emoji: '💍', accent: '#7a1020' },
    { name: 'Blue Floral', bg: 'linear-gradient(180deg, #1e3a8a, #60a5fa)', emoji: '🌸', accent: '#1e3a8a' },
    { name: 'Golden Luxury', bg: 'linear-gradient(180deg, #92400e, #f59e0b)', emoji: '👑', accent: '#92400e' },
    { name: 'Pink Blush', bg: 'linear-gradient(180deg, #fce7f3, #f472b6)', emoji: '🍰', accent: '#db2777' },
    { name: 'Midnight', bg: 'linear-gradient(180deg, #0f172a, #38bdf8)', emoji: '✨', accent: '#0f172a' },
  ];

  fonts = [
    { name: 'Classic', value: 'Georgia, serif' },
    { name: 'Modern', value: 'Arial, sans-serif' },
    { name: 'Elegant', value: "'Times New Roman', serif" },
    { name: 'Fun', value: "'Comic Sans MS', cursive" },
  ];

  get currentOccasion() {
    return this.occasions.find(o => o.name === this.selectedOccasion) || this.occasions[0];
  }
  get currentTheme() { return this.themes[this.selectedTheme]; }

  selectOccasion(o: any) {
    this.selectedOccasion = o.name;
    this.message = o.text;
    this.title = o.name + ' Celebration';
  }
  selectTheme(i: number) { this.selectedTheme = i; }

  onSave() { alert(this.selectedOccasion + ' Invitation Saved Successfully! ✨'); }
  onDownload() { alert(this.selectedOccasion + ' Invitation Downloaded! 💌'); }
  onShare() { alert('Link Copied! Share with your friends 💌'); }
  onReset() {
    this.title = 'Shravani Birthday Party'; this.names = 'Shravani Yadav';
    this.message = 'Good Food + Great Vibes + Special People - Lets Celebrate!';
    this.selectedOccasion = 'Birthday'; this.selectedTheme = 0;
  }
}