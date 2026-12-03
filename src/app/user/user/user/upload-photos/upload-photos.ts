import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-upload-photos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './upload-photos.html',
  styleUrl: './upload-photos.css'
})
export class UploadPhotos {
  photos: any[] = [];
  coverIndex = 0;
  isDragging = false;
  maxPhotos = 6;


  onFilesSelected(event: any) {
    const files = event.target.files;
    this.addFiles(files);
    event.target.value = ''; // Allow same file again
  }


  onDrop(event: DragEvent) {
    event.preventDefault();
    this.isDragging = false;
    if (event.dataTransfer?.files) {
      this.addFiles(event.dataTransfer.files);
    }
  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
    this.isDragging = true;
  }

  onDragLeave() {
    this.isDragging = false;
  }


  addFiles(files: FileList) {
    if (this.photos.length + files.length > this.maxPhotos) {
      alert(`You can upload maximum ${this.maxPhotos} photos!`);
      return;
    }

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!file.type.startsWith('image/')) continue;

      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.photos.push({
          url: e.target.result,
          name: file.name,
          size: (file.size / 1024).toFixed(0) + ' KB'
        });
      };
      reader.readAsDataURL(file);
    }
  }


  removePhoto(index: number) {
    this.photos.splice(index, 1);
    if (this.coverIndex >= this.photos.length) {
      this.coverIndex = 0;
    }
  }


  setAsCover(index: number) {
    this.coverIndex = index;
  }


  moveLeft(index: number) {
    if (index === 0) return;
    const temp = this.photos[index];
    this.photos[index] = this.photos[index - 1];
    this.photos[index - 1] = temp;
    this.updateCoverAfterMove(index, index - 1);
  }

  moveRight(index: number) {
    if (index === this.photos.length - 1) return;
    const temp = this.photos[index];
    this.photos[index] = this.photos[index + 1];
    this.photos[index + 1] = temp;
    this.updateCoverAfterMove(index, index + 1);
  }

  updateCoverAfterMove(oldIndex: number, newIndex: number) {
    if (this.coverIndex === oldIndex) this.coverIndex = newIndex;
    else if (this.coverIndex === newIndex) this.coverIndex = oldIndex;
  }


  loadSamples() {
    const samples = [
      'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=500',
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=500',
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=500',
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=500',
    ];
    samples.forEach((url, i) => {
      this.photos.push({ url: url, name: 'Sample ' + (i + 1), size: 'Sample' });
    });
  }

  clearAll() {
    this.photos = [];
    this.coverIndex = 0;
  }

  onSave() {
    if (this.photos.length === 0) {
      alert('Please upload at least 1 photo!');
      return;
    }
    alert(`${this.photos.length} Photos Saved! Cover Photo is Photo ${this.coverIndex + 1}`);
  }
}