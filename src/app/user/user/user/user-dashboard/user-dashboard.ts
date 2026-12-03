import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './user-dashboard.html',
  styleUrl: './user-dashboard.css'
})
export class UserDashboard {
  userName = 'Shravani';
  todayDate = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  stats = [
    { label: 'My Designs', value: 12, icon: '🎨', color: 'linear-gradient(135deg, #7a1020, #ff6b8a)', sub: '+3 this week' },
    { label: 'Invitations Sent', value: 8, icon: '💌', color: 'linear-gradient(135deg, #6d28d9, #c084fc)', sub: '2 pending' },
    { label: 'Downloads', value: 25, icon: '⬇️', color: 'linear-gradient(135deg, #0e7490, #22d3ee)', sub: 'Most loved!' },
    { label: 'Favourites', value: 15, icon: '❤️', color: 'linear-gradient(135deg, #b45309, #fbbf24)', sub: 'Saved by you' },
  ];

  trending = [
    { title: 'Mauve Birthday Party', category: 'Birthday', emoji: '🎂', bg: 'linear-gradient(180deg, #f3e8ff, #d8b4fe)', likes: '2.4k' },
    { title: 'Royal Wedding - Rishabh & Naina', category: 'Wedding', emoji: '💍', bg: 'linear-gradient(180deg, #7a1020, #c46a6a)', likes: '5.1k' },
    { title: 'Blue Floral Farewell', category: 'Farewell', emoji: '🌸', bg: 'linear-gradient(180deg, #1e3a8a, #60a5fa)', likes: '1.8k' },
  ];

  recentDesigns = [
    { title: 'My Birthday Invite', date: '28 Nov 2026', status: 'Completed', color: '#dcfce7', text: '#166534' },
    { title: 'Sneha Wedding Card', date: '25 Nov 2026', status: 'In Progress', color: '#fef9c3', text: '#854d0e' },
    { title: 'Farewell - Nursing Batch', date: '20 Nov 2026', status: 'Completed', color: '#dcfce7', text: '#166534' },
  ];

  occasions = [
    { name: 'Wedding', emoji: '💍', count: '120+ Designs' },
    { name: 'Birthday', emoji: '🎂', count: '90+ Designs' },
    { name: 'Farewell', emoji: '🌸', count: '45+ Designs' },
    { name: 'Baby Shower', emoji: '👶', count: '60+ Designs' },
  ];
}