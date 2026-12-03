import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-create-invitation',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './select-occasion.html',
  styleUrl: './select-occasion.css'
})
export class selectedOccasion {
  title = 'Shravani Birthday Party';
  names = 'Shravani Yadav';
  date = '2026-10-12';
  venue = 'Satara, Maharashtra';
  message = 'Good Food + Great Vibes + Special People - Lets Celebrate!';

  selectedOccasion = 'Birthday';

  occasions = [
    { name: 'Birthday', emoji: '🎂', tag: 'Celebrate You!', bg: 'linear-gradient(135deg, #f3e8ff, #d8b4fe)', dark: '#7c3aed', text: 'Good Food + Great Vibes + Special People - Lets Celebrate!', hint: 'Cake, Balloons & Fun' },
    { name: 'Wedding', emoji: '💍', tag: 'Forever Begins', bg: 'linear-gradient(135deg, #7a1020, #ff6b8a)', dark: '#7a1020', text: 'Together, Forever Begins - Two Hearts, One Soul!', hint: 'Royal & Elegant' },
    { name: 'Engagement', emoji: '❤️', tag: 'She Said Yes!', bg: 'linear-gradient(135deg, #831843, #f9a8d4)', dark: '#831843', text: 'Forever Starts Now - Ring Ceremony Celebration!', hint: 'Love & Rings' },
    { name: 'Baby Shower', emoji: '👶', tag: 'Welcome Baby!', bg: 'linear-gradient(135deg, #ffedd5, #fda4af)', dark: '#db2777', text: 'A Little Star Is Coming - Welcome Baby!', hint: 'Cute & Soft' },
    { name: 'Farewell', emoji: '🌸', tag: 'New Beginning', bg: 'linear-gradient(135deg, #1e3a8a, #60a5fa)', dark: '#1e3a8a', text: 'Every End Is A New Beginning - We Will Miss You!', hint: 'Memories & Goodbye' },
    { name: 'Anniversary', emoji: '💞', tag: 'Years Of Love', bg: 'linear-gradient(135deg, #854d0e, #facc15)', dark: '#854d0e', text: 'Still In Love After All These Years!', hint: 'Golden Memories' },
    { name: 'Festival', emoji: '🪔', tag: 'Lights & Love', bg: 'linear-gradient(135deg, #7c2d12, #f97316)', dark: '#7c2d12', text: 'Lights, Love & Family - Festival Celebration!', hint: 'Diwali & Joy' },
    { name: 'Graduation', emoji: '🎓', tag: 'We Did It!', bg: 'linear-gradient(135deg, #0f172a, #38bdf8)', dark: '#0f172a', text: 'We Did It! - Class Of 2026 Graduation Day!', hint: 'Proud Moment' },
  ];

  get currentOccasion() {
    return this.occasions.find(o => o.name === this.selectedOccasion) || this.occasions[0];
  }

  selectOccasion(o: any) {
    this.selectedOccasion = o.name;
    this.message = o.text;
    this.title = o.name === 'Birthday' ? 'Shravani Birthday Party' : o.name + ' Celebration';
  }

  onSave() { alert(this.selectedOccasion + ' Invitation Saved! ✨'); }
  onDownload() { alert(this.selectedOccasion + ' Invitation Downloaded! 💌'); }
}