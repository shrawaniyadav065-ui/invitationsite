import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-view-templates',
  imports: [CommonModule, RouterModule],
  templateUrl: './view-templates.html',
  styleUrl: './view-templates.css'
})
export class ViewTemplates {

  templates = [
    { name: 'Royal Wedding', image: 'rpwedding.jpeg' },
    { name: 'Blush Pink Wedding', image: 'dmwedding.jpeg' },
    { name: 'Golden Royal Wedding', image: 'grwedding.jpeg' },
    { name: 'Kids Fun Birthday', image: 'confettiparty.jpeg' },
    { name: 'Pastel Birthday Party', image: 'birthdaybash.jpeg' },
    { name: 'House Warming Ceremony', image: 'house1.jpeg' },
    { name: 'Ring Ceremony', image: 'engagement2.jpeg' },
    { name: 'Floral Engagement', image: 'engagement.jpeg' },
    { name: 'Modern Love', image: 'ccwedding.jpeg' },
    { name: 'Welcome Baby Boy', image: 'babyshower.jpeg' },
    { name: 'Cute Baby Girl', image: 'babyshower2.jpeg' },
    { name: 'Cocktail Party', image: 'cocktail1.jpeg' }
  ];
}