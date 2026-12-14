import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'article[gymClassCard]',
  standalone: true,
  templateUrl: './gym-class-card.html',
  styleUrl: './gym-class-card.css',
})
export class GymClassCardComponent {
  @Input({ required: true }) classId = 0;
  @Input({ required: true }) title = '';
  @Input({ required: true }) image = '';
  @Input({ required: true }) weekday = '';
  @Input({ required: true }) dayNumber = '';
  @Input({ required: true }) trainer = '';
  @Input({ required: true }) duration = 0;
  @Input({ required: true }) time = '';
  @Input() bookedCount = 0;
  @Input() capacity = 0;
  @Input() isMember = false;
  @Input() booked = false;
  @Output() reserve = new EventEmitter<number>();
}
