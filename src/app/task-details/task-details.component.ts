import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../task.model';

@Component({
  selector: 'app-task-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-details.component.html'
})
export class TaskDetailsComponent {
  // שמות תואמים ל-template
  @Input() selectedTask: Task | null = null;
  @Input() tasks: Task[] = [];
  @Output() taskChange = new EventEmitter<Task>();

  get selectedTaskIndex(): number {
    if (!this.selectedTask) return -1;
    return this.tasks.findIndex(t => t === this.selectedTask);
  }

  prevTask(): void {
    const idx = this.selectedTaskIndex;
    if (idx > 0) {
      this.taskChange.emit(this.tasks[idx - 1]);
    }
  }

  nextTask(): void {
    const idx = this.selectedTaskIndex;
    if (idx >= 0 && idx < this.tasks.length - 1) {
      this.taskChange.emit(this.tasks[idx + 1]);
    }
  }
}
