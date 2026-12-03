import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-edit-invitation-text',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './edit-invitation-text.html',
  styleUrl: './edit-invitation-text.css'
})
export class EditInvitationText {

  selectedField = 'title';


  texts: any = {
    topText: { value: '✦ INVITATION ✦', size: 12, bold: true, italic: false, color: '#ffffff', align: 'center', font: 'Arial, sans-serif' },
    title: { value: 'Shravani Birthday Party', size: 30, bold: true, italic: false, color: '#ffffff', align: 'center', font: 'Georgia, serif' },
    names: { value: 'Shravani Yadav', size: 16, bold: true, italic: false, color: '#ffffff', align: 'center', font: 'Georgia, serif' },
    message: { value: 'Good Food + Great Vibes + Special People - Lets Celebrate!', size: 14, bold: false, italic: true, color: '#ffffff', align: 'center', font: 'Arial, sans-serif' },
    date: { value: '12 October 2026 | 06:00 PM', size: 13, bold: true, italic: false, color: '#ffffff', align: 'center', font: 'Arial, sans-serif' },
    venue: { value: 'Satara, Maharashtra', size: 13, bold: false, italic: false, color: '#ffffff', align: 'center', font: 'Arial, sans-serif' },
    host: { value: 'Hosted By - Yadav Family', size: 12, bold: true, italic: false, color: '#ffffff', align: 'center', font: 'Arial, sans-serif' },
  };

  fields = [
    { key: 'topText', label: '✦ Top Text', icon: '✦' },
    { key: 'title', label: 'Title', icon: 'T' },
    { key: 'names', label: 'Names', icon: '👤' },
    { key: 'message', label: 'Message', icon: '💬' },
    { key: 'date', label: 'Date & Time', icon: '📅' },
    { key: 'venue', label: 'Venue', icon: '📍' },
    { key: 'host', label: 'Hosted By', icon: '👨‍👩‍👧' },
  ];

  colors = ['#ffffff', '#ffe4e6', '#fde68a', '#fbcfe8', '#bfdbfe', '#a7f3d0', '#111827', '#7a1020'];
  fonts = [
    { name: 'Classic', value: 'Georgia, serif' },
    { name: 'Modern', value: 'Arial, sans-serif' },
    { name: 'Elegant', value: "'Times New Roman', serif" },
    { name: 'Fun', value: "'Comic Sans MS', cursive" },
  ];

  get current() { return this.texts[this.selectedField]; }

  selectField(key: string) { this.selectedField = key; }
  toggleBold() { this.current.bold = !this.current.bold; }
  toggleItalic() { this.current.italic = !this.current.italic; }
  changeSize(v: number) { this.current.size = v; }
  changeColor(c: string) { this.current.color = c; }
  changeAlign(a: string) { this.current.align = a; }
  changeFont(f: string) { this.current.font = f; }

  resetAll() {
    this.texts.title.value = 'Shravani Birthday Party';
    this.texts.names.value = 'Shravani Yadav';
    this.texts.message.value = 'Good Food + Great Vibes + Special People - Lets Celebrate!';
    alert('Text Reset Done! ↺');
  }
  onSave() { alert('Invitation Text Saved Successfully! ✨'); }
  onDownload() { alert('Invitation Downloaded! 💌'); }
}