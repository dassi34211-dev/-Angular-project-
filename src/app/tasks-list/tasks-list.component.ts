import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../task.model';
import { TaskDetailsComponent } from '../task-details/task-details.component';

@Component({
  selector: 'app-tasks-list',
  standalone: true,
  imports: [CommonModule, TaskDetailsComponent],
  templateUrl: 'tasks-list.component.html',
  styles: [`
    .tasks-list { border: 1px solid #ccc; padding: 10px; }
    li { cursor: pointer; padding: 5px; }
    li:hover { background-color: #f0f0f0; }
    .container { display: flex; gap: 20px; }

  `]
})
export class TasksListComponent {
  @Output() taskSelected = new EventEmitter<Task>();

  tasks: Task[] = [
    { name: 'לכתוב דוח', description: 'דוח רבעוני על מכירות', status: 'in-progress', dueDate: new Date('2025-11-05') },
    { name: 'לנגן בחליל צד', description: 'תרגול יומי של 30 דקות', status: 'pending', dueDate: new Date('2025-11-10') },
    { name: 'לגמור ש"ב במתמטיקה', description: 'שיעורי בית בעמודים 45-50', status: 'pending', dueDate: new Date('2025-11-07') }
  ];

    selectedTask: Task | null = null;


  onSelectTask(task: Task) {
    this.selectedTask = task;
  }
}
