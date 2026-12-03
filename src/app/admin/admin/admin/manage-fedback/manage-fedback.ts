import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-feedback',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-fedback.html',
  styleUrl: './manage-fedback.css'
})
export class ManageFedback {
  searchText = '';
  activeFilter = 'All';
  replyText = '';
  replyingTo: any = null;
  selectedFeedback: any = null;

  filters = ['All', '5 Star', '4 Star', 'Low Rating', 'Replied', 'Pending'];

  feedbacks = [
    { id: 1, user: 'Priya Sharma', userImg: 'my1.jpeg', design: 'Royal Wedding Card', designImg: 'my2.jpeg', rating: 5, date: 'Today, 10:30 AM', text: 'Absolutely loved it! The design was so royal and elegant. Everyone at wedding asked where we got it from. Thank you so much! ❤️', sentiment: 'Positive', isReplied: true, reply: 'Thank you so much Priya! Means a lot to us! 💖', likes: 24, isPinned: true },
    { id: 2, user: 'Aarav Patil', userImg: 'my2.jpeg', design: 'Cute Birthday Card', designImg: 'my3.jpeg', rating: 5, date: 'Yesterday', text: 'Best birthday card ever! My friend was so happy. Quality is amazing and delivery was super fast!', sentiment: 'Positive', isReplied: false, reply: '', likes: 18, isPinned: false },
    { id: 3, user: 'Sneha Kulkarni', userImg: 'my3.jpeg', design: 'Engagement Card', designImg: 'my4.jpeg', rating: 4, date: '2 Days Ago', text: 'Very nice design, colors are beautiful. Just wish there were more photo options. Overall happy!', sentiment: 'Positive', isReplied: true, reply: 'Thanks Sneha! We will add more photo options soon! ✨', likes: 12, isPinned: false },
    { id: 4, user: 'Rahul Desai', userImg: 'my4.jpeg', design: 'Diwali Special', designImg: 'my5.jpeg', rating: 2, date: '3 Hours Ago', text: 'Design was okay but text was a little blurry. Expected better quality for the price.', sentiment: 'Negative', isReplied: false, reply: '', likes: 3, isPinned: false },
    { id: 5, user: 'Anjali More', userImg: 'my5.jpeg', design: 'Baby Shower Card', designImg: 'my6.jpeg', rating: 5, date: '1 Day Ago', text: 'So cute! Perfect for my baby shower. Everyone loved the pink theme and cute baby emoji!', sentiment: 'Positive', isReplied: false, reply: '', likes: 15, isPinned: false },
    { id: 6, user: 'Vikram Joshi', userImg: 'my6.jpeg', design: 'House Warming', designImg: 'my1.jpeg', rating: 3, date: '5 Days Ago', text: 'Good design but delivery took 2 days extra. Please improve delivery time.', sentiment: 'Neutral', isReplied: true, reply: 'Sorry for delay Vikram! We are improving delivery. 🙏', likes: 5, isPinned: false },
  ];

  get filteredFeedbacks() {
    return this.feedbacks.filter(f => {
      const matchSearch = f.user.toLowerCase().includes(this.searchText.toLowerCase()) || f.design.toLowerCase().includes(this.searchText.toLowerCase()) || f.text.toLowerCase().includes(this.searchText.toLowerCase());
      let matchFilter = true;
      if (this.activeFilter === '5 Star') matchFilter = f.rating === 5;
      if (this.activeFilter === '4 Star') matchFilter = f.rating === 4;
      if (this.activeFilter === 'Low Rating') matchFilter = f.rating <= 3;
      if (this.activeFilter === 'Replied') matchFilter = f.isReplied;
      if (this.activeFilter === 'Pending') matchFilter = !f.isReplied;
      return matchSearch && matchFilter;
    });
  }

  get totalCount() { return this.feedbacks.length; }
  get avgRating() {
    const sum = this.feedbacks.reduce((s, f) => s + f.rating, 0);
    return (sum / this.feedbacks.length).toFixed(1);
  }
  get fiveStarCount() { return this.feedbacks.filter(f => f.rating === 5).length; }
  get pendingReplyCount() { return this.feedbacks.filter(f => !f.isReplied).length; }

  getRatingPercent(star: number) {
    const count = this.feedbacks.filter(f => f.rating === star).length;
    return (count / this.feedbacks.length) * 100;
  }

  setFilter(f: string) { this.activeFilter = f; }

  openReply(f: any) {
    this.replyingTo = f;
    this.replyText = '';
  }

  closeReply() { this.replyingTo = null; }

  sendReply() {
    if (!this.replyText) { alert('Please write a reply!'); return; }
    if (this.replyingTo) {
      this.replyingTo.reply = this.replyText;
      this.replyingTo.isReplied = true;
      alert(`Reply sent to ${this.replyingTo.user}! 💌`);
      this.replyingTo = null;
    }
  }

  togglePin(f: any) {
    f.isPinned = !f.isPinned;
    if (f.isPinned) alert('Feedback Pinned to Top! 📌');
  }

  deleteFeedback(id: number) {
    if (confirm('Delete this feedback?')) {
      this.feedbacks = this.feedbacks.filter(f => f.id !== id);
    }
  }

  likeFeedback(f: any) {
    f.likes++;
  }

  viewFeedback(f: any) { this.selectedFeedback = f; }
  closeView() { this.selectedFeedback = null; }

  getStars(rating: number) {
    return Array(5).fill(0).map((_, i) => i < rating ? '⭐' : '☆');
  }
}