import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { GymComponent } from '../../gym/gym';
@Component({ selector: 'app-gym-attendance', standalone: true, imports: [CommonModule], templateUrl: './gym-attendance.html', styleUrl: './gym-attendance.css' })
export class GymAttendancePageComponent { @Input({ required: true }) ctx!: GymComponent; }
