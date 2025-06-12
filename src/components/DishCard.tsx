
'use client';

import Image from 'next/image';
import type { Dish } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Leaf, WheatOff, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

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
  const [currentImageUrl, setCurrentImageUrl] = useState<string>(dish.imageUrl);
  const [isImageLoading, setIsImageLoading] = useState<boolean>(!!dish.foodishCategory);

  useEffect(() => {
    let isMounted = true;
    if (dish.foodishCategory) {
      setIsImageLoading(true);
      fetch(`https://foodish-api.com/api/images/${dish.foodishCategory}/`)
        .then(response => response.json())
        .then(data => {
          if (isMounted && data.image) {
            setCurrentImageUrl(data.image);
          }
        })
        .catch(error => {
          console.error("Failed to fetch image from Foodish API:", error);
          // Fallback to local image already set in currentImageUrl
        })
        .finally(() => {
          if (isMounted) {
            setIsImageLoading(false);
          }
        });
    } else {
      setIsImageLoading(false); // No Foodish category, use local image, not loading.
    }
    return () => {
      isMounted = false;
    };
  }, [dish.foodishCategory, dish.id, dish.imageUrl]);


  return (
    <Card className="group flex h-full flex-col overflow-hidden rounded-lg shadow-lg transition-shadow duration-300 ease-in-out">
      <CardHeader className="p-0">
        <div className="aspect-video relative w-full">
          {isImageLoading ? (
            <Skeleton className="h-full w-full" />
          ) : (
            <Image
              src={currentImageUrl}
              alt={dish.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              style={{ objectFit: 'cover' }}
              data-ai-hint={dish.imageHint || dish.foodishCategory || 'food item'}
              className="transition-transform duration-300 group-hover:scale-105"
              onError={() => {
                // If Foodish API image fails or local image specified by foodishCategory fallback fails, try the original local path
                if (currentImageUrl !== dish.imageUrl && dish.imageUrl.startsWith('/fotos/')) {
                    setCurrentImageUrl(dish.imageUrl);
                } else {
                    // If all else fails (e.g. initial local image was also bad or it was already a failed Foodish link)
                    // You could set a generic placeholder here if you have one
                    // For now, it will show the browser's broken image icon
                    console.error("Failed to load image:", currentImageUrl);
                }
                setIsImageLoading(false);
              }}
              onLoad={() => setIsImageLoading(false)} // Ensure loading is false once an image successfully loads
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
  );
};

export default DishCard;
