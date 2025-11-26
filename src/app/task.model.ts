// src/app/tasks/task.model.ts

export interface Task {
  name: string;                 // שם המשימה
  description: string;          // תיאור המשימה
  status: 'pending' | 'in-progress' | 'completed'; // סטטוס
  dueDate: Date;                // תאריך אחרון לביצוע
}
