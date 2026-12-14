import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { GymComponent } from '../../gym/gym';

@Component({ selector: 'app-gym-login', standalone: true, imports: [CommonModule], templateUrl: './gym-login.html', styleUrl: './gym-login.css' })
export class GymLoginPageComponent { @Input({ required: true }) ctx!: GymComponent; }
