'use client';

import RecommendationForm from '@/components/RecommendationForm';
import { useActionState } from 'react';
import { getDishRecommendations, type RecommendationActionState } from './actions';
import DishCard from '@/components/DishCard';
import { allDishes } from '@/data/dishes';
import type { Dish } from '@/types';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Lightbulb } from "lucide-react";

const initialState: RecommendationActionState = {
  message: null,
  recommendations: null,
  isError: false,
};

export default function RecommendationsPage() {
  const [state, formAction] = useActionState(getDishRecommendations, initialState);

  const recommendedDishesToDisplay: Dish[] = state.recommendations
    ? allDishes.filter(dish => state.recommendations!.includes(dish.name))
    : [];
  
  const unmappedRecommendations = state.recommendations
    ? state.recommendations.filter(recName => !allDishes.some(dish => dish.name === recName))
    : [];

  return (
    <div className="space-y-10">
      <RecommendationForm />
      
      {state.recommendations && (
        <div className="mt-12">
          <h2 className="text-3xl font-headline font-semibold text-center text-primary mb-6">
            Nuestra IA Recomienda...
          </h2>
          {recommendedDishesToDisplay.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
              {recommendedDishesToDisplay.map((dish) => (
                <DishCard key={dish.id} dish={dish} />
              ))}
            </div>
          )}
          {unmappedRecommendations.length > 0 && (
             <Alert className="border-accent bg-accent/10">
              <Lightbulb className="h-5 w-5 text-accent" />
              <AlertTitle className="font-headline text-accent">Más Sugerencias</AlertTitle>
              <AlertDescription>
                <p className="mb-2 text-foreground">Nuestra IA también sugirió estos ítems que no están en nuestro menú visual actual:</p>
                <ul className="list-disc pl-5 space-y-1 text-foreground">
                  {unmappedRecommendations.map((name, index) => (
                    <li key={index}>{name}</li>
                  ))}
                </ul>
              </AlertDescription>
            </Alert>
          )}
          {recommendedDishesToDisplay.length === 0 && unmappedRecommendations.length === 0 && state.message && !state.isError && (
             <p className="text-center text-muted-foreground">{state.message}</p>
          )}
        </div>
      )}
       {state.isError && state.message && (
         <Alert variant="destructive" className="mt-6">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{state.message}</AlertDescription>
          </Alert>
       )}
    </div>
  );
}
