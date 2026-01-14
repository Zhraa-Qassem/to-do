import { Component, input, output } from '@angular/core';
import { Todo } from '../../../models/todo.model';

@Component({
  selector: 'app-todo-item',
  standalone: true,
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.css',
})
export class TodoItemComponent {
  todo = input.required<Todo>();

  toggle = output<string>();
  delete = output<string>();

  onToggle() {
    this.toggle.emit(this.todo().id);
  }

  onDelete() {
    this.delete.emit(this.todo().id);
  }
}
