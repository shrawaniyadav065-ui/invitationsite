import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact-us',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact-us.html',
  styleUrls: ['./contact-us.css']
})
export class ContactUs {
  name: string = '';
  email: string = '';
  subject: string = 'General Question';
  message: string = '';
  msg: string = '';

  subjects = ['General Question', 'Custom Invitation', 'Order Issue', 'Edit After Download', 'Other'];

  async sendMessage() {
    if (!this.name || !this.email || !this.message) {
      alert('Please fill Your Name, Email Address and Your Message!');
      return;
    }
    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: this.name,
          email: this.email,
          subject: this.subject,
          message: this.message
        })
      });
      const data: any = await res.json();
      this.msg = data.message;
      alert('Message Sent Successfully!');
      this.name = ''; this.email = ''; this.message = ''; this.subject = 'General Question';
    } catch (err) {
      alert('Backend is not running! Start node index.js');
    }
  }
}