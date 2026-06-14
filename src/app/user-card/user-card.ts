import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-user-card',
  standalone: true,
  imports: [],
  templateUrl: './user-card.html',
  styleUrl: './user-card.css',
})
export class UserCard {
  @Input() user!: { id: number, name: string };
  @Output() delete = new EventEmitter<number>();
  onDelete() {
    this.delete.emit(this.user.id);
  }

}
