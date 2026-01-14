import { Component, computed, signal } from '@angular/core';
import { Todo } from '../../../models/todo.model';
import { TodoInputComponent } from '../../components/todo-input/todo-input';
import { TodoListComponent } from '../../components/todo-list/todo-list';

@Component({
  selector: 'app-todo-page',
  standalone: true,
  imports: [TodoInputComponent, TodoListComponent],
  templateUrl: './todo-page.html',
  styleUrl: './todo-page.css',
})
export class TodoPageComponent {
  todos = signal<Todo[]>([]);

  remainingCount = computed(
    () => this.todos().filter((t) => !t.completed).length
  );

  addTodo(text: string) {
    this.todos.update((todos) => [
      ...todos,
      {
        id: crypto.randomUUID(),
        text,
        completed: false,
        createdAt: Date.now(),
      },
    ]);
  }

  toggleTodo(id: string) {
    this.todos.update((todos) =>
      todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  deleteTodo(id: string) {
    this.todos.update((todos) => todos.filter((t) => t.id !== id));
  }
}
