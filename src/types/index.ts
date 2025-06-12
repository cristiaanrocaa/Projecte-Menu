
export interface Dish {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  imageHint?: string;
  ingredients: string[];
  cuisine: string;
  dietaryTags: string[]; // e.g., "vegan", "gluten-free", "spicy"
  price?: string;
  foodishCategory?: string; // Categoria para Foodish API (ej: 'pizza', 'burger')
}

