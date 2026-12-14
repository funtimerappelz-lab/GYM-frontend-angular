import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { GymComponent } from '../../gym/gym';
@Component({ selector: 'app-gym-trainers', standalone: true, imports: [CommonModule], templateUrl: './gym-trainers.html', styleUrl: './gym-trainers.css' })
export class GymTrainersPageComponent { @Input({ required: true }) ctx!: GymComponent; }
