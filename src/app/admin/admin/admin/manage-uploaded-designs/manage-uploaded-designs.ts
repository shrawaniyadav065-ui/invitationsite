import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-uploaded-designs',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-uploaded-designs.html',
  styleUrl: './manage-uploaded-designs.css'
})
export class ManageUploadedDesigns {
  searchText = '';
  activeFilter = 'All';
  selectedDesign: any = null;

  filters = ['All', 'Pending', 'Approved', 'Rejected', 'Featured'];

  designs = [
    { id: 1, title: 'Royal Gold Wedding', img: 'my1.jpeg', category: 'Wedding', price: 499, designer: 'Priya Sharma', designerImg: 'my2.jpeg', designerLevel: 'Pro Designer', uploaded: 'Today, 10 AM', likes: 120, downloads: 45, views: 1250, status: 'Pending', isFeatured: false, isTrending: true },
    { id: 2, title: 'Cute Pink Birthday', img: 'my2.jpeg', category: 'Birthday', price: 299, designer: 'Aarav Patil', designerImg: 'my3.jpeg', designerLevel: 'New Designer', uploaded: 'Yesterday', likes: 210, downloads: 82, views: 2100, status: 'Approved', isFeatured: true, isTrending: true },
    { id: 3, title: 'Diwali Dhamaka Gold', img: 'my3.jpeg', category: 'Diwali Party', price: 199, designer: 'Sneha Kulkarni', designerImg: 'my4.jpeg', designerLevel: 'Top Designer', uploaded: '2 Days Ago', likes: 340, downloads: 120, views: 3400, status: 'Approved', isFeatured: true, isTrending: false },
    { id: 4, title: 'Baby Shower Love', img: 'my4.jpeg', category: 'Baby Shower', price: 349, designer: 'Rahul Desai', designerImg: 'my5.jpeg', designerLevel: 'Pro Designer', uploaded: '3 Hours Ago', likes: 65, downloads: 18, views: 450, status: 'Pending', isFeatured: false, isTrending: false },
    { id: 5, title: 'Haldi Yellow Vibes', img: 'my5.jpeg', category: 'Wedding', price: 249, designer: 'Anjali More', designerImg: 'my6.jpeg', designerLevel: 'New Designer', uploaded: '1 Day Ago', likes: 12, downloads: 2, views: 90, status: 'Rejected', isFeatured: false, isTrending: false },
    { id: 6, title: 'Engagement Rings', img: 'my6.jpeg', category: 'Engagement', price: 399, designer: 'Vikram Joshi', designerImg: 'my1.jpeg', designerLevel: 'Pro Designer', uploaded: '5 Days Ago', likes: 180, downloads: 95, views: 1900, status: 'Approved', isFeatured: false, isTrending: true },
  ];

  get filteredDesigns() {
    return this.designs.filter(d => {
      const matchSearch = d.title.toLowerCase().includes(this.searchText.toLowerCase()) || d.designer.toLowerCase().includes(this.searchText.toLowerCase()) || d.category.toLowerCase().includes(this.searchText.toLowerCase());
      let matchFilter = true;
      if (this.activeFilter === 'Pending') matchFilter = d.status === 'Pending';
      if (this.activeFilter === 'Approved') matchFilter = d.status === 'Approved';
      if (this.activeFilter === 'Rejected') matchFilter = d.status === 'Rejected';
      if (this.activeFilter === 'Featured') matchFilter = d.isFeatured;
      return matchSearch && matchFilter;
    });
  }

  get totalCount() { return this.designs.length; }
  get pendingCount() { return this.designs.filter(d => d.status === 'Pending').length; }
  get approvedCount() { return this.designs.filter(d => d.status === 'Approved').length; }
  get totalViews() { return this.designs.reduce((s, d) => s + d.views, 0); }

  setFilter(f: string) { this.activeFilter = f; }

  viewDesign(d: any) { this.selectedDesign = d; }
  closeDesign() { this.selectedDesign = null; }

  approveDesign(d: any) {
    d.status = 'Approved';
    alert(`${d.title} Approved! ✅ Now live on shop.`);
  }

  rejectDesign(d: any) {
    d.status = 'Rejected';
    alert(`${d.title} Rejected.`);
  }

  toggleFeatured(d: any) {
    d.isFeatured = !d.isFeatured;
    if (d.isFeatured) alert(`${d.title} added to Featured! ⭐`);
  }

  deleteDesign(id: number) {
    if (confirm('Delete this uploaded design permanently?')) {
      this.designs = this.designs.filter(d => d.id !== id);
      this.selectedDesign = null;
    }
  }

  downloadDesign(d: any) {
    alert(`Downloading ${d.title}... 📥`);
  }
}