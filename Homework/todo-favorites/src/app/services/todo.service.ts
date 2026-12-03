import { Injectable, inject } from '@angular/core';
import { Todo } from '../models/todo.model';
import { FavoritesService } from './favorites.service';

@Injectable({
    providedIn: 'root',
})
export class TodoService {
    private favoritesService = inject(FavoritesService);

    private todos: Todo[] = [
        { id: 1, title: 'Подготовить структуру компонентов Angular', completed: true },
        { id: 2, title: 'Реализовать сервис избранного на Set', completed: false },
        { id: 3, title: 'Связать удаление задач со счётчиком', completed: false },
    ];

    private nextId = 4;

    getTodos(): Todo[] {
        return this.todos;
    }

    addTodo(title: string): void {
        const trimmed = title.trim();
        if (!trimmed) return;

        this.todos.push({
            id: this.nextId++,
            title: trimmed,
            completed: false,
        });
    }

    toggleCompleted(id: number): void {
        const todo = this.todos.find((item) => item.id === id);
        if (todo) {
            todo.completed = !todo.completed;
        }
    }

    deleteTodo(id: number): void {
        this.todos = this.todos.filter((item) => item.id !== id);
        this.favoritesService.remove(id);
    }
}