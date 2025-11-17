'use client';

import RecommendationForm from '@/components/RecommendationForm';
import { useActionState } from 'react';
import { getDishRecommendations, type RecommendationActionState } from './actions';
import DishCard from '@/components/DishCard';
import { allDishes } from '@/data/dishes';
import type { Dish } from '@/types';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Info } from "lucide-react";
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

const initialState: RecommendationActionState = {
  message: null,
  recommendations: null,
  isError: false,
  errors: {},
};

function RecommendationsSkeleton() {
  return (
    <div className="mt-12">
      <h2 className="text-3xl font-headline font-semibold text-center text-primary mb-6">
        Buscando recomendaciones...
      </h2>
       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {[...Array(3)].map((_, i) => (
          <Card key={i}>
            <Skeleton className="aspect-video w-full" />
            <CardContent className="p-4">
              <Skeleton className="h-6 w-3/4 mb-2" />
              <Skeleton className="h-4 w-full mb-4" />
              <Skeleton className="h-4 w-1/2" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}


export default function RecommendationsPage() {
  const [state, formAction, isPending] = useActionState(getDishRecommendations, initialState);

  const recommendedDishesToDisplay: Dish[] = state.recommendations
    ? allDishes.filter(dish => state.recommendations!.includes(dish.name))
    : [];

  return (
    <div className="space-y-10">
      <RecommendationForm formAction={formAction} state={state} />
      
      {isPending && <RecommendationsSkeleton />}

      {!isPending && state.recommendations && (
        <div className="mt-12">
          <h2 className="text-3xl font-headline font-semibold text-center text-primary mb-6">
            Nuestra IA Recomienda...
          </h2>
          {recommendedDishesToDisplay.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
              {recommendedDishesToDisplay.map((dish) => (
                <DishCard key={dish.id} dish={dish} />
              ))}
            </div>
          ) : (
             <Alert className="border-accent bg-accent/10 max-w-2xl mx-auto">
              <Info className="h-5 w-5 text-accent" />
              <AlertTitle className="font-headline text-accent">No se encontraron recomendaciones</AlertTitle>
              <AlertDescription>
                <p className="text-foreground">{state.message || "No hemos podido encontrar platos que coincidan con tus preferencias. ¡Prueba a ser más descriptivo!"}</p>
              </AlertDescription>
            </Alert>
          )}
        </div>
      )}
       {!isPending && state.isError && state.message && (
         <Alert variant="destructive" className="mt-6 max-w-2xl mx-auto">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{state.message}</AlertDescription>
          </Alert>
       )}
    </div>
  );
}
