import { Component, EventEmitter, input, output, OutputEmitterRef } from '@angular/core';
import { Card } from '../card';
import { NgClass } from '@angular/common';

@Component({
  imports: [
    NgClass
  ],
  selector: 'app-place-card',
  styleUrl: './place-card.scss',
  templateUrl: './place-card.html',
})
export class PlaceCard {
  card = input.required<Card>();
  toggleHeartBtn: OutputEmitterRef<number> = output({ alias: 'addedFavorites' });
  toggleCondition = output<number>({ alias: 'toggle' });

  toggle() {
    this.toggleCondition.emit(this.card().id);
  }

  addedFavorites(event: Event) {
    event.stopPropagation();
    this.toggleHeartBtn.emit(this.card().id);
  }
}
