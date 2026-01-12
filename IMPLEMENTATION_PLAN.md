# Implementation Plan

## Architecture

Simple component-based structure:

```
TodoPageComponent (state + logic)
├── TodoInputComponent
└── TodoListComponent
    └── TodoItemComponent
```

## Project Structure

```
src/app/
├── features/todo/
│   ├── models/todo.model.ts
│   └── presentation/
│       ├── pages/todo-page/
│       └── components/
│           ├── todo-input/
│           ├── todo-list/
│           └── todo-item/
│   └── todo.routes.ts
│
├── app.ts
├── app.routes.ts
└── app.config.ts
```

<!-- 
## Future: Data Layer (API Integration)

When ready to add persistence, add these layers:

```
src/app/features/todo/
├── core/
│   └── use-cases/todo.use-case.ts
├── data/
│   ├── repositories/todo.repository.ts
│   └── data-sources/
│       ├── todo-local.data-source.ts
│       └── todo-api.data-source.ts
```
-->

## Components

| Component | Purpose |
|-----------|---------|
| `todo-page` | Holds `todos` Signal, handles add/toggle/delete |
| `todo-input` | Emits new task text |
| `todo-list` | Receives todos, renders items |
| `todo-item` | Displays single todo, emits toggle/delete |

## State Management

All state in `TodoPageComponent` using Signals:

```typescript
todos = signal<Todo[]>([]);
remainingCount = computed(() => this.todos().filter(t => !t.completed).length);

addTodo(text: string) {
  this.todos.update(todos => [...todos, { id: crypto.randomUUID(), text, completed: false, createdAt: Date.now() }]);
}

toggleTodo(id: string) {
  this.todos.update(todos => todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
}

deleteTodo(id: string) {
  this.todos.update(todos => todos.filter(t => t.id !== id));
}
```

## Key Decisions

| Choice | Why |
|--------|-----|
| Signals | Built-in Angular 20 reactivity |
| `inject()` | Cleaner than constructor DI |
| `@if`/`@for` | Modern Angular control flow |
| No persistence | Keep it simple for v1 |
