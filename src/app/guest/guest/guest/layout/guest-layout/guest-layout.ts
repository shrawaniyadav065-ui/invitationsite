import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Footer } from '../../../footer/footer';

@Component({
  selector: 'app-guest-layout',
  imports: [CommonModule, RouterModule, Footer],
  templateUrl: './guest-layout.html',
  styleUrl: './guest-layout.css'
})
export class GuestLayout {

}