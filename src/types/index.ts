export interface Dish {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  imageHint?: string;
  foodishCategory?: string; // New field for Foodish API category
  ingredients: string[];
  cuisine: string;
  dietaryTags: string[]; // e.g., "vegan", "gluten-free", "spicy"
  price?: string;
}
