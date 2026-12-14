import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { GymComponent } from '../../gym/gym';
import { GymClassCardComponent } from '../../components/gym-class-card/gym-class-card';

@Component({ selector: 'app-gym-schedule', standalone: true, imports: [CommonModule, GymClassCardComponent], templateUrl: './gym-schedule.html', styleUrl: './gym-schedule.css' })
export class GymSchedulePageComponent { @Input({ required: true }) ctx!: GymComponent; }
