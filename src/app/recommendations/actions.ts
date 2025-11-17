
'use server';

import { recommendDishes, type RecommendDishesInput, type RecommendDishesOutput } from '@/ai/flows/recommend-dishes';
import { allDishes } from '@/data/dishes';
import { z } from 'zod';

const RecommendationFormSchema = z.object({
  preferences: z.string().min(5, { message: "Por favor, describe tus preferencias con al menos 5 caracteres." }),
  dietaryRestrictions: z.string().optional(),
  searchHistory: z.string().optional(),
});

export interface RecommendationActionState {
  message: string | null;
  recommendations: string[] | null;
  errors?: {
    preferences?: string[];
    dietaryRestrictions?: string[];
    searchHistory?: string[];
  };
  isError: boolean;
}

export async function getDishRecommendations(
  prevState: RecommendationActionState,
  formData: FormData
): Promise<RecommendationActionState> {
  const validatedFields = RecommendationFormSchema.safeParse({
    preferences: formData.get('preferences'),
    dietaryRestrictions: formData.get('dietaryRestrictions'),
    searchHistory: formData.get('searchHistory'),
  });

  if (!validatedFields.success) {
    return {
      message: "Falló la validación. Por favor revisa tus entradas.",
      recommendations: null,
      errors: validatedFields.error.flatten().fieldErrors,
      isError: true,
    };
  }

  const dishNames = allDishes.map(dish => dish.name);

  const input: RecommendDishesInput = {
    preferences: validatedFields.data.preferences,
    dietaryRestrictions: validatedFields.data.dietaryRestrictions || 'ninguna',
    searchHistory: validatedFields.data.searchHistory || '',
    availableDishes: dishNames,
  };

  try {
    const result: RecommendDishesOutput = await recommendDishes(input);
    if (result.dishes && result.dishes.length > 0) {
      // Filter out any recommendations that don't match exactly with our dish list
      const validRecommendations = result.dishes.filter(rec => dishNames.includes(rec));
      
      if (validRecommendations.length > 0) {
        return {
          message: "¡Aquí tienes tus recomendaciones personalizadas!",
          recommendations: validRecommendations,
          isError: false,
          errors: {},
        };
      } else {
         return {
          message: "No pude encontrar recomendaciones exactas en nuestro menú. ¡Intenta ser más específico con tus preferencias!",
          recommendations: [],
          isError: false,
          errors: {},
        };
      }
    } else {
      return {
        message: "No se encontraron recomendaciones basadas en tus criterios. ¡Intenta ampliar tus preferencias!",
        recommendations: [],
        isError: false,
        errors: {},
      };
    }
  } catch (error) {
    console.error("Error al obtener recomendaciones de platos:", error);
    return {
      message: "Ocurrió un error al buscar recomendaciones. Por favor, inténtalo de nuevo más tarde.",
      recommendations: null,
      isError: true,
      errors: {},
    };
  }
}
