import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { GymComponent } from '../../gym/gym';
@Component({ selector: 'app-gym-payments', standalone: true, imports: [CommonModule], templateUrl: './gym-payments.html', styleUrl: './gym-payments.css' })
export class GymPaymentsPageComponent { @Input({ required: true }) ctx!: GymComponent; }
