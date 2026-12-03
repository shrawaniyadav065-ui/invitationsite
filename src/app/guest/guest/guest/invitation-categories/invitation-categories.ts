import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-invitation-categories',
  imports: [CommonModule, RouterModule],
  templateUrl: './invitation-categories.html',
  styleUrl: './invitation-categories.css'
})
export class InvitationCategories {

  selectedCategory = 'Wedding';

  categories = [
    { name: 'Wedding', icon: '💍', count: '3 Templates' },
    { name: 'Birthday', icon: '🎂', count: '3 Templates' },
    { name: 'Engagement', icon: '💖', count: '3 Templates' },
    { name: 'Baby Shower', icon: '👶', count: '3 Templates' },
  ];


  allTemplates = [

    { id: 1, category: 'Wedding', title: 'Royal Maroon Wedding', price: 'Free', image: 'royalwedding.jpeg' },
    { id: 2, category: 'Wedding', title: 'Blush Pink Wedding', price: '₹99', image: 'pinkwedding.jpeg' },
    { id: 3, category: 'Wedding', title: 'Golden Royal Wedding', price: '₹149', image: 'goldenwedding.jpeg' },


    { id: 4, category: 'Birthday', title: 'Kids Fun Birthday', price: 'Free', image: 'kidsbirthday.jpeg' },
    { id: 5, category: 'Birthday', title: 'Pastel Birthday Party', price: '₹49', image: 'pastelbirthday.jpeg' },
    { id: 6, category: 'Birthday', title: 'Luxury Birthday Bash', price: '₹99', image: 'luxurybirthday.jpeg' },


    { id: 7, category: 'Engagement', title: 'Ring Ceremony Special', price: 'Free', image: 'ringceremony.jpeg' },
    { id: 8, category: 'Engagement', title: 'Floral Engagement', price: '₹99', image: 'floralengagement.jpeg' },
    { id: 9, category: 'Engagement', title: 'Modern Love Engagement', price: '₹129', image: 'modernengagement.jpeg' },


    { id: 10, category: 'Baby Shower', title: 'Welcome Baby Boy', price: 'Free', image: 'welcomeboy.jpeg' },
    { id: 11, category: 'Baby Shower', title: 'Cute Baby Girl', price: '₹49', image: 'welcomegirl.jpeg' },
    { id: 12, category: 'Baby Shower', title: 'Godh Bharai Special', price: '₹99', image: 'godhbharai.jpeg' },
  ];


  get filteredTemplates() {
    return this.allTemplates.filter(t => t.category === this.selectedCategory);
  }

  selectCategory(name: string) {
    this.selectedCategory = name;
  }
}