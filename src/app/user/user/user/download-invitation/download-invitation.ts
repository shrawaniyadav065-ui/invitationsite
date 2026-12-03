import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-download-invitation',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './download-invitation.html',
  styleUrl: './download-invitation.css'
})
export class DownloadInvitation {
  title = 'Shravani Birthday Party';
  names = 'Shravani Yadav';
  date = '12 October 2026';
  time = '06:00 PM';
  venue = 'Satara, Maharashtra';
  message = 'Good Food + Great Vibes - Lets Celebrate!';

  selectedFormat = 'PNG';
  selectedSize = 'Mobile';
  selectedQuality = 'High';
  includeWatermark = false;
  isDownloading = false;
  downloadProgress = 0;
  showSuccess = false;

  formats = [
    { name: 'PNG', icon: '🖼️', desc: 'Best Quality', size: '2.4 MB', best: 'For WhatsApp Status' },
    { name: 'JPG', icon: '📷', desc: 'Small Size', size: '850 KB', best: 'For Fast Sharing' },
    { name: 'PDF', icon: '📄', desc: 'Print Ready', size: '1.8 MB', best: 'For Printing' },
  ];

  sizes = [
    { name: 'Mobile', icon: '📱', desc: '1080 x 1920 - Story / Status', width: '300px' },
    { name: 'Square', icon: '⬛', desc: '1080 x 1080 - Instagram Post', width: '340px' },
    { name: 'Print', icon: '🖨️', desc: 'A4 Size - Print / Card', width: '260px' },
  ];

  qualities = [
    { name: 'Low', desc: 'Fast Download' },
    { name: 'Medium', desc: 'Balanced' },
    { name: 'High', desc: 'Best Quality' },
  ];

  get fileName() {
    return this.title.replace(/\s+/g, '-') + '.' + this.selectedFormat.toLowerCase();
  }

  get fileSize() {
    if (this.selectedFormat === 'PNG') return this.selectedQuality === 'High' ? '2.4 MB' : this.selectedQuality === 'Medium' ? '1.5 MB' : '800 KB';
    if (this.selectedFormat === 'JPG') return this.selectedQuality === 'High' ? '850 KB' : this.selectedQuality === 'Medium' ? '500 KB' : '250 KB';
    return this.selectedQuality === 'High' ? '1.8 MB' : '1.1 MB';
  }

  selectFormat(f: string) { this.selectedFormat = f; }
  selectSize(s: string) { this.selectedSize = s; }
  selectQuality(q: string) { this.selectedQuality = q; }


  onDownload() {
    this.isDownloading = true;
    this.downloadProgress = 0;
    this.showSuccess = false;

    const interval = setInterval(() => {
      this.downloadProgress += 10;
      if (this.downloadProgress >= 100) {
        clearInterval(interval);
        this.isDownloading = false;
        this.showSuccess = true;
        // Real download logic - create a file and download
        this.downloadFile();
        setTimeout(() => this.showSuccess = false, 4000);
      }
    }, 150);
  }

  downloadFile() {

    const content = `INVITATION\n\n${this.title}\n${this.names}\n${this.date} | ${this.time}\n${this.venue}\n\n${this.message}\n\nFormat: ${this.selectedFormat} | Size: ${this.selectedSize} | Quality: ${this.selectedQuality}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = this.fileName + '.txt';
    a.click();
    window.URL.revokeObjectURL(url);
  }

  onShareWhatsApp() {
    alert('Opening WhatsApp... Share your invitation!');
  }

  onShareInstagram() {
    alert('Opening Instagram... Share your invitation!');
  }

  onCopyLink() {
    alert('Invitation Link Copied! Share with anyone.');
  }
}