import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-templates',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-templates.html',
  styleUrl: './manage-templates.css'
})
export class ManageTemplates {
  searchText = '';
  activeFilter = 'All';
  showAddModal = false;
  previewTemplate: any = null;


  newName = '';
  newPrice = 0;
  newCategory = 'Birthday';

  filters = ['All', 'Birthday', 'Wedding', 'Festival', 'Baby Shower', 'Hidden'];

  templates = [
    { id: 1, name: 'Royal Wedding Gold', img: 'my1.jpeg', price: 499, category: 'Wedding', sales: 45, likes: 120, status: 'Active', isHot: true, isNew: false },
    { id: 2, name: 'Cute Birthday Pop', img: 'my2.jpeg', price: 299, category: 'Birthday', sales: 82, likes: 210, status: 'Active', isHot: true, isNew: false },
    { id: 3, name: 'Diwali Dhamaka', img: 'my3.jpeg', price: 199, category: 'Festival', sales: 120, likes: 340, status: 'Active', isHot: true, isNew: true },
    { id: 4, name: 'Baby Love Pink', img: 'my4.jpeg', price: 349, category: 'Baby Shower', sales: 28, likes: 65, status: 'Active', isHot: false, isNew: true },
    { id: 5, name: 'Haldi Yellow Vibes', img: 'my5.jpeg', price: 249, category: 'Wedding', sales: 18, likes: 42, status: 'Hidden', isHot: false, isNew: false },
    { id: 6, name: 'Ganpati Blessing', img: 'my6.jpeg', price: 149, category: 'Festival', sales: 95, likes: 180, status: 'Active', isHot: false, isNew: false },
  ];

  get filteredTemplates() {
    return this.templates.filter(t => {
      const matchFilter = this.activeFilter === 'All' ? true : this.activeFilter === 'Hidden' ? t.status === 'Hidden' : t.category === this.activeFilter;
      const matchSearch = t.name.toLowerCase().includes(this.searchText.toLowerCase());
      return matchFilter && matchSearch;
    });
  }

  setFilter(f: string) { this.activeFilter = f; }

  openAdd() { this.showAddModal = true; }
  closeAdd() { this.showAddModal = false; }

  addTemplate() {
    if (!this.newName) { alert('Template name tak!'); return; }
    this.templates.unshift({
      id: Date.now(), name: this.newName, img: 'my1.jpeg', price: this.newPrice || 299,
      category: this.newCategory, sales: 0, likes: 0, status: 'Active', isHot: false, isNew: true
    });
    this.showAddModal = false;
    this.newName = ''; this.newPrice = 0;
    alert('New Template Added! 🎉');
  }

  deleteTemplate(id: number) {
    if (confirm('Delete this template?')) {
      this.templates = this.templates.filter(t => t.id !== id);
    }
  }

  toggleStatus(t: any) {
    t.status = t.status === 'Active' ? 'Hidden' : 'Active';
  }

  makeHot(t: any) {
    t.isHot = !t.isHot;
  }

  openPreview(t: any) { this.previewTemplate = t; }
  closePreview() { this.previewTemplate = null; }

  duplicateTemplate(t: any) {
    this.templates.unshift({ ...t, id: Date.now(), name: t.name + ' (Copy)', sales: 0 });
    alert('Template Duplicated! 📋');
  }
}