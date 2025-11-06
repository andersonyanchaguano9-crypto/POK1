import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent,
  IonSearchbar, IonSelect, IonSelectOption, IonList, IonItem, IonLabel,
  IonAvatar, IonBadge, IonSpinner, IonGrid, IonRow, IonCol, IonCard,
  IonCardHeader, IonCardTitle, IonCardContent
} from '@ionic/angular/standalone';
import { PokemonService, Pokemon } from '../services/pokemon.service';
import { BehaviorSubject, combineLatest } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-folder',
  templateUrl: './folder.page.html',
  styleUrls: ['./folder.page.scss'],
  imports: [
    CommonModule, FormsModule,
    IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent,
    IonSearchbar, IonSelect, IonSelectOption, IonList, IonItem, IonLabel,
    IonAvatar, IonBadge, IonSpinner, IonGrid, IonRow, IonCol, IonCard,
    IonCardHeader, IonCardTitle, IonCardContent
  ],
})
export class FolderPage implements OnInit {
  allPokemon: Pokemon[] = [];
  filteredPokemon: Pokemon[] = [];
  searchTerm: string = '';
  selectedType: string = 'all';
  loading: boolean = true;
  
  pokemonTypes: string[] = [
    'all', 'normal', 'fire', 'water', 'electric', 'grass', 'ice',
    'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug',
    'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy'
  ];

  private searchSubject = new BehaviorSubject<string>('');
  private typeSubject = new BehaviorSubject<string>('all');

  constructor(private pokemonService: PokemonService) {}

  ngOnInit() {
    this.loadPokemon();
    this.setupFilters();
  }

  loadPokemon() {
    this.loading = true;
    this.pokemonService.getAllPokemonWithDetails(151).subscribe({
      next: (pokemon) => {
        this.allPokemon = pokemon.sort((a, b) => a.id - b.id);
        this.filteredPokemon = [...this.allPokemon];
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading Pokemon:', error);
        this.loading = false;
      }
    });
  }

  setupFilters() {
    combineLatest([
      this.searchSubject.pipe(
        debounceTime(300),
        distinctUntilChanged()
      ),
      this.typeSubject
    ]).subscribe(([searchTerm, selectedType]) => {
      this.filterPokemon(searchTerm, selectedType);
    });
  }

  onSearchChange(event: any) {
    const searchTerm = event.target.value;
    this.searchTerm = searchTerm;
    this.searchSubject.next(searchTerm);
  }

  onTypeChange(event: any) {
    const selectedType = event.detail.value;
    this.selectedType = selectedType;
    this.typeSubject.next(selectedType);
  }

  private filterPokemon(searchTerm: string, selectedType: string) {
    let filtered = [...this.allPokemon];

    // Filtrar por término de búsqueda
    if (searchTerm.trim()) {
      filtered = filtered.filter(pokemon =>
        pokemon.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pokemon.id.toString().includes(searchTerm)
      );
    }

    // Filtrar por tipo
    if (selectedType !== 'all') {
      filtered = filtered.filter(pokemon =>
        pokemon.types.includes(selectedType)
      );
    }

    this.filteredPokemon = filtered;
  }

  getTypeColor(type: string): string {
    const typeColors: { [key: string]: string } = {
      normal: '#A8A878',
      fire: '#F08030',
      water: '#6890F0',
      electric: '#F8D030',
      grass: '#78C850',
      ice: '#98D8D8',
      fighting: '#C03028',
      poison: '#A040A0',
      ground: '#E0C068',
      flying: '#A890F0',
      psychic: '#F85888',
      bug: '#A8B820',
      rock: '#B8A038',
      ghost: '#705898',
      dragon: '#7038F8',
      dark: '#705848',
      steel: '#B8B8D0',
      fairy: '#EE99AC'
    };
    return typeColors[type] || '#68A090';
  }
}
