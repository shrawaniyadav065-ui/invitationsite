import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-users.html',
  styleUrl: './manage-users.css'
})
export class ManageUsers {
  searchText = '';
  activeFilter = 'All';
  selectedUser: any = null;

  filters = ['All', 'Active', 'VIP', 'New', 'Blocked'];

  users = [
    { id: 1, name: 'Priya Sharma', email: 'priya@gmail.com', phone: '+91 98765 43210', img: 'my1.jpeg', city: 'Mumbai', orders: 8, spent: 2450, designs: 12, joined: '12 Jan 2026', lastActive: '2 min ago', status: 'Active', level: 'VIP', isOnline: true },
    { id: 2, name: 'Aarav Patil', email: 'aarav@gmail.com', phone: '+91 91234 56780', img: 'my2.jpeg', city: 'Solapur', orders: 5, spent: 1450, designs: 7, joined: '20 Feb 2026', lastActive: '1 hr ago', status: 'Active', level: 'Gold', isOnline: true },
    { id: 3, name: 'Rahul Desai', email: 'rahul@gmail.com', phone: '+91 99887 76655', img: 'my3.jpeg', city: 'Pune', orders: 12, spent: 4200, designs: 20, joined: '05 Mar 2026', lastActive: '5 min ago', status: 'Active', level: 'VIP', isOnline: false },
    { id: 4, name: 'Sneha Kulkarni', email: 'sneha@gmail.com', phone: '+91 98712 34567', img: 'my4.jpeg', city: 'Kolhapur', orders: 2, spent: 598, designs: 3, joined: '28 Nov 2026', lastActive: 'Yesterday', status: 'Active', level: 'New', isOnline: false },
    { id: 5, name: 'Vikram Joshi', email: 'vikram@gmail.com', phone: '+91 97654 32109', img: 'my5.jpeg', city: 'Nashik', orders: 0, spent: 0, designs: 0, joined: '30 Nov 2026', lastActive: 'Today', status: 'Active', level: 'New', isOnline: true },
    { id: 6, name: 'Anjali More', email: 'anjali@gmail.com', phone: '+91 93456 78901', img: 'my6.jpeg', city: 'Satara', orders: 3, spent: 899, designs: 5, joined: '10 Oct 2026', lastActive: '3 days ago', status: 'Blocked', level: 'Silver', isOnline: false },
  ];

  get filteredUsers() {
    return this.users.filter(u => {
      const matchSearch = u.name.toLowerCase().includes(this.searchText.toLowerCase()) || u.email.toLowerCase().includes(this.searchText.toLowerCase()) || u.city.toLowerCase().includes(this.searchText.toLowerCase());
      let matchFilter = true;
      if (this.activeFilter === 'Active') matchFilter = u.status === 'Active';
      if (this.activeFilter === 'VIP') matchFilter = u.level === 'VIP';
      if (this.activeFilter === 'New') matchFilter = u.level === 'New';
      if (this.activeFilter === 'Blocked') matchFilter = u.status === 'Blocked';
      return matchSearch && matchFilter;
    });
  }

  get totalUsers() { return this.users.length; }
  get activeUsers() { return this.users.filter(u => u.status === 'Active').length; }
  get vipUsers() { return this.users.filter(u => u.level === 'VIP').length; }
  get totalRevenue() { return this.users.reduce((s, u) => s + u.spent, 0); }

  setFilter(f: string) { this.activeFilter = f; }

  viewUser(u: any) { this.selectedUser = u; }
  closeUser() { this.selectedUser = null; }

  toggleBlock(u: any) {
    if (u.status === 'Active') {
      if (confirm(`Block ${u.name}?`)) u.status = 'Blocked';
    } else {
      u.status = 'Active';
      alert(`${u.name} Unblocked! ✅`);
    }
  }

  makeVIP(u: any) {
    u.level = u.level === 'VIP' ? 'Gold' : 'VIP';
  }

  deleteUser(id: number) {
    if (confirm('Delete this user permanently?')) {
      this.users = this.users.filter(u => u.id !== id);
      this.selectedUser = null;
    }
  }

  sendMessage(u: any) {
    alert(`Message sent to ${u.name}! 💌`);
  }
}