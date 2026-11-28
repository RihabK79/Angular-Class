import { Component, input, output } from '@angular/core';

export interface Produit {
  id: number;
  nom: string;
  prix: number;
}

@Component({
  selector: 'app-produit-card',
  imports: [],
  templateUrl: './produit-card.html',
  styleUrl: './produit-card.scss',
})
export class ProduitCard {
  produit = input.required<Produit>();
  ajouter = output<Produit>();
  markDone() {
    this.ajouter.emit(this.produit());
  }
}


