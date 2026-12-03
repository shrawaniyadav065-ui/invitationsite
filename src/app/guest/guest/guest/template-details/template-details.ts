import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-template-details',
  imports: [CommonModule, RouterModule],
  templateUrl: './template-details.html',
  styleUrl: './template-details.css'
})
export class TemplateDetails {


  gallery = [
    {
      image: 'royalwedding.jpeg',
      title: 'Royal Maroon Wedding',
      category: 'WEDDING INVITATION',
      price: 99,
      oldPrice: 199,
      rating: '4.9',
      reviews: '2,340 Reviews',
      tag: 'BEST SELLER 🔥',
      desc: 'This is our best selling design. Traditional marigold with a modern gold touch. Perfect royal look for your wedding.',
      style: 'Traditional',
      language: 'Marathi'
    },
    {
      image: 'cocktail1.jpeg',
      title: 'Sparkle Night Celebration',
      category: 'PARTY INVITATION',
      price: 49,
      oldPrice: 99,
      rating: '4.8',
      reviews: '1,120 Reviews',
      tag: 'TRENDING ✨',
      desc: 'A sparkling night theme with golden lights and confetti. Perfect for birthday parties, sangeet and night celebrations.',
      style: 'Modern',
      language: 'English'
    },
    {
      image: 'partynight.jpeg',
      title: ' Theme Party',
      category: 'ANNIVERSARY INVITATION',
      price: 129,
      oldPrice: 249,
      rating: '4.9',
      reviews: '860 Reviews',
      tag: 'PREMIUM 💎',
      desc: 'A classy and elegant design for anniversary dinners and family celebrations. Soft colours with premium golden details.',
      style: 'Royal',
      language: 'Hindi'
    },
    {
      image: 'my8.jpeg',
      title: 'Colorful Festive Invite',
      category: 'FESTIVAL INVITATION',
      price: 0,
      oldPrice: 79,
      rating: '4.7',
      reviews: '2,980 Reviews',
      tag: 'FREE 🎉',
      desc: 'Bright, colorful and full of happiness. Best for Diwali, Ganpati, Eid and all festival celebrations. Free for everyone.',
      style: 'Traditional',
      language: 'Marathi'
    }
  ];


  selected = this.gallery[0];

  features = [
    { icon: '🎨', title: 'Fully Customizable', desc: 'Change name, photo, date and message easily' },
    { icon: '⚡', title: 'Instant Download', desc: 'Get PDF and Image in just 2 minutes' },
    { icon: '📱', title: 'WhatsApp Ready', desc: 'Share directly on WhatsApp' },
    { icon: '🖨️', title: 'Print Quality', desc: 'Perfect HD quality for printing' }
  ];

  related = [
    { name: 'Elegant Golden Wedding', price: '₹99', image: 'd1.jpeg' },
    { name: 'Sparkle Celebration', price: 'Free', image: 'd2.jpeg' },
    { name: 'Classic Floral Invite', price: '₹49', image: 'd3.jpeg' }
  ];


  selectImage(item: any) {
    this.selected = item;
  }
}