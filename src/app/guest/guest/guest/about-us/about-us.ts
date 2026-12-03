import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-about-us',
  imports: [CommonModule, RouterModule],
  templateUrl: './about-us.html',
  styleUrl: './about-us.css'
})
export class AboutUs {
  stats = [
    { number: '500+', label: 'Premium Designs' },
    { number: '50,000+', label: 'Happy Customers' },
    { number: '4.9 Star', label: 'Average Rating' },
    { number: '2 Min', label: 'Invitation Ready' }
  ];

  journey = [
    { year: '2024', title: 'The Beginning', desc: 'A small idea - every celebration deserves a beautiful invitation, at an affordable price.' },
    { year: '2025', title: '50,000+ Invitations', desc: 'People loved our Marathi, Hindi and English designs across India.' },
    { year: '2026', title: 'Your Favourite Brand', desc: 'Now we are becoming the No.1 Digital Invitation Brand in Maharashtra.' }
  ];

  pages = [
    { icon: '🔍', name: 'Search Templates', desc: 'Search Wedding, Birthday - everything in one place' },
    { icon: '🎉', name: 'Invitation Categories', desc: '8+ Categories - From Wedding to Housewarming' },
    { icon: '💌', name: 'Template Details', desc: 'Check photos, price and reviews before you choose' },
    { icon: '✨', name: 'Custom Invitation', desc: 'Add your name and photo to create your own' },
    { icon: '👁️', name: 'View Templates', desc: 'See all trending designs together' },
    { icon: '👤', name: 'Login & Register', desc: 'Save your invitations for later' }
  ];

  values = [
    { icon: '❤️', title: 'Made With Love', desc: 'Every design is made with heart, as if it is for our own family function.' },
    { icon: '🇮🇳', title: 'Indian Tradition', desc: 'We keep Marathi and Indian culture alive with a modern style.' },
    { icon: '💸', title: 'Affordable For All', desc: 'Starting from Free. Everyone deserves a beautiful invitation.' }
  ];
}