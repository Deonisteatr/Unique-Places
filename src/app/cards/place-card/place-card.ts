import { Component, EventEmitter, input, InputSignal, output, OutputEmitterRef } from '@angular/core';
import { Card } from '../card';
import { NgClass } from '@angular/common';
import { CardPriceLevelPipe } from '../../pipes/card-price-level-pipe';
import { CardCategoriesPipe } from '../../pipes/card-categories-pipe';
import { TooltipDirective } from '../../shared/ui/tooltip';

@Component({
  imports: [NgClass, CardPriceLevelPipe, CardCategoriesPipe, TooltipDirective],
  selector: 'app-place-card',
  styleUrl: './place-card.scss',
  templateUrl: './place-card.html',
})
export class PlaceCard {
  card: InputSignal<Card>  = input.required<Card>();
  toggleHeartBtn: OutputEmitterRef<number> = output({ alias: 'addedFavorites' });
  toggleConditionCard: OutputEmitterRef<number> = output<number>({ alias: 'toggle' });

  toggle(): void {
    this.toggleConditionCard.emit(this.card().id);
  }

  addedFavorites(event: Event): void {
    event.stopPropagation();
    this.toggleHeartBtn.emit(this.card().id);
  }
}
