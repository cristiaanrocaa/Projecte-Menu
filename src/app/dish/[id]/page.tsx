
import { allDishes } from '@/data/dishes';
import type { Dish } from '@/types';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Leaf, WheatOff, Zap, Utensils, Tag, List, ChefHat } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface DishPageParams {
  params: {
    id: string;
  };
}

const DietaryIcon = ({ tag }: { tag: string }) => {
  switch (tag.toLowerCase()) {
    case 'vegan':
    case 'vegetarian':
      return <Leaf className="h-4 w-4 text-green-600" />;
    case 'sin gluten':
      return <WheatOff className="h-4 w-4 text-yellow-600" />;
    case 'picante':
      return <Zap className="h-4 w-4 text-red-600" />;
    default:
      return <Tag className="h-4 w-4 text-gray-500" />;
  }
};


export default function DishPage({ params }: DishPageParams) {
  const dish: Dish | undefined = allDishes.find((d) => d.id === params.id);

  if (!dish) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="mb-6">
        <Button variant="ghost" asChild>
          <Link href="/">&larr; Volver al menú</Link>
        </Button>
      </div>

      <Card className="overflow-hidden shadow-xl">
        <div className="grid md:grid-cols-2">
          <div className="relative w-full aspect-[4/3]">
            <Image
              src={dish.imageUrl}
              alt={dish.name}
              fill
              style={{ objectFit: 'cover' }}
              className="bg-muted"
            />
          </div>
          <div className="p-6 md:p-8 flex flex-col">
            <h1 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-2">{dish.name}</h1>
            {dish.price && (
              <p className="text-2xl font-semibold text-accent mb-4">{dish.price}</p>
            )}
            <p className="text-muted-foreground mb-6">{dish.description}</p>
            
            <div className="space-y-4 text-sm flex-grow">
               <div className="flex items-center gap-3">
                <ChefHat className="h-5 w-5 text-secondary" />
                <span className="font-semibold">Cocina:</span>
                <Badge variant="secondary">{dish.cuisine}</Badge>
              </div>

              <div className="flex items-start gap-3">
                 <List className="h-5 w-5 text-secondary mt-0.5" />
                 <div>
                    <span className="font-semibold">Ingredientes:</span>
                    <p className="text-muted-foreground capitalize">{dish.ingredients.join(', ')}</p>
                 </div>
              </div>
             
              {dish.dietaryTags.length > 0 && (
                <div className="flex items-start gap-3">
                   <Leaf className="h-5 w-5 text-secondary mt-0.5"/>
                   <div>
                      <span className="font-semibold">Etiquetas Dietéticas:</span>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {dish.dietaryTags.map((tag) => (
                          <Badge key={tag} variant="outline" className="flex items-center gap-1.5 border-accent text-accent">
                            <DietaryIcon tag={tag} />
                            {tag}
                          </Badge>
                        ))}
                      </div>
                   </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
