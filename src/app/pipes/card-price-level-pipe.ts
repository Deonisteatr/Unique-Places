import { Pipe, PipeTransform } from '@angular/core';
import { CardPriceLevel } from '../cards/card';

@Pipe({
  name: 'cardPriceLevel',
})
export class CardPriceLevelPipe implements PipeTransform {
  transform(priceLevel: CardPriceLevel): string {
    let priceText: string;

    switch (priceLevel) {
      case 1:
        priceText = '€';
        break;
      case 2:
        priceText = '€€';
        break;
      case 3:
        priceText = '€€€';
        break;
      case 4:
        priceText = '€€€€';
        break;
      default:
        return '';
    }
    return priceText;
  }
}
