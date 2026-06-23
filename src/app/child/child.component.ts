import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Enrollment } from '../models/enrollment';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.css']
})
export class ChildComponent {
  @Input() enrollments: Enrollment[] = [];
  @Output() editEvent = new EventEmitter<Enrollment>();
  @Output() deleteEvent = new EventEmitter<number>();

  onEdit(enrollment: Enrollment): void {
    this.editEvent.emit(enrollment);
  }

  onDelete(id: number): void {
    if (confirm('Are you sure you want to delete this enrollment?')) {
      this.deleteEvent.emit(id);
    }
  }
} 