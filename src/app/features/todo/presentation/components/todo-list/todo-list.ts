import { Component, input, output } from '@angular/core';
import { Todo } from '../../../models/todo.model';
import { TodoItemComponent } from '../todo-item/todo-item';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [TodoItemComponent],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css',
})
export class TodoListComponent {
  todos = input.required<Todo[]>();

  toggle = output<string>();
  delete = output<string>();

  onToggle(id: string) {
    this.toggle.emit(id);
  }

  onDelete(id: string) {
    this.delete.emit(id);
  }
}
