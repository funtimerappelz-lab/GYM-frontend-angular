import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { GymComponent } from '../../gym/gym';
@Component({ selector: 'app-gym-plans', standalone: true, imports: [CommonModule], templateUrl: './gym-plans.html', styleUrl: './gym-plans.css' })
export class GymPlansPageComponent { @Input({ required: true }) ctx!: GymComponent; }
