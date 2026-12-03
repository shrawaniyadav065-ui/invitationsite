import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-invitations',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-invitations.html',
  styleUrl: './manage-invitations.css'
})
export class ManageInvitations {
  searchText = '';
  activeFilter = 'All';
  selectedInvite: any = null;

  filters = ['All', 'Pending', 'Approved', 'Sent', 'Rejected'];

  invitations = [
    { id: '#INV-101', customer: 'Priya Sharma', customerImg: 'my1.jpeg', title: 'Priya & Rohan Wedding', category: 'Wedding', templateImg: 'my2.jpeg', eventDate: '15 Dec 2026', price: 499, status: 'Pending', priority: 'High', message: 'Please add gold border and our photo', created: 'Today, 10:30 AM' },
    { id: '#INV-102', customer: 'Aarav Patil', customerImg: 'my2.jpeg', title: "Aarav's 21st Birthday Bash", category: 'Birthday', templateImg: 'my3.jpeg', eventDate: '20 Dec 2026', price: 299, status: 'Approved', priority: 'Medium', message: 'Add balloons and DJ night text', created: 'Yesterday, 5:20 PM' },
    { id: '#INV-103', customer: 'Sneha Kulkarni', customerImg: 'my3.jpeg', title: 'Sneha Engagement Ceremony', category: 'Engagement', templateImg: 'my4.jpeg', eventDate: '02 Jan 2027', price: 399, status: 'Sent', priority: 'High', message: 'Need ring emoji and pink theme', created: '2 Days Ago' },
    { id: '#INV-104', customer: 'Rahul Desai', customerImg: 'my4.jpeg', title: 'Rahul Bachelorette Party', category: 'Bachelorette', templateImg: 'my5.jpeg', eventDate: '28 Dec 2026', price: 349, status: 'Pending', priority: 'Low', message: 'Add cocktail emoji, fun vibes', created: '3 Hours Ago' },
    { id: '#INV-105', customer: 'Vikram Joshi', customerImg: 'my5.jpeg', title: 'Griha Pravesh - Joshi Home', category: 'House Warming', templateImg: 'my6.jpeg', eventDate: '10 Jan 2027', price: 249, status: 'Rejected', priority: 'Medium', message: 'Design was not clear, need change', created: '1 Day Ago' },
    { id: '#INV-106', customer: 'Anjali More', customerImg: 'my6.jpeg', title: 'Diwali Party 2026', category: 'Diwali Party', templateImg: 'my1.jpeg', eventDate: '05 Nov 2026', price: 199, status: 'Sent', priority: 'High', message: 'Add diya and family photo', created: '5 Days Ago' },
  ];

  get filteredInvitations() {
    return this.invitations.filter(i => {
      const matchSearch = i.title.toLowerCase().includes(this.searchText.toLowerCase()) || i.customer.toLowerCase().includes(this.searchText.toLowerCase()) || i.category.toLowerCase().includes(this.searchText.toLowerCase());
      const matchFilter = this.activeFilter === 'All' ? true : i.status === this.activeFilter;
      return matchSearch && matchFilter;
    });
  }

  get totalCount() { return this.invitations.length; }
  get pendingCount() { return this.invitations.filter(i => i.status === 'Pending').length; }
  get sentCount() { return this.invitations.filter(i => i.status === 'Sent').length; }
  get totalRevenue() { return this.invitations.reduce((s, i) => s + i.price, 0); }

  setFilter(f: string) { this.activeFilter = f; }

  viewInvite(i: any) { this.selectedInvite = i; }
  closeInvite() { this.selectedInvite = null; }

  approveInvite(i: any) {
    i.status = 'Approved';
    alert(`${i.title} Approved! ✅`);
  }

  rejectInvite(i: any) {
    i.status = 'Rejected';
    alert(`${i.title} Rejected!`);
  }

  sendInvite(i: any) {
    i.status = 'Sent';
    alert(`Invitation sent to ${i.customer}! 💌`);
  }

  deleteInvite(id: string) {
    if (confirm('Delete this invitation?')) {
      this.invitations = this.invitations.filter(i => i.id !== id);
      this.selectedInvite = null;
    }
  }

  getStatusStep(status: string) {
    if (status === 'Pending') return 1;
    if (status === 'Approved') return 2;
    if (status === 'Sent') return 3;
    return 0;
  }
}