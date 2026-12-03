import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NoteService } from '../note.service';

@Component({
    selector: 'app-note-form',
    standalone: true,
    imports: [ReactiveFormsModule],
    templateUrl: './note-form.component.html',
    styleUrl: './note-form.component.css'
})
export class NoteFormComponent {
    private fb = inject(FormBuilder);
    private noteService = inject(NoteService);

    noteForm: FormGroup = this.fb.group({
        title: ['', [Validators.required, Validators.minLength(3)]],
        text: ['', [Validators.required, Validators.minLength(5)]]
    });

    successMessage = '';
    errorMessage = '';

    get title() {
        return this.noteForm.get('title');
    }

    get text() {
        return this.noteForm.get('text');
    }

    onSubmit(): void {
        this.successMessage = '';
        this.errorMessage = '';

        if (this.noteForm.valid) {
            this.noteService.addNote(this.noteForm.value).subscribe({
                next: () => {
                    this.noteForm.reset();
                    this.successMessage = 'Заметка создана';
                },
                error: () => {
                    this.errorMessage = 'Не удалось создать заметку';
                }
            });
        } else {
            this.noteForm.markAllAsTouched();
        }
    }
}