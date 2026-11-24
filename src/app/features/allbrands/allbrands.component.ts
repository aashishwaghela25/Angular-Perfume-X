import { Component } from '@angular/core';

@Component({
  selector: 'app-allbrands',
  templateUrl: './allbrands.component.html',
  styleUrls: ['./allbrands.component.css'],
})
export class AllbrandsComponent {
  searchText = '';

  products = [
    { name: 'Acqua di Parma' },
    { name: 'Afnan' },
    { name: 'Amouage' },
    { name: 'Armani' },
    { name: 'Armaf' },
    { name: 'Azzaro' },

    { name: 'BDK Parfums' },
    { name: 'Bentley' },
    { name: 'Bond No. 9' },
    { name: 'Burberry' },
    { name: 'Byredo' },

    { name: 'Calvin Klein' },
    { name: 'Carolina Herrera' },
    { name: 'Cartier' },
    { name: 'Chanel' },
    { name: 'Chloé' },
    { name: 'Christian Dior' },
    { name: 'Clive Christian' },
    { name: 'Coach' },
    { name: 'Creed' },

    { name: 'Davidoff' },
    { name: 'Diptyque' },
    { name: 'Dolce & Gabbana' },
    { name: 'Dunhill' },

    { name: 'Elizabeth Arden' },


    { name: 'Ferrari' },
    { name: 'Floris' },

    { name: 'Givenchy' },
    { name: 'Gucci' },
    { name: 'Guess' },

    { name: 'Hermès' },
    { name: 'Hugo Boss' },

    { name: 'Initio Parfums Privés' },
    { name: 'Issey Miyake' },

    { name: 'Jean Paul Gaultier' },
    { name: 'Jo Malone London' },

    { name: 'Kajal Perfumes' },
    { name: 'Kenzo' },
    { name: 'Kilian Paris' },

    { name: 'Lattafa' },
    { name: 'Le Labo' },
    { name: 'Loewe' },
    { name: 'Louis Vuitton' },

    { name: 'Maison Francis Kurkdjian' },
    { name: 'Maison Margiela' },
    { name: 'Mancera' },
    { name: 'Marc Jacobs' },
    { name: 'Montale' },
    { name: 'Montblanc' },

    { name: 'Narciso Rodriguez' },
    { name: 'Nasomatto' },
    { name: 'Nishane' },
    { name: 'Nina Ricci' },

    { name: 'Ormonde Jayne' },
    { name: 'Oscar de la Renta' },

    { name: 'Paco Rabanne' },
    { name: 'Parfums de Marly' },
    { name: 'Penhaligon’s' },
    { name: 'Prada' },

    { name: 'Ralph Lauren' },
    { name: 'Rasasi' },
    { name: 'Roja Parfums' },
    { name: 'Rochas' },

    { name: 'Serge Lutens' },
    { name: 'Shiseido' },
    { name: 'Sisley' },
    { name: 'Swiss Arabian' },

    { name: 'Tauer Perfumes' },
    { name: 'The House of Oud' },
    { name: 'Tom Ford' },
    { name: 'Tommy Hilfiger' },
    { name: 'Trussardi' },

    { name: 'Ulric de Varens' },

    { name: 'Valentino' },
    { name: 'Van Cleef & Arpels' },
    { name: 'Versace' },
    { name: 'Viktor & Rolf' },

    { name: 'Widian' },
    { name: 'Woods of Windsor' },

    { name: 'Xerjoff' },

    { name: 'Yves Saint Laurent' },
    { name: 'Yves Rocher' },

    { name: 'Zadig & Voltaire' },
    { name: 'Zara' },
    { name: 'Zoologist Perfumes' },
  ];

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchText = input.value;
  }

  get filterProducts() {
    const search = this.searchText.toLowerCase().trim();

    return this.products.filter((product) =>
      product.name.toLowerCase().includes(search),
    );
  }

  get groupedBrands() {
    const groups = new Map<string, typeof this.products>();

    this.filterProducts.forEach((product) => {
      const letter = product.name.charAt(0).toUpperCase();

      if (!groups.has(letter)) {
        groups.set(letter, []);
      }

      groups.get(letter)!.push(product);
    });

    return Array.from(groups.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([letter, brands]) => ({
        letter,
        brands,
      }));
  }
}
