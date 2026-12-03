import { Component } from '@angular/core';
import { FavoritesCounterComponent } from './components/favorites-counter/favorites-counter.component';
import { TodoListComponent } from './components/todo-list/todo-list.component';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [FavoritesCounterComponent, TodoListComponent],
    templateUrl: './app.component.html',
    styleUrl: './app.component.css',
})
export class AppComponent { }