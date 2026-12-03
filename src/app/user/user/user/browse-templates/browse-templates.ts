import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-browse-templates',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './browse-templates.html',
  styleUrl: './browse-templates.css'
})
export class BrowseTemplates {
  search = '';
  category = 'All';
  selected: any = null;
  liked: number[] = [1, 5];

  categories = ['All', 'Wedding', 'Birthday', 'Engagement', 'Diwali', 'Baby Shower', 'House Warming'];

  templates = [
    { id: 1, title: 'Royal Gold Wedding', category: 'Wedding', price: 499, old: 799, rating: 4.9, likes: 320, img: 'goldenwedding.jpeg', tag: 'Bestseller' },
    { id: 2, title: 'Pink Birthday Bash', category: 'Birthday', price: 299, old: 499, rating: 4.8, likes: 210, img: 'birthdayparty.jpeg', tag: 'Trending' },
    { id: 3, title: 'Diwali Gold Diya', category: 'Diwali', price: 199, old: 349, rating: 4.9, likes: 340, img: 'my9.jpeg', tag: 'Trending' },
    { id: 4, title: 'Baby Shower Pastel', category: 'Baby Shower', price: 349, old: 499, rating: 4.7, likes: 150, img: 'babyshower2.jpeg', tag: 'New' },
    { id: 5, title: 'Haldi Yellow Love', category: 'Wedding', price: 249, old: 399, rating: 4.6, likes: 95, img: 'dmwedding.jpeg', tag: 'New' },
    { id: 6, title: 'Ring Ceremony', category: 'Engagement', price: 399, old: 599, rating: 4.8, likes: 180, img: 'engagement2.jpeg', tag: 'Bestseller' },
    { id: 7, title: 'New Home Blessings', category: 'House Warming', price: 279, old: 449, rating: 4.7, likes: 110, img: 'house2.jpeg', tag: '' },
    { id: 8, title: 'Elegant White Wedding', category: 'Wedding', price: 549, old: 899, rating: 5.0, likes: 280, img: 'wedding.jpeg', tag: 'New' },
    { id: 9, title: 'Kids Birthday Fun', category: 'Birthday', price: 199, old: 299, rating: 4.7, likes: 190, img: 'birthday.jpeg', tag: '' },
    { id: 10, title: 'Festive Diwali Night', category: 'Diwali', price: 229, old: 399, rating: 4.8, likes: 220, img: 'my8.jpeg', tag: 'New' },
    { id: 11, title: 'Couple Love Story', category: 'Engagement', price: 449, old: 699, rating: 4.9, likes: 260, img: 'floralengagement.jpeg', tag: 'Trending' },
    { id: 12, title: 'Cute Baby Welcome', category: 'Baby Shower', price: 299, old: 449, rating: 4.8, likes: 175, img: 'babyshower3.jpeg', tag: '' },
    { id: 13, title: 'Traditional Wedding', category: 'Wedding', price: 599, old: 999, rating: 4.9, likes: 310, img: 'royalwedding.jpeg', tag: 'Bestseller' },
    { id: 14, title: 'Cake & Balloons', category: 'Birthday', price: 249, old: 399, rating: 4.6, likes: 130, img: 'birthday.jpeg', tag: '' },
    { id: 15, title: 'Griha Pravesh', category: 'House Warming', price: 259, old: 399, rating: 4.7, likes: 105, img: 'house1.jpeg', tag: 'New' },
    { id: 16, title: 'Golden Engagement', category: 'Engagement', price: 479, old: 749, rating: 4.9, likes: 240, img: 'modernengagement.jpeg', tag: 'Trending' },
  ];

  get filtered() {
    return this.templates.filter(t =>
      (this.category === 'All' || t.category === this.category) &&
      t.title.toLowerCase().includes(this.search.toLowerCase())
    );
  }

  toggleLike(id: number, e: Event) {
    e.stopPropagation();
    this.liked = this.liked.includes(id) ? this.liked.filter(i => i !== id) : [...this.liked, id];
  }
  isLiked(id: number) { return this.liked.includes(id); }
  view(t: any) { this.selected = t; }
  close() { this.selected = null; }
}