
'use client';

import Image from 'next/image';
import type { Dish } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Leaf, WheatOff, Zap, Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import Link from 'next/link';

interface DishCardProps {
  dish: Dish;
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
      return null;
  }
};

const DishCard = ({ dish }: DishCardProps) => {
  const [imageUrlToDisplay, setImageUrlToDisplay] = useState<string>(dish.imageUrl);
  const [imageHintToDisplay, setImageHintToDisplay] = useState<string>(dish.imageHint || dish.name.toLowerCase());
  const [isLoadingApi, setIsLoadingApi] = useState<boolean>(false);
  const [currentAttemptType, setCurrentAttemptType] = useState<'api' | 'local' | 'placeholder'>(dish.foodishCategory ? 'api' : 'local');

  useEffect(() => {
    let isMounted = true;
    // Initialize states based on whether foodishCategory is present
    setImageUrlToDisplay(dish.imageUrl); // Default to local
    setImageHintToDisplay(dish.imageHint || dish.name.toLowerCase());
    setCurrentAttemptType(dish.foodishCategory ? 'api' : 'local');
    setIsLoadingApi(!!dish.foodishCategory);

    if (dish.foodishCategory) {
      fetch(`https://foodish-api.com/api/images/${dish.foodishCategory}/`)
        .then(res => {
          if (!res.ok) {
            throw new Error('Foodish API request failed');
          }
          return res.json();
        })
        .then(data => {
          if (isMounted && data.image) {
            setImageUrlToDisplay(data.image);
            setImageHintToDisplay(dish.foodishCategory!);
            // currentAttemptType remains 'api'
          } else if (isMounted) {
            // API successful but no image, or component unmounted, use local
            setCurrentAttemptType('local'); // Fallback to local image (already set as default)
          }
        })
        .catch(() => {
          if (isMounted) {
            // API fetch failed, use local image (already set as default)
            setCurrentAttemptType('local');
          }
        })
        .finally(() => {
          if (isMounted) {
            setIsLoadingApi(false);
          }
        });
    }

    return () => {
      isMounted = false;
    };
  }, [dish.id, dish.foodishCategory, dish.imageUrl, dish.imageHint, dish.name]); // dish.id ensures re-run for new dish

  const handleImageError = () => {
    if (currentAttemptType === 'api') {
      // Foodish API image failed in <Image/>, try local fallback
      setImageUrlToDisplay(dish.imageUrl);
      setImageHintToDisplay(dish.imageHint || dish.name.toLowerCase());
      setCurrentAttemptType('local');
    } else if (currentAttemptType === 'local') {
      // Local image (either primary or as fallback) failed in <Image/>, use placeholder
      setImageUrlToDisplay(`https://placehold.co/600x400.png?text=Error`);
      setImageHintToDisplay('image error');
      setCurrentAttemptType('placeholder');
    }
    // If currentAttemptType is 'placeholder' and it errors, do nothing to prevent loops.
  };
  
  const isFoodishImage = imageUrlToDisplay.startsWith('https://foodish-api.com');

  return (
    <Link href={`/dish/${dish.id}`} className="group block h-full">
      <Card className="flex h-full flex-col overflow-hidden rounded-lg shadow-lg transition-shadow duration-300 ease-in-out h-full group-hover:shadow-primary/20 group-hover:border-primary/50">
        <CardHeader className="p-0">
          <div className="aspect-video relative w-full bg-muted/30">
            {isLoadingApi && currentAttemptType === 'api' ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <Image
                key={imageUrlToDisplay} // Force re-render if src changes, especially for API images
                src={imageUrlToDisplay}
                alt={dish.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                style={{ objectFit: 'cover' }}
                data-ai-hint={imageHintToDisplay}
                className="transition-transform duration-300 group-hover:scale-105"
                onError={handleImageError}
                unoptimized={isFoodishImage}
              />
            )}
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
    </Link>
  );
};

export default DishCard;
