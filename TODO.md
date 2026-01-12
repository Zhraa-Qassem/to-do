# Implementation Checklist

---

## Phase 1: Components

### Todo Item
- [ ] Create component at `features/todo/presentation/components/todo-item/`
- [ ] Add input for todo data
- [ ] Add outputs for toggle and delete events
- [ ] Template: checkbox, task text, delete button
- [ ] Style: flex layout, strikethrough when completed

### Todo Input
- [ ] Create component at `features/todo/presentation/components/todo-input/`
- [ ] Add output for when task is added
- [ ] Template: text input with placeholder
- [ ] Handle Enter key to submit
- [ ] Clear input after submission

### Todo List
- [ ] Create component at `features/todo/presentation/components/todo-list/`
- [ ] Add input for todos array
- [ ] Add outputs to forward toggle/delete events
- [ ] Template: loop through todos, show empty state message
- [ ] Style: list container

### Todo Page
- [ ] Create component at `features/todo/presentation/pages/todo-page/`
- [ ] Define Todo interface (id, text, completed, createdAt)
- [ ] Create todos signal for state
- [ ] Create computed signal for remaining count
- [ ] Add methods: addTodo, toggleTodo, deleteTodo
- [ ] Template: header, input, list, counter
- [ ] Style: centered container

---

## Phase 2: Integration

- [ ] Create routes file at `features/todo/todo.routes.ts`
- [ ] Update `app.routes.ts` to include todo route
- [ ] Verify app runs with `ng serve`

---

## Phase 3: Testing

- [ ] Add a new task
- [ ] Mark task as complete
- [ ] Delete a task
- [ ] Verify counter updates

---

## Phase 4: Polish

- [ ] Add hover and focus states
- [ ] Add transitions
- [ ] Make mobile responsive
- [ ] Ensure keyboard navigation works

---

<!--
## Future: API Integration

- [ ] Add use-cases layer in core/
- [ ] Add repository layer in data/
- [ ] Implement API data source
- [ ] Add loading and error states
-->

---

## Done When

✅ `ng build` succeeds  
✅ All features work as described in PLANNED_INTERFACE.md
