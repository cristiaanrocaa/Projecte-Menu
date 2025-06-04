'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { getDishRecommendations, type RecommendationActionState } from '@/app/recommendations/actions';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Sparkles } from 'lucide-react';

const initialState: RecommendationActionState = {
  message: null,
  recommendations: null,
  isError: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
      {pending ? 'Getting Recommendations...' : 'Get My Recommendations'}
      {!pending && <Sparkles className="ml-2 h-5 w-5" />}
    </Button>
  );
}

export default function RecommendationForm() {
  const [state, formAction] = useFormState(getDishRecommendations, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message) {
      toast({
        title: state.isError ? 'Error' : 'Recommendation Update',
        description: state.message,
        variant: state.isError ? 'destructive' : 'default',
      });
    }
  }, [state, toast]);

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-2xl text-primary text-center">Personalized Dish Recommendations</CardTitle>
        <CardDescription className="text-center text-muted-foreground">
          Tell us your preferences, and our AI will suggest dishes you'll love!
        </CardDescription>
      </CardHeader>
      <form action={formAction}>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="preferences" className="font-semibold text-foreground">Your Preferences</Label>
            <Textarea
              id="preferences"
              name="preferences"
              placeholder="e.g., I love spicy food, looking for something light, prefer chicken or fish..."
              required
              className="min-h-[100px] focus:ring-primary"
              aria-describedby="preferences-error"
            />
            {state.errors?.preferences && (
              <p id="preferences-error" className="text-sm text-destructive">{state.errors.preferences.join(', ')}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="dietaryRestrictions" className="font-semibold text-foreground">Dietary Restrictions (optional)</Label>
            <Input
              id="dietaryRestrictions"
              name="dietaryRestrictions"
              placeholder="e.g., vegetarian, gluten-free, no nuts"
              className="focus:ring-primary"
              aria-describedby="dietary-error"
            />
            {state.errors?.dietaryRestrictions && (
              <p id="dietary-error" className="text-sm text-destructive">{state.errors.dietaryRestrictions.join(', ')}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="searchHistory" className="font-semibold text-foreground">Recent Cravings or Searches (optional)</Label>
            <Input
              id="searchHistory"
              name="searchHistory"
              placeholder="e.g., pasta, sushi, healthy salads"
              className="focus:ring-primary"
              aria-describedby="search-history-error"
            />
             {state.errors?.searchHistory && (
              <p id="search-history-error" className="text-sm text-destructive">{state.errors.searchHistory.join(', ')}</p>
            )}
          </div>
        </CardContent>
        <CardFooter className="flex flex-col items-center">
          <SubmitButton />
        </CardFooter>
      </form>
    </Card>
  );
}
