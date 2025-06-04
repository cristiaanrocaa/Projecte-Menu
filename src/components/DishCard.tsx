import Image from 'next/image';
import type { Dish } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Leaf, WheatOff, Zap } from 'lucide-react'; // Example icons

interface DishCardProps {
  dish: Dish;
}

const DietaryIcon = ({ tag }: { tag: string }) => {
  switch (tag.toLowerCase()) {
    case 'vegan':
    case 'vegetarian':
      return <Leaf className="h-4 w-4 text-green-600" />;
    case 'gluten-free':
      return <WheatOff className="h-4 w-4 text-yellow-600" />;
    case 'spicy':
      return <Zap className="h-4 w-4 text-red-600" />;
    default:
      return null;
  }
};

const DishCard = ({ dish }: DishCardProps) => {
  return (
    <Card className="flex flex-col h-full overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 ease-in-out group">
      <CardHeader className="p-0">
        <div className="aspect-video relative w-full">
          <Image
            src={dish.imageUrl}
            alt={dish.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            style={{ objectFit: 'cover' }}
            data-ai-hint={dish.imageHint || 'food item'}
            className="transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="font-headline text-xl mb-2 text-primary">{dish.name}</CardTitle>
        <CardDescription className="text-sm text-muted-foreground mb-3 min-h-[3em] line-clamp-2">{dish.description}</CardDescription>
        <div className="flex flex-wrap gap-2 mb-2">
          {dish.dietaryTags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs flex items-center gap-1 border-accent text-accent">
              <DietaryIcon tag={tag} />
              {tag}
            </Badge>
          ))}
        </div>
         <p className="text-xs text-muted-foreground"><span className="font-semibold">Cocina:</span> {dish.cuisine}</p>
      </CardContent>
      {dish.price && (
        <CardFooter className="p-4 pt-0">
          <p className="text-lg font-semibold text-accent">{dish.price}</p>
        </CardFooter>
      )}
    </Card>
  );
};

export default DishCard;
