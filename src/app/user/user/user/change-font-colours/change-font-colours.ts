import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-change-font-colour',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './change-font-colours.html',
  styleUrl: './change-font-colours.css'
})
export class ChangeFontColours {
  selectedText = 'title';

  texts: any = {
    title: { value: 'Shravani Birthday Party', color: '#ffffff' },
    names: { value: 'Shravani Yadav', color: '#ffe4e6' },
    message: { value: 'Good Food + Great Vibes - Lets Celebrate!', color: '#fde68a' },
    date: { value: '12 October 2026 | 06:00 PM', color: '#ffffff' },
  };

  colors = [
    { name: 'White', code: '#ffffff' },
    { name: 'Black', code: '#111827' },
    { name: 'Maroon', code: '#7a1020' },
    { name: 'Pink', code: '#ec4899' },
    { name: 'Light Pink', code: '#fbcfe8' },
    { name: 'Golden', code: '#f59e0b' },
    { name: 'Yellow', code: '#fde68a' },
    { name: 'Purple', code: '#7c3aed' },
    { name: 'Lavender', code: '#d8b4fe' },
    { name: 'Blue', code: '#2563eb' },
    { name: 'Sky Blue', code: '#38bdf8' },
    { name: 'Green', code: '#16a34a' },
  ];

  customColor = '#ff6b8a';

  get current() {
    return this.texts[this.selectedText];
  }

  selectText(key: string) {
    this.selectedText = key;
  }

  changeColor(code: string) {
    this.current.color = code;
    this.customColor = code;
  }

  applyCustomColor() {
    this.current.color = this.customColor;
  }

  resetColor() {
    this.texts.title.color = '#ffffff';
    this.texts.names.color = '#ffe4e6';
    this.texts.message.color = '#fde68a';
    this.texts.date.color = '#ffffff';
    alert('Colours Reset Done!');
  }

  onSave() {
    alert('Font Colour Saved Successfully!');
  }
}