import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-search-templates',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './search-templates.html',
  styleUrl: './search-templates.css'
})
export class SearchTemplates {
  searchText: string = '';
  selectedCategory: string = 'All';

  categories = ['All', 'Wedding', 'Birthday', 'Baby Shower', 'Engagement'];

  templates = [

    { name: 'Royal Palace Wedding', category: 'Wedding', price: '₹150', rating: '⭐ 4.9', image: 'rpwedding.jpeg' },
    { name: 'Golden Royal Wedding', category: 'Wedding', price: '₹99', rating: '⭐ 4.8', image: 'grwedding.jpeg' },
    { name: 'Elegant White Wedding', category: 'Wedding', price: '₹99', rating: '⭐ 4.9', image: 'ewwedding.jpeg' },
    { name: 'Dream Marathi Wedding', category: 'Wedding', price: '₹89', rating: '⭐ 5.0', image: 'dmwedding.jpeg' },
    { name: 'Classic Couple Wedding', category: 'Wedding', price: '₹79', rating: '⭐ 4.7', image: 'ccwedding.jpeg' },
    { name: 'Beautiful Bride Wedding', category: 'Wedding', price: '₹99', rating: '⭐ 4.8', image: 'wedding.jpeg' },

    { name: 'Happy Birthday Bash', category: 'Birthday', price: '₹59', rating: '⭐ 4.9', image: 'birthdaybash.jpeg' },
    { name: 'Cute Birthday Cake', category: 'Birthday', price: '₹49', rating: '⭐ 4.7', image: 'birthdayparty.jpeg' },
    { name: 'Colourful Confetti Party', category: 'Birthday', price: '₹69', rating: '⭐ 4.8', image: 'confettiparty.jpeg' },
    { name: 'Party Night Celebration', category: 'Birthday', price: '₹99', rating: '⭐ 4.9', image: 'partynight.jpeg' },
    { name: 'Balloons Birthday Fun', category: 'Birthday', price: '₹50', rating: '⭐ 4.6', image: 'birthday.jpeg' },
    { name: 'Bachellorette Party', category: 'Bachellorette', price: '₹49', rating: '⭐ 4.8', image: 'bachelloreteparty.jpeg' },


    { name: 'Little Angel Baby Shower', category: 'Baby Shower', price: '₹99', rating: '⭐ 5.0', image: 'welcomegirl.jpeg' },
    { name: 'Sweet Baby Welcome', category: 'Baby Shower', price: '₹99', rating: '⭐ 4.8', image: 'babyshower.jpeg' },
    { name: 'Baby Shower Love', category: 'Baby Shower', price: '₹99', rating: '⭐ 4.9', image: 'babyshower2.jpeg' },
    { name: 'Floral Engagement Ceremony', category: 'Engagement', price: '₹149', rating: '⭐ 4.7', image: 'engagement.jpeg' },
    { name: 'Engagement Ceremony', category: 'Engagement', price: '₹99', rating: '⭐ 4.8', image: 'engagement2.jpeg' },
    { name: 'House Warming', category: 'House', price: '₹49', rating: '⭐ 4.9', image: 'house1.jpeg' },


    { name: 'House Warming ceremony', category: 'House', price: '₹49', rating: '⭐ 4.8', image: 'house2.jpeg' },
    { name: 'House Warming party', category: 'House', price: '₹49', rating: '⭐ 4.9', image: 'house3.jpeg' },
    { name: 'Fun Cocktail Party', category: 'Cocktail', price: '₹129', rating: '⭐ 4.7', image: 'cocktail1.jpeg' },
    { name: 'Cocktail Party', category: 'Cocktail', price: '₹129', rating: '⭐ 5.0', image: 'cocktail2.jpeg' },
    { name: 'Farewell Party', category: 'Farewell', price: '₹99', rating: '⭐ 4.8', image: 'farewell.jpeg' },
    { name: 'Family Reunion', category: 'Reunion', price: '₹49', rating: '⭐ 4.9', image: 'reunion.jpeg' }
  ];

  get filteredTemplates() {
    return this.templates.filter(t => {
      const matchSearch = t.name.toLowerCase().includes(this.searchText.toLowerCase());
      const matchCat = this.selectedCategory === 'All' || t.category === this.selectedCategory;
      return matchSearch && matchCat;
    });
  }

  onImgError(event: any) {
    event.target.src = '1519741497674-611481863552?q=80&w=400&auto=format&fit=crop';
  }
}