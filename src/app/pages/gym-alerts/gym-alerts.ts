import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { GymComponent } from '../../gym/gym';
@Component({ selector: 'app-gym-alerts', standalone: true, imports: [CommonModule], templateUrl: './gym-alerts.html', styleUrl: './gym-alerts.css' })
export class GymAlertsPageComponent { @Input({ required: true }) ctx!: GymComponent; }
