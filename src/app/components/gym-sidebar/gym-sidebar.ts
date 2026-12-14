import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { GymComponent } from '../../gym/gym';

@Component({ selector: 'app-gym-sidebar', standalone: true, imports: [CommonModule], templateUrl: './gym-sidebar.html', styleUrl: './gym-sidebar.css' })
export class GymSidebarComponent { @Input({ required: true }) ctx!: GymComponent; }
