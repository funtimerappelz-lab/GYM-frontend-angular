import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { GymComponent } from '../../gym/gym';
@Component({ selector: 'app-gym-members', standalone: true, imports: [CommonModule], templateUrl: './gym-members.html', styleUrl: './gym-members.css' })
export class GymMembersPageComponent { @Input({ required: true }) ctx!: GymComponent; }
