import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-generate-reports',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './generate-reports.html',
  styleUrl: './generate-reports.css'
})
export class GenerateReports {
  currentStep = 1;


  reportTypes = [
    { id: 'sales', title: 'Sales Report', desc: 'Orders, revenue & profit', icon: '💰', color: '#34d399', selected: true },
    { id: 'users', title: 'Users Report', desc: 'New users, active & VIP', icon: '👥', color: '#60a5fa', selected: false },
    { id: 'designs', title: 'Designs Report', desc: 'Top designs & categories', icon: '🎨', color: '#ff5a7a', selected: false },
    { id: 'feedback', title: 'Feedback Report', desc: 'Ratings, reviews & sentiment', icon: '💬', color: '#f59e0b', selected: false },
    { id: 'invitations', title: 'Invitations Report', desc: 'Sent, pending & rejected', icon: '💌', color: '#a78bfa', selected: false },
    { id: 'finance', title: 'Finance Report', desc: 'Revenue, tax & payout', icon: '📊', color: '#fb923c', selected: false },
  ];


  dateRange = 'This Month';
  dateRanges = ['Today', 'Last 7 Days', 'This Month', 'Last 3 Months', 'This Year', 'Custom'];
  selectedCategory = 'All Categories';
  categories = ['All Categories', 'Wedding', 'Birthday', 'Engagement', 'Diwali Party', 'Baby Shower', 'House Warming'];
  selectedStatus = 'All Status';
  statuses = ['All Status', 'Completed', 'Pending', 'Approved', 'Rejected'];


  format = 'PDF';
  formats = [
    { id: 'PDF', icon: '📄', desc: 'Best for sharing' },
    { id: 'Excel', icon: '📊', desc: 'Best for analysis' },
    { id: 'CSV', icon: '📋', desc: 'Best for import' },
  ];

  columns = [
    { name: 'Date', checked: true },
    { name: 'Customer Name', checked: true },
    { name: 'Design / Category', checked: true },
    { name: 'Price', checked: true },
    { name: 'Status', checked: true },
    { name: 'Rating', checked: false },
    { name: 'City', checked: false },
    { name: 'Payment Method', checked: false },
  ];

  isGenerating = false;
  isGenerated = false;


  recentReports = [
    { title: 'Sales Report - Nov 2026', type: 'Sales', date: '01 Dec 2026', format: 'PDF', size: '2.4 MB', color: '#34d399', icon: '💰' },
    { title: 'Users Report - Nov 2026', type: 'Users', date: '28 Nov 2026', format: 'Excel', size: '1.8 MB', color: '#60a5fa', icon: '👥' },
    { title: 'Designs Report - Oct 2026', type: 'Designs', date: '20 Nov 2026', format: 'PDF', size: '3.1 MB', color: '#ff5a7a', icon: '🎨' },
  ];

  get selectedType() {
    return this.reportTypes.find(t => t.selected) || this.reportTypes[0];
  }

  get selectedColumnsCount() {
    return this.columns.filter(c => c.checked).length;
  }

  selectType(type: any) {
    this.reportTypes.forEach(t => t.selected = false);
    type.selected = true;
  }

  nextStep() {
    if (this.currentStep < 3) this.currentStep++;
  }

  prevStep() {
    if (this.currentStep > 1) this.currentStep--;
  }

  generateReport() {
    this.isGenerating = true;
    this.isGenerated = false;
    setTimeout(() => {
      this.isGenerating = false;
      this.isGenerated = true;
      const newReport = {
        title: `${this.selectedType.title} - ${this.dateRange}`,
        type: this.selectedType.title.split(' ')[0],
        date: 'Today',
        format: this.format,
        size: '2.1 MB',
        color: this.selectedType.color,
        icon: this.selectedType.icon
      };
      this.recentReports.unshift(newReport);
    }, 2000);
  }

  downloadReport(r: any) {
    alert(`Downloading ${r.title}... 📥`);
  }

  resetAll() {
    this.currentStep = 1;
    this.isGenerated = false;
    this.dateRange = 'This Month';
    this.format = 'PDF';
  }
}