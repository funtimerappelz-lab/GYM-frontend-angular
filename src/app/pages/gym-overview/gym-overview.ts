import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { GymComponent } from '../../gym/gym';
import { GymMetricCardComponent } from '../../components/gym-metric-card/gym-metric-card';
@Component({ selector: 'app-gym-overview', standalone: true, imports: [CommonModule, GymMetricCardComponent], templateUrl: './gym-overview.html', styleUrl: './gym-overview.css' })
export class GymOverviewPageComponent { @Input({ required: true }) ctx!: GymComponent; }
