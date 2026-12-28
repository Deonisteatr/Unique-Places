import { Component, input, output, OutputEmitterRef } from '@angular/core';
import { Card } from '../card';
import { NgClass } from '@angular/common';
import { CardPriceLevelPipe } from '../card-price-level-pipe';
import { CardCategoriesPipe } from '../card-categories-pipe';
import { TooltipDirective } from '../../shared/ui/tooltip';

@Component({
  imports: [NgClass, CardPriceLevelPipe, CardCategoriesPipe, TooltipDirective],
  selector: 'app-place-details',
  styleUrl: './place-details.scss',
  templateUrl: './place-details.html',
})
export class PlaceDetails {
  card = input.required<Card>();
  toggleHeartBtn: OutputEmitterRef<number> = output({ alias: 'addedFavorites' });
  toggleConditionCard = output<number>({ alias: 'toggle' });

  toggle() {
    this.toggleConditionCard.emit(this.card().id);
  }

  addedFavorites(event: Event) {
    event.stopPropagation();
    this.toggleHeartBtn.emit(this.card().id);
  }
}
