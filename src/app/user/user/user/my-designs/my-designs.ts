import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-my-designs',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './my-designs.html',
  styleUrl: './my-designs.css'
})
export class MyDesigns {
  searchText = '';
  filter = 'All';


  designs = [
    { id: 1, title: 'Wedding', image: 'my1.jpeg', theme: 'linear-gradient(180deg, #f3e8ff, #d8b4fe)', date: '12 Oct 2026', likes: 45, isFavourite: true },
    { id: 2, title: 'Wedding', image: 'my2.jpeg', theme: 'linear-gradient(180deg, #7a1020, #ff6b8a)', date: '20 Nov 2026', likes: 120, isFavourite: false },
    { id: 3, title: 'Ring Ceremony', image: 'my3.jpeg', theme: 'linear-gradient(180deg, #ffedd5, #fda4af)', date: '05 Dec 2026', likes: 32, isFavourite: false },
    { id: 4, title: 'Wedding', image: 'my4.jpeg', emoji: 'linear-gradient(180deg, #7c2d12, #f97316)', date: '08 Nov 2026', likes: 88, isFavourite: true },
    { id: 5, title: 'Birthday Party', image: 'my5.jpeg', theme: 'linear-gradient(180deg, #0f172a, #38bdf8)', date: '15 Dec 2026', likes: 67, isFavourite: false },
    { id: 6, title: 'Birthday Party', image: 'my6.jpeg', theme: 'linear-gradient(180deg, #854d0e, #facc15)', date: '01 Jan 2027', likes: 54, isFavourite: false },
    { id: 7, title: 'Baby Shower', image: 'my7.jpeg', theme: 'linear-gradient(180deg, #f3e8ff, #d8b4fe)', date: '12 Oct 2026', likes: 45, isFavourite: true },
    { id: 8, title: 'Diwali Party', image: 'my8.jpeg', theme: 'linear-gradient(180deg, #7a1020, #ff6b8a)', date: '20 Nov 2026', likes: 120, isFavourite: false },
    { id: 9, title: 'Diwali Party', image: 'my9.jpeg', theme: 'linear-gradient(180deg, #ffedd5, #fda4af)', date: '05 Dec 2026', likes: 32, isFavourite: false },
    { id: 10, title: 'Birthday Party', image: 'my10.jpeg', theme: 'linear-gradient(180deg, #7c2d12, #f97316)', date: '08 Nov 2026', likes: 88, isFavourite: true },
    { id: 11, title: 'Birthday Party', image: 'my11.jpeg', theme: 'linear-gradient(180deg, #0f172a, #38bdf8)', date: '15 Dec 2026', likes: 67, isFavourite: false },
    { id: 12, title: 'Baby Shower', image: 'my12.jpeg', theme: 'linear-gradient(180deg, #854d0e, #facc15)', date: '01 Jan 2027', likes: 54, isFavourite: false },
    { id: 13, title: 'Baby Shower', image: 'my13.jpeg', theme: 'linear-gradient(180deg, #f3e8ff, #d8b4fe)', date: '12 Oct 2026', likes: 45, isFavourite: true },
    { id: 14, title: 'Farewell Party', image: 'my14.jpeg', theme: 'linear-gradient(180deg, #7a1020, #ff6b8a)', date: '20 Nov 2026', likes: 120, isFavourite: false },
    { id: 16, title: 'Farewell Party', image: 'my16.jpeg', theme: 'linear-gradient(180deg, #7c2d12, #f97316)', date: '08 Nov 2026', likes: 88, isFavourite: true },
    { id: 17, title: 'Cocktail Night', image: 'my17.jpeg', theme: 'linear-gradient(180deg, #0f172a, #38bdf8)', date: '15 Dec 2026', likes: 67, isFavourite: false },
    { id: 18, title: 'House Warming Ceremony', image: 'my18.jpeg', theme: 'linear-gradient(180deg, #854d0e, #facc15)', date: '01 Jan 2027', likes: 54, isFavourite: false },
    { id: 19, title: 'Bachelorette Party', image: 'my19.jpeg', theme: 'linear-gradient(180deg, #f3e8ff, #d8b4fe)', date: '12 Oct 2026', likes: 45, isFavourite: true },
    { id: 20, title: 'Farewell Party', image: 'my20.jpeg', theme: 'linear-gradient(180deg, #7a1020, #ff6b8a)', date: '20 Nov 2026', likes: 120, isFavourite: false },
    { id: 21, title: 'House Warming Ceremony', image: 'my21.jpeg', theme: 'linear-gradient(180deg, #ffedd5, #fda4af)', date: '05 Dec 2026', likes: 32, isFavourite: false },
    { id: 22, title: 'Office Inauguration', image: 'my22.jpeg', theme: 'linear-gradient(180deg, #7c2d12, #f97316)', date: '08 Nov 2026', likes: 88, isFavourite: true },

  ];

  get filteredDesigns() {
    return this.designs.filter(d => {
      const matchSearch = d.title.toLowerCase().includes(this.searchText.toLowerCase());
      const matchFilter = this.filter === 'All' || (this.filter === 'Favourites' && d.isFavourite);
      return matchSearch && matchFilter;
    });
  }

  toggleFavourite(d: any) { d.isFavourite = !d.isFavourite; }
  onEdit(d: any) { alert('Editing: ' + d.title); }
  onDownload(d: any) { alert('Downloading: ' + d.title); }
  onShare(d: any) { alert('Link Copied: ' + d.title); }
  onDelete(id: number) {
    if (confirm('Delete this design?')) this.designs = this.designs.filter(d => d.id !== id);
  }
  onDuplicate(d: any) {
    this.designs.unshift({ ...d, id: Date.now(), title: d.title + ' (Copy)' });
  }
}