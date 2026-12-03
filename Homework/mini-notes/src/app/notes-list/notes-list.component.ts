import { Component, OnInit, inject } from '@angular/core';
import { Note, NoteService } from '../note.service';

@Component({
    selector: 'app-notes-list',
    standalone: true,
    imports: [],
    templateUrl: './notes-list.component.html',
    styleUrl: './notes-list.component.css'
})
export class NotesListComponent implements OnInit {
    private noteService = inject(NoteService);

    notes: Note[] = [];
    isLoading = true;
    errorMessage = '';

    ngOnInit(): void {
        this.noteService.getNotes().subscribe({
            next: (data) => {
                this.notes = data;
                this.isLoading = false;
            },
            error: () => {
                this.errorMessage = 'Не удалось загрузить заметки. Проверьте, запущен ли json-server.';
                this.isLoading = false;
            }
        });
    }

    remove(id: string | number): void {
        this.noteService.deleteNote(id).subscribe({
            next: () => {
                this.notes = this.notes.filter((note) => note.id !== id);
            },
            error: () => {
                this.errorMessage = 'Ошибка при удалении заметки.';
            }
        });
    }
}