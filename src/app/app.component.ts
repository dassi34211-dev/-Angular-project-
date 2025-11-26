import { Component } from '@angular/core';

import { TasksListComponent } from "./tasks-list/tasks-list.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TasksListComponent],
  templateUrl: './app.component.html',  
  styleUrls: ['./app.component.css']
})
export class AppComponent {  
  title = 'my-app';
}