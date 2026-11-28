import { Component, signal } from '@angular/core';
import { ProduitCard, Produit } from '../produit-card/produit-card';

@Component({
  selector: 'app-catalogue',
  imports: [ProduitCard],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.scss',
})
export class Catalogue {
  produits = signal<Produit[]>([
    { id: 1, nom: 'Produit 1', prix: 10.99 },
    { id: 2, nom: 'Produit 2', prix: 19.99 },
    { id: 3, nom: 'Produit 3', prix: 5.99 },
  ]);

  ajouter(produit: Produit) {
    this.produits.update(list => [...list, produit]);
  }
}
