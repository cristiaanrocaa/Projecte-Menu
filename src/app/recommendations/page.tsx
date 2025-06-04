'use client';

import RecommendationForm from '@/components/RecommendationForm';
import { useActionState } from 'react'; // Updated import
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
  // This page uses the form state, but the form itself is in RecommendationForm.
  // We need to reflect the results here. We'll re-use the form state logic from the form component
  // for displaying results by passing formAction and initial state to a local useActionState hook.
  // Note: This is a common pattern. The RecommendationForm component handles its internal form state for submission.
  // This page component now also listens to that same action to display results.
  // A more robust solution might involve a shared context or global state manager for complex scenarios.

  // We call useActionState here again to get the latest state *after* the action linked in RecommendationForm runs.
  // This might seem redundant, but it's a way to react to the form submission that happens in a child.
  // For simplicity and to avoid prop drilling the state down and up, we can consider RecommendationForm
  // to take the recommendations as a prop and this page manages the form state.
  // Let's adjust: RecommendationForm will focus on UI and calling the action. This page will manage state & display.
  // However, useActionState is designed to be used directly with the form.
  // The current setup with RecommendationForm having its own useActionState is correct.
  // This page will *also* use a useActionState to manage the *display* of results from the *same* action.
  const [state, formAction] = useActionState(getDishRecommendations, initialState); // Updated usage

  const recommendedDishesToDisplay: Dish[] = state.recommendations
    ? allDishes.filter(dish => state.recommendations!.includes(dish.name))
    : [];
  
  const unmappedRecommendations = state.recommendations
    ? state.recommendations.filter(recName => !allDishes.some(dish => dish.name === recName))
    : [];

  return (
    <div className="space-y-10">
      <RecommendationForm /> {/* This component now internally handles its form submission and state updates */}
      
      {/* This section will react to the state updated by the RecommendationForm's action */}
      {state.recommendations && (
        <div className="mt-12">
          <h2 className="text-3xl font-headline font-semibold text-center text-primary mb-6">
            Our AI Recommends...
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
              <AlertTitle className="font-headline text-accent">More Suggestions</AlertTitle>
              <AlertDescription>
                <p className="mb-2 text-foreground">Our AI also suggested these items which are not on our current visual menu:</p>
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
