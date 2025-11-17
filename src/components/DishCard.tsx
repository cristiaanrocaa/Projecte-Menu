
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
  const [imageUrl, setImageUrl] = useState(dish.imageUrl); // Start with local URL
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);
    setHasError(false);

    if (dish.foodishCategory) {
      fetch(`https://foodish-api.com/api/images/${dish.foodishCategory}/`)
        .then(res => {
          if (!res.ok) throw new Error('API fetch failed');
          return res.json();
        })
        .then(data => {
          if (isMounted && data.image) {
            setImageUrl(data.image); // Set API image URL
          } else {
             if(isMounted) setImageUrl(dish.imageUrl); // Fallback to local if API gives no image
          }
        })
        .catch(() => {
          if (isMounted) setImageUrl(dish.imageUrl); // Fallback to local on API error
        })
        .finally(() => {
          if(isMounted) setIsLoading(false);
        });
    } else {
      setImageUrl(dish.imageUrl); // No category, use local image
      setIsLoading(false);
    }

    return () => {
      isMounted = false;
    };
  }, [dish.id, dish.foodishCategory, dish.imageUrl]);

  const handleImageError = () => {
    // This handles errors from BOTH API and local image attempts
    if (imageUrl !== dish.imageUrl) {
      // If the failing image was from the API, try the local one.
      setImageUrl(dish.imageUrl);
    } else {
      // If the local one also fails (or was the first to fail), set error state.
      setHasError(true);
    }
  };
  
  const imageToShow = hasError 
    ? `https://placehold.co/600x400/EEE/31343C?text=Imagen+no+disponible` 
    : imageUrl;

  const isFoodishImage = imageToShow.startsWith('https://foodish-api.com');

  return (
    <Link href={`/dish/${dish.id}`} className="group block h-full">
      <Card className="flex h-full flex-col overflow-hidden rounded-lg shadow-lg transition-shadow duration-300 ease-in-out h-full group-hover:shadow-primary/20 group-hover:border-primary/50">
        <CardHeader className="p-0">
          <div className="aspect-video relative w-full bg-muted/30">
            {isLoading && !hasError ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <Image
                key={imageToShow} // Force re-render if src changes
                src={imageToShow}
                alt={dish.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                style={{ objectFit: 'cover' }}
                data-ai-hint={dish.imageHint || dish.name.toLowerCase()}
                className="transition-transform duration-300 group-hover:scale-105"
                onError={handleImageError}
                onLoad={() => setIsLoading(false)} // Stop loading once an image (API or local) successfully loads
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
