'use server';

import { recommendDishes, type RecommendDishesInput, type RecommendDishesOutput } from '@/ai/flows/recommend-dishes';
import { z } from 'zod';

const RecommendationFormSchema = z.object({
  preferences: z.string().min(5, { message: "Preferences must be at least 5 characters long." }),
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
      message: "Validation failed. Please check your inputs.",
      recommendations: null,
      errors: validatedFields.error.flatten().fieldErrors,
      isError: true,
    };
  }

  const input: RecommendDishesInput = {
    preferences: validatedFields.data.preferences,
    dietaryRestrictions: validatedFields.data.dietaryRestrictions || '',
    searchHistory: validatedFields.data.searchHistory || '',
  };

  try {
    const result: RecommendDishesOutput = await recommendDishes(input);
    if (result.dishes && result.dishes.length > 0) {
      return {
        message: "Here are your personalized recommendations!",
        recommendations: result.dishes,
        isError: false,
      };
    } else {
      return {
        message: "No recommendations found based on your criteria. Try broadening your preferences!",
        recommendations: [],
        isError: false, // Not an error, just no results
      };
    }
  } catch (error) {
    console.error("Error getting dish recommendations:", error);
    return {
      message: "An error occurred while fetching recommendations. Please try again later.",
      recommendations: null,
      isError: true,
    };
  }
}
