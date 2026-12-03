import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../../services/todo.service';
import { FavoritesService } from '../../services/favorites.service';

@Component({
    selector: 'app-todo-list',
    standalone: true,
    imports: [FormsModule],
    templateUrl: './todo-list.component.html',
    styleUrl: './todo-list.component.css',
})
export class TodoListComponent {
    todoService = inject(TodoService);
    favorites = inject(FavoritesService);

    newTaskTitle = '';

    onAddTask(): void {
        this.todoService.addTodo(this.newTaskTitle);
        this.newTaskTitle = '';
    }
}