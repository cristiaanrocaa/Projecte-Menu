
'use client';

import Image from 'next/image';
import type { Dish } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Leaf, WheatOff, Zap, Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';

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
  const [currentImageUrl, setCurrentImageUrl] = useState(dish.imageUrl);
  const [currentImageHint, setCurrentImageHint] = useState(dish.imageHint || dish.name.toLowerCase());
  const [isLoadingApiImage, setIsLoadingApiImage] = useState(!!dish.foodishCategory);
  const [apiFetchFailed, setApiFetchFailed] = useState(false);
  
  // State to manage image loading error for next/image
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    let isMounted = true;
    if (dish.foodishCategory) {
      setIsLoadingApiImage(true);
      setApiFetchFailed(false);
      setImageError(false); // Reset image error state on new fetch

      fetch(`https://foodish-api.com/api/images/${dish.foodishCategory}/`)
        .then(res => {
          if (!res.ok) {
            throw new Error('Network response was not ok for Foodish API');
          }
          return res.json();
        })
        .then(data => {
          if (isMounted && data.image) {
            setCurrentImageUrl(data.image);
            setCurrentImageHint(dish.foodishCategory!);
          } else if (isMounted) {
            // API returned data but no image, or component unmounted
            setApiFetchFailed(true);
          }
        })
        .catch(() => {
          if (isMounted) {
            setApiFetchFailed(true); // Fallback to local on any error
          }
        })
        .finally(() => {
          if (isMounted) {
            setIsLoadingApiImage(false);
          }
        });
    } else {
      // No foodishCategory, use local image directly
      setCurrentImageUrl(dish.imageUrl);
      setCurrentImageHint(dish.imageHint || dish.name.toLowerCase());
      setIsLoadingApiImage(false);
      setApiFetchFailed(false);
      setImageError(false);
    }
    return () => {
      isMounted = false;
    };
  }, [dish.foodishCategory, dish.imageUrl, dish.imageHint, dish.name]);

  const finalImageUrl = apiFetchFailed ? dish.imageUrl : currentImageUrl;
  const finalImageHint = apiFetchFailed ? (dish.imageHint || dish.name.toLowerCase()) : currentImageHint;

  // If imageError is true, use a placeholder
  const displayUrl = imageError ? `https://placehold.co/600x400.png?text=Error` : finalImageUrl;
  const displayHint = imageError ? "image error" : finalImageHint;

  return (
    <Card className="group flex h-full flex-col overflow-hidden rounded-lg shadow-lg transition-shadow duration-300 ease-in-out">
      <CardHeader className="p-0">
        <div className="aspect-video relative w-full bg-muted/30">
          {dish.foodishCategory && isLoadingApiImage ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <Image
              src={displayUrl}
              alt={dish.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              style={{ objectFit: 'cover' }}
              data-ai-hint={displayHint}
              className="transition-transform duration-300 group-hover:scale-105"
              onError={() => {
                // If the primary image (API or local) fails, or if the placeholder itself fails (unlikely for placehold.co)
                // We set imageError to true. This will cause displayUrl to become the placeholder.
                // Avoid infinite loop if placeholder also fails by checking if current is already placeholder.
                if (!displayUrl.startsWith('https://placehold.co')) {
                    setImageError(true);
                }
              }}
              unoptimized={displayUrl.startsWith('https://foodish-api.com')} // Foodish images are not optimized by default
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

