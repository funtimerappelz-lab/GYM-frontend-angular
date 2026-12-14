import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { GymComponent } from '../../gym/gym';

@Component({ selector: 'app-gym-public-landing', standalone: true, imports: [CommonModule], templateUrl: './gym-public-landing.html', styleUrl: './gym-public-landing.css' })
export class GymPublicLandingPageComponent { @Input({ required: true }) ctx!: GymComponent; }
