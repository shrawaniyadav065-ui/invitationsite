import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-categories',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-categories.html',
  styleUrl: './manage-categories.css'
})
export class ManageCategories {
  searchText = '';
  showAddModal = false;
  editingCategory: any = null;


  formName = '';
  formEmoji = '🎉';
  formColor = '#ff5a7a';
  formDesc = '';

  emojiOptions = ['🎂', '💍', '💖', '🥂', '🏠', '🪔', '👶', '🎉', '🌸', '✨'];
  colorOptions = ['#ff5a7a', '#f59e0b', '#a78bfa', '#34d399', '#60a5fa', '#f472b6', '#fb923c'];

  categories = [
    { id: 1, name: 'Birthday', emoji: '🎂', color: '#ff5a7a', desc: 'Cute & fun birthday invites for all ages', templates: 18, sales: 240, status: 'Active', isTrending: true, img: 'my1.jpeg' },
    { id: 2, name: 'Wedding', emoji: '💍', color: '#f59e0b', desc: 'Royal & elegant wedding cards', templates: 22, sales: 180, status: 'Active', isTrending: true, img: 'my2.jpeg' },
    { id: 3, name: 'Engagement', emoji: '💖', color: '#a78bfa', desc: 'Romantic engagement & ring ceremony', templates: 12, sales: 95, status: 'Active', isTrending: false, img: 'my3.jpeg' },
    { id: 4, name: 'Bachelorette', emoji: '🥂', color: '#f472b6', desc: 'Girls night out, fun & glam party', templates: 8, sales: 65, status: 'Active', isTrending: true, img: 'my4.jpeg' },
    { id: 5, name: 'House Warming', emoji: '🏠', color: '#34d399', desc: 'Griha Pravesh & new home celebration', templates: 10, sales: 78, status: 'Active', isTrending: false, img: 'my5.jpeg' },
    { id: 6, name: 'Diwali Party', emoji: '🪔', color: '#fb923c', desc: 'Festive Diwali party & family dinner', templates: 15, sales: 320, status: 'Active', isTrending: true, img: 'my6.jpeg' },
    { id: 7, name: 'Baby Shower', emoji: '👶', color: ' #60a5fa', desc: 'Sweet welcome for little angel', templates: 9, sales: 58, status: 'Hidden', isTrending: false, img: 'my1.jpeg' },
  ];

  get filteredCategories() {
    return this.categories.filter(c =>
      c.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  get totalTemplates() {
    return this.categories.reduce((sum, c) => sum + c.templates, 0);
  }

  get totalSales() {
    return this.categories.reduce((sum, c) => sum + c.sales, 0);
  }

  openAdd() {
    this.editingCategory = null;
    this.formName = ''; this.formEmoji = '🎉'; this.formColor = '#ff5a7a'; this.formDesc = '';
    this.showAddModal = true;
  }

  openEdit(c: any) {
    this.editingCategory = c;
    this.formName = c.name; this.formEmoji = c.emoji; this.formColor = c.color; this.formDesc = c.desc;
    this.showAddModal = true;
  }

  closeModal() { this.showAddModal = false; }

  saveCategory() {
    if (!this.formName) { alert('Please enter category name!'); return; }
    if (this.editingCategory) {
      this.editingCategory.name = this.formName;
      this.editingCategory.emoji = this.formEmoji;
      this.editingCategory.color = this.formColor;
      this.editingCategory.desc = this.formDesc;
      alert('Category Updated! ✅');
    } else {
      this.categories.unshift({
        id: Date.now(), name: this.formName, emoji: this.formEmoji, color: this.formColor,
        desc: this.formDesc || 'Beautiful new category', templates: 0, sales: 0,
        status: 'Active', isTrending: false, img: 'my1.jpeg'
      });
      alert('New Category Added! 🎉');
    }
    this.showAddModal = false;
  }

  deleteCategory(id: number) {
    if (confirm('Delete this category? All templates in it will also hide!')) {
      this.categories = this.categories.filter(c => c.id !== id);
    }
  }

  toggleStatus(c: any) {
    c.status = c.status === 'Active' ? 'Hidden' : 'Active';
  }

  toggleTrending(c: any) {
    c.isTrending = !c.isTrending;
  }
}