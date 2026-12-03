import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-save-invitation',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './save-invitation.html',
  styleUrl: './save-invitation.css'
})
export class SaveInvitation {

  title = 'Shravani Birthday Party';
  names = 'Shravani Yadav';
  date = '2026-10-12';
  venue = 'Satara, Maharashtra';
  occasion = 'Birthday';
  message = 'Good Food + Great Vibes - Lets Celebrate!';

  searchText = '';
  filterOccasion = 'All';
  showSuccess = false;
  savedMessage = '';

  occasions = ['All', 'Birthday', 'Wedding', 'Engagement', 'Baby Shower', 'Farewell', 'Anniversary', 'Festival'];


  savedList: any[] = [
    { id: 1, title: 'Shravani Birthday Party', names: 'Shravani Yadav', date: '2026-10-12', venue: 'Satara', occasion: 'Birthday', emoji: '🎂', theme: 'linear-gradient(180deg, #f3e8ff, #d8b4fe)', message: 'Good Food + Great Vibes - Lets Celebrate!', isFavourite: true, createdAt: 'Today, 6:30 PM' },
    { id: 2, title: 'Rahul & Priya Wedding', names: 'Rahul & Priya', date: '2026-11-20', venue: 'Pune', occasion: 'Wedding', emoji: '💍', theme: 'linear-gradient(180deg, #7a1020, #ff6b8a)', message: 'Together, Forever Begins!', isFavourite: false, createdAt: 'Yesterday, 8:15 PM' },
    { id: 3, title: 'Aarav Baby Shower', names: 'Aarav Family', date: '2026-12-05', venue: 'Solapur', occasion: 'Baby Shower', emoji: '👶', theme: 'linear-gradient(180deg, #ffedd5, #fda4af)', message: 'A Little Star Is Coming!', isFavourite: false, createdAt: '2 days ago' },
  ];

  get filteredList() {
    return this.savedList.filter(item => {
      const matchSearch = item.title.toLowerCase().includes(this.searchText.toLowerCase()) || item.names.toLowerCase().includes(this.searchText.toLowerCase());
      const matchOccasion = this.filterOccasion === 'All' || item.occasion === this.filterOccasion;
      return matchSearch && matchOccasion;
    });
  }

  get favouriteCount() {
    return this.savedList.filter(i => i.isFavourite).length;
  }

  getEmojiForOccasion(occ: string) {
    const map: any = { Birthday: '🎂', Wedding: '💍', Engagement: '❤️', 'Baby Shower': '👶', Farewell: '🌸', Anniversary: '💞', Festival: '🪔', Graduation: '🎓' };
    return map[occ] || '💌';
  }

  getThemeForOccasion(occ: string) {
    const map: any = {
      Birthday: 'linear-gradient(180deg, #f3e8ff, #d8b4fe)',
      Wedding: 'linear-gradient(180deg, #7a1020, #ff6b8a)',
      Engagement: 'linear-gradient(180deg, #831843, #f9a8d4)',
      'Baby Shower': 'linear-gradient(180deg, #ffedd5, #fda4af)',
      Farewell: 'linear-gradient(180deg, #1e3a8a, #60a5fa)',
      Anniversary: 'linear-gradient(180deg, #854d0e, #facc15)',
      Festival: 'linear-gradient(180deg, #7c2d12, #f97316)',
      Graduation: 'linear-gradient(180deg, #0f172a, #38bdf8)',
    };
    return map[occ] || 'linear-gradient(180deg, #7a1020, #c46a6a)';
  }


  onSave() {
    if (!this.title.trim()) {
      alert('Please enter invitation title!');
      return;
    }
    const newItem = {
      id: Date.now(),
      title: this.title,
      names: this.names,
      date: this.date,
      venue: this.venue,
      occasion: this.occasion,
      emoji: this.getEmojiForOccasion(this.occasion),
      theme: this.getThemeForOccasion(this.occasion),
      message: this.message,
      isFavourite: false,
      createdAt: 'Just Now'
    };
    this.savedList.unshift(newItem);
    this.savedMessage = `"${this.title}" Saved Successfully!`;
    this.showSuccess = true;


    setTimeout(() => this.showSuccess = false, 3000);


    localStorage.setItem('myInvitations', JSON.stringify(this.savedList));
  }

  toggleFavourite(item: any) {
    item.isFavourite = !item.isFavourite;
  }

  deleteInvitation(id: number) {
    if (confirm('Are you sure you want to delete this invitation?')) {
      this.savedList = this.savedList.filter(i => i.id !== id);
    }
  }

  duplicateInvitation(item: any) {
    const copy = { ...item, id: Date.now(), title: item.title + ' (Copy)', createdAt: 'Just Now' };
    this.savedList.unshift(copy);
    alert('Duplicated Successfully!');
  }

  onDownload(item: any) {
    alert(`Downloading "${item.title}"...`);
  }

  onShare(item: any) {
    alert(`Share Link Copied!\n${item.title} - Share with your friends!`);
  }

  onEdit(item: any) {
    this.title = item.title;
    this.names = item.names;
    this.date = item.date;
    this.venue = item.venue;
    this.occasion = item.occasion;
    this.message = item.message;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    alert(`Editing "${item.title}" - Now change and Save Again!`);
  }
}