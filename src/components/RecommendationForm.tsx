'use client';

import { useActionState } from 'react'; 
import { useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { getDishRecommendations, type RecommendationActionState } from '@/app/recommendations/actions';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Sparkles, Loader2 } from 'lucide-react';

const initialState: RecommendationActionState = {
  message: null,
  recommendations: null,
  isError: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          Obteniendo Recomendaciones...
        </>
      ) : (
        <>
          Obtener Mis Recomendaciones
          <Sparkles className="ml-2 h-5 w-5" />
        </>
      )}
    </Button>
  );
}

export default function RecommendationForm() {
  const [state, formAction] = useActionState(getDishRecommendations, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && !state.recommendations) { // Only toast messages that are not success with recommendations
      toast({
        title: state.isError ? 'Error' : 'Actualización',
        description: state.message,
        variant: state.isError ? 'destructive' : 'default',
      });
    }
  }, [state, toast]);

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-2xl text-primary text-center">Recomendaciones de Platos Personalizadas</CardTitle>
        <CardDescription className="text-center text-muted-foreground">
          ¡Dinos tus preferencias y nuestra IA te sugerirá platos que te encantarán!
        </CardDescription>
      </CardHeader>
      <form action={formAction}>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="preferences" className="font-semibold text-foreground">Tus Preferencias</Label>
            <Textarea
              id="preferences"
              name="preferences"
              placeholder="Ej: Me encanta la comida picante, busco algo ligero, prefiero pollo o pescado..."
              required
              className="min-h-[100px] focus:ring-primary"
              aria-describedby="preferences-error"
            />
            {state.errors?.preferences && (
              <p id="preferences-error" className="text-sm text-destructive">{state.errors.preferences.join(', ')}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="dietaryRestrictions" className="font-semibold text-foreground">Restricciones Dietéticas (opcional)</Label>
            <Input
              id="dietaryRestrictions"
              name="dietaryRestrictions"
              placeholder="Ej: vegetariano, sin gluten, sin nueces"
              className="focus:ring-primary"
              aria-describedby="dietary-error"
            />
            {state.errors?.dietaryRestrictions && (
              <p id="dietary-error" className="text-sm text-destructive">{state.errors.dietaryRestrictions.join(', ')}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="searchHistory" className="font-semibold text-foreground">Antojos o Búsquedas Recientes (opcional)</Label>
            <Input
              id="searchHistory"
              name="searchHistory"
              placeholder="Ej: pasta, sushi, ensaladas saludables"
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
