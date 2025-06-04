'use client';

import { useState, useMemo, useEffect } from 'react';
import DishList from '@/components/DishList';
import SearchBar from '@/components/SearchBar';
import { allDishes as initialDishes } from '@/data/dishes';
import type { Dish } from '@/types';
import { Button } from '@/components/ui/button';
import { Filter } from 'lucide-react';

const cuisineTypes = Array.from(new Set(initialDishes.map(dish => dish.cuisine)));
const dietaryTags = Array.from(new Set(initialDishes.flatMap(dish => dish.dietaryTags)));

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState<string>('');
  const [selectedDietaryTag, setSelectedDietaryTag] = useState<string>('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredDishes = useMemo(() => {
    if (!mounted) return []; // Prevent hydration mismatch with initial empty array
    
    let dishes = initialDishes;

    if (searchQuery) {
      const lowerCaseQuery = searchQuery.toLowerCase();
      dishes = dishes.filter(
        (dish) =>
          dish.name.toLowerCase().includes(lowerCaseQuery) ||
          dish.ingredients.join(' ').toLowerCase().includes(lowerCaseQuery) ||
          dish.cuisine.toLowerCase().includes(lowerCaseQuery)
      );
    }

    if (selectedCuisine) {
      dishes = dishes.filter(dish => dish.cuisine === selectedCuisine);
    }

    if (selectedDietaryTag) {
      dishes = dishes.filter(dish => dish.dietaryTags.includes(selectedDietaryTag));
    }

    return dishes;
  }, [searchQuery, selectedCuisine, selectedDietaryTag, mounted]);

  if (!mounted) {
     // Render a loading state or null until the component is mounted client-side
    return (
      <div className="space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-headline font-bold text-primary mb-2">Descubre Tu Próxima Comida Favorita</h1>
          <p className="text-lg text-muted-foreground">Explora nuestro diverso menú y encuentra platos a tu medida.</p>
        </div>
        <div className="animate-pulse">
          <div className="relative mb-8">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 bg-muted-foreground/30 rounded-full"></div>
            <div className="w-full h-12 bg-muted/50 rounded-lg"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-card p-4 rounded-lg shadow-md">
                <div className="aspect-video bg-muted/50 rounded mb-2"></div>
                <div className="h-6 bg-muted/50 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-muted/50 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-headline font-bold text-primary mb-2">Descubre Tu Próxima Comida Favorita</h1>
        <p className="text-lg text-muted-foreground">Explora nuestro diverso menú y encuentra platos a tu medida.</p>
      </div>

      <SearchBar onSearchChange={setSearchQuery} />

      <div className="flex flex-wrap gap-4 mb-8 items-center">
        <Filter className="h-5 w-5 text-muted-foreground" />
        <select
          value={selectedCuisine}
          onChange={(e) => setSelectedCuisine(e.target.value)}
          className="p-2 border rounded-md bg-card text-foreground focus:ring-primary focus:border-primary"
          aria-label="Filtrar por tipo de cocina"
        >
          <option value="">Todas las Cocinas</option>
          {cuisineTypes.map(cuisine => (
            <option key={cuisine} value={cuisine}>{cuisine}</option>
          ))}
        </select>
        <select
          value={selectedDietaryTag}
          onChange={(e) => setSelectedDietaryTag(e.target.value)}
          className="p-2 border rounded-md bg-card text-foreground focus:ring-primary focus:border-primary"
          aria-label="Filtrar por etiqueta dietética"
        >
          <option value="">Todas las Necesidades Dietéticas</option>
          {dietaryTags.map(tag => (
            <option key={tag} value={tag}>{tag}</option>
          ))}
        </select>
        {(selectedCuisine || selectedDietaryTag) && (
          <Button variant="ghost" onClick={() => {setSelectedCuisine(''); setSelectedDietaryTag('');}}>Limpiar Filtros</Button>
        )}
      </div>
      
      <DishList dishes={filteredDishes} />
    </div>
  );
}
