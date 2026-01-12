# Implementation Checklist

> **Workflow**: Implement → Verify  
> **Instructions**: Work through tasks sequentially.

---

## Phase 1: Model

- [ ] Create `src/app/features/todo/models/todo.model.ts`
  - Define `Todo` interface: `id`, `text`, `completed`, `createdAt`
- [ ] Verify: `ng build` compiles

---

## Phase 2: Components

### 2.1 Todo Item
- [ ] Create `src/app/features/todo/presentation/components/todo-item/`
- [ ] `todo-item.component.ts`: `@Input() todo`, `@Output() toggled`, `@Output() deleted`
- [ ] `todo-item.component.html`: checkbox, text, delete button
- [ ] `todo-item.component.css`: flex layout, strikethrough for completed

### 2.2 Todo Input
- [ ] Create `src/app/features/todo/presentation/components/todo-input/`
- [ ] `todo-input.component.ts`: `@Output() todoAdded`
- [ ] `todo-input.component.html`: input field, Enter key handler
- [ ] `todo-input.component.css`: input styling

### 2.3 Todo List
- [ ] Create `src/app/features/todo/presentation/components/todo-list/`
- [ ] `todo-list.component.ts`: `@Input() todos`, `@Output() toggled`, `@Output() deleted`
- [ ] `todo-list.component.html`: `@for` loop, `@if` empty state
- [ ] `todo-list.component.css`: list styling

### 2.4 Todo Page
- [ ] Create `src/app/features/todo/presentation/pages/todo-page/`
- [ ] `todo-page.component.ts`:
  - `todos = signal<Todo[]>([])`
  - `remainingCount = computed(...)`
  - `addTodo()`, `toggleTodo()`, `deleteTodo()` methods
- [ ] `todo-page.component.html`: header, input, list, counter
- [ ] `todo-page.component.css`: container styling

---

## Phase 3: Integration

- [ ] Create `src/app/features/todo/todo.routes.ts`
- [ ] Update `src/app/app.routes.ts` with todo route
- [ ] Verify: `ng serve` - app works

---

## Phase 4: Manual Testing

- [ ] Add a new task
- [ ] Mark task as complete
- [ ] Delete a task
- [ ] Verify counter updates correctly

---

## Phase 5: Polish

- [ ] Add hover/focus states
- [ ] Add transitions
- [ ] Ensure mobile responsive
- [ ] Keyboard accessibility (Tab navigation)

---

<!--
## Future: API Integration

When ready to add persistence:

- [ ] Create `src/app/features/todo/core/use-cases/todo.use-case.ts`
- [ ] Create `src/app/features/todo/data/repositories/todo.repository.ts`
- [ ] Create `src/app/features/todo/data/data-sources/todo-api.data-source.ts`
- [ ] Implement API calls: GET, POST, PUT, DELETE
- [ ] Add loading states
- [ ] Add error handling
-->

---

## Completion Criteria

✅ All checkboxes checked  
✅ `ng build` succeeds  
✅ App functions as described in PLANNED_INTERFACE.md
