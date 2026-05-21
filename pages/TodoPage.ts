import { Page, Locator } from '@playwright/test';

/**
 * Page Object Model for the TodoMVC app
 * Encapsulates all selectors and actions for the Todo page
 * This is the pattern used in production test frameworks
 */
export class TodoPage {
  readonly page: Page;

  // Locators — define selectors once, use everywhere
  readonly newTodoInput: Locator;
  readonly todoItems: Locator;
  readonly todoCount: Locator;
  readonly clearCompletedButton: Locator;
  readonly allFilter: Locator;
  readonly activeFilter: Locator;
  readonly completedFilter: Locator;

  constructor(page: Page) {
    this.page = page;
    // CSS selectors matching the actual TodoMVC DOM structure
    this.newTodoInput         = page.locator('.new-todo');
    this.todoItems            = page.locator('.todo-list li');
    this.todoCount            = page.locator('.todo-count');
    this.clearCompletedButton = page.locator('.clear-completed');
    this.allFilter            = page.locator('.filters a', { hasText: 'All' });
    this.activeFilter         = page.locator('.filters a', { hasText: 'Active' });
    this.completedFilter      = page.locator('.filters a', { hasText: 'Completed' });
  }

  /** Navigate to the Todo app */
  async goto() {
    await this.page.goto('/todomvc');
  }

  /** Add a new todo item */
  async addTodo(text: string) {
    await this.newTodoInput.fill(text);
    await this.newTodoInput.press('Enter');
  }

  /** Mark a todo item as complete by its text */
  async completeTodo(text: string) {
    await this.page
      .locator('.todo-list li')
      .filter({ hasText: text })
      .locator('.toggle')
      .check();
  }

  /** Delete a todo item by hovering and clicking the X button */
  async deleteTodo(text: string) {
    const item = this.page
      .locator('.todo-list li')
      .filter({ hasText: text });
    await item.hover();
    await item.locator('.destroy').click();
  }

  /** Get count of visible todo items */
  async getVisibleCount(): Promise<number> {
    return await this.todoItems.count();
  }
}
