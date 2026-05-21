import { test, expect } from '@playwright/test';
import { TodoPage } from '../pages/TodoPage';

/**
 * Tests for TodoMVC — https://demo.playwright.dev/todomvc
 *
 * This demonstrates:
 * - Page Object Model pattern
 * - Happy path tests
 * - Edge cases
 * - State validation
 */

test.describe('Todo App — Adding Items', () => {

  test('should add a single todo item', async ({ page }) => {
    const todoPage = new TodoPage(page);
    await todoPage.goto();

    await todoPage.addTodo('Buy groceries');

    // Assert item appears in the list
    await expect(todoPage.todoItems).toHaveCount(1);
    await expect(todoPage.todoItems.first()).toContainText('Buy groceries');
  });

  test('should add multiple todo items', async ({ page }) => {
    const todoPage = new TodoPage(page);
    await todoPage.goto();

    await todoPage.addTodo('First task');
    await todoPage.addTodo('Second task');
    await todoPage.addTodo('Third task');

    await expect(todoPage.todoItems).toHaveCount(3);
    await expect(todoPage.todoCount).toContainText('3 items left');
  });

  test('should not add empty todo item', async ({ page }) => {
    const todoPage = new TodoPage(page);
    await todoPage.goto();

    // Press enter on empty input
    await todoPage.newTodoInput.press('Enter');

    // No item should be added
    await expect(todoPage.todoItems).toHaveCount(0);
  });

  test('should trim whitespace from todo text', async ({ page }) => {
    const todoPage = new TodoPage(page);
    await todoPage.goto();

    await todoPage.addTodo('  Trimmed text  ');

    await expect(todoPage.todoItems.first()).toContainText('Trimmed text');
  });
});

test.describe('Todo App — Completing Items', () => {

  test('should mark a todo as complete', async ({ page }) => {
    const todoPage = new TodoPage(page);
    await todoPage.goto();

    await todoPage.addTodo('Write test report');
    await todoPage.completeTodo('Write test report');

    // Count should update to 0 remaining
    await expect(todoPage.todoCount).toContainText('0 items left');
  });

  test('completed items appear in Completed filter', async ({ page }) => {
    const todoPage = new TodoPage(page);
    await todoPage.goto();

    await todoPage.addTodo('Done task');
    await todoPage.addTodo('Pending task');
    await todoPage.completeTodo('Done task');

    // Switch to Completed filter
    await todoPage.completedFilter.click();

    // Only completed item visible
    await expect(todoPage.todoItems).toHaveCount(1);
    await expect(todoPage.todoItems.first()).toContainText('Done task');
  });

  test('active items appear in Active filter', async ({ page }) => {
    const todoPage = new TodoPage(page);
    await todoPage.goto();

    await todoPage.addTodo('Done task');
    await todoPage.addTodo('Pending task');
    await todoPage.completeTodo('Done task');

    // Switch to Active filter
    await todoPage.activeFilter.click();

    // Only pending item visible
    await expect(todoPage.todoItems).toHaveCount(1);
    await expect(todoPage.todoItems.first()).toContainText('Pending task');
  });
});

test.describe('Todo App — Edge Cases', () => {

  test('should handle very long todo text', async ({ page }) => {
    const todoPage = new TodoPage(page);
    await todoPage.goto();

    const longText = 'A'.repeat(200);
    await todoPage.addTodo(longText);

    // Item should still be added
    await expect(todoPage.todoItems).toHaveCount(1);
  });

  test('should handle special characters', async ({ page }) => {
    const todoPage = new TodoPage(page);
    await todoPage.goto();

    await todoPage.addTodo('Test with <script>alert("xss")</script>');

    // Item should appear as text, not execute as script
    await expect(todoPage.todoItems.first())
      .toContainText('<script>');
  });

  test('page title should be correct', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    await expect(page).toHaveTitle(/TodoMVC/);
  });
});

test.describe('Todo App — Clear Completed', () => {

  test('clear completed removes only finished items', async ({ page }) => {
    const todoPage = new TodoPage(page);
    await todoPage.goto();

    await todoPage.addTodo('Keep this');
    await todoPage.addTodo('Remove this');
    await todoPage.completeTodo('Remove this');

    await todoPage.clearCompletedButton.click();

    // Only non-completed item remains
    await expect(todoPage.todoItems).toHaveCount(1);
    await expect(todoPage.todoItems.first()).toContainText('Keep this');
  });
});

test.describe('Todo App — Deleting Items', () => {

  test('should delete a todo item', async ({ page }) => {
    const todoPage = new TodoPage(page);
    await todoPage.goto();

    await todoPage.addTodo('Delete me');
    await todoPage.deleteTodo('Delete me');

    await expect(todoPage.todoItems).toHaveCount(0);
  });

  test('should delete only the targeted item', async ({ page }) => {
    const todoPage = new TodoPage(page);
    await todoPage.goto();

    await todoPage.addTodo('Keep me');
    await todoPage.addTodo('Delete me');
    await todoPage.deleteTodo('Delete me');

    await expect(todoPage.todoItems).toHaveCount(1);
    await expect(todoPage.todoItems.first()).toContainText('Keep me');
  });
});
