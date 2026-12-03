import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard {
  adminName = 'Shravani';
  adminImage = 'my1.jpeg';
  activeMenu = 'dashboard';
  isSidebarOpen = true;


  today = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });

  stats = [
    { icon: '💰', label: 'Revenue', value: '₹48,500', sub: '↑ 12% from yesterday', bar: 85, color: '#ff5a7a' },
    { icon: '🛍️', label: 'Orders', value: '128', sub: '8 new today', bar: 65, color: '#f59e0b' },
    { icon: '👥', label: 'Users', value: '2,450', sub: '45 joined today', bar: 72, color: '#a78bfa' },
    { icon: '🎨', label: 'Designs', value: '86', sub: '5 pending approval', bar: 45, color: '#34d399' },
  ];


  activities = [
    { img: 'my2.jpeg', text: 'Priya ordered Royal Wedding Card', time: '2 min ago', price: '₹499', dot: '#ff5a7a' },
    { img: 'my3.jpeg', text: 'Aarav gave 5⭐ review', time: '15 min ago', price: '⭐ 5.0', dot: '#f59e0b' },
    { img: 'my4.jpeg', text: 'Rahul joined as new user', time: '1 hr ago', price: 'New User', dot: '#34d399' },
    { img: 'my1.jpeg', text: 'Diwali Special got 120 sales!', time: '2 hr ago', price: '🔥 Hot', dot: '#ff5a7a' },
  ];

  topDesigns = [
    { rank: 1, name: 'Diwali Special', img: 'my3.jpeg', sales: 120, price: 199, trend: '🔥' },
    { rank: 2, name: 'Cute Birthday Card', img: 'my2.jpeg', sales: 82, price: 299, trend: '↑' },
    { rank: 3, name: 'Royal Wedding Card', img: 'my1.jpeg', sales: 45, price: 499, trend: '↑' },
  ];


  weekData = [
    { day: 'Mon', val: 45 },
    { day: 'Tue', val: 70 },
    { day: 'Wed', val: 55 },
    { day: 'Thu', val: 90 },
    { day: 'Fri', val: 65 },
    { day: 'Sat', val: 100 },
    { day: 'Sun', val: 80 },
  ];

  constructor(private router: Router) { }

  go(page: string) {
    this.router.navigate([page]);
  }

  logout() {
    if (confirm('Logout karaycha ka Boss? 👑')) {
      localStorage.removeItem('isAdmin');
      this.router.navigate(['/admin-login']);
    }
  }
}