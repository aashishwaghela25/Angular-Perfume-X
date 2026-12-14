import { Component } from '@angular/core';

@Component({
  selector: 'app-adv-candles',
  templateUrl: './adv-candles.component.html',
  styleUrls: ['./adv-candles.component.css'],
})
export class AdvCandlesComponent {
  homie = [
    { name: 'Creed Scent Candle', image: 'assets/homieFrag/creedCandles.avif' },
    {
      name: 'TomDao Scent Candle',
      image: 'assets/homieFrag/tamDaoCandles1.jpg',
    },
    {
      name: 'Gucci Scent Candle',
      image: 'assets/homieFrag/gucciCandle.webp',
    },
    {
      name: 'Dior Scent Candle',
      image: 'assets/homieFrag/diorCandle.jpg',
    },
    {
      name: 'TomFord Scent Candle',
      image: 'assets/homieFrag/tomfordCandle.jpg',
    },
    {
      name: 'Burberry Scent Candle',
      image: 'assets/homieFrag/burberryCandle.jpg',
    },
    {
      name: 'Prada Scent Candle',
      image: 'assets/homieFrag/pradaCandle.jpg',
    },
    {
      name: 'Parfums de Marly Scent Candle',
      image: 'assets/homieFrag/pmdCandle.webp',
    },
  ];
}
