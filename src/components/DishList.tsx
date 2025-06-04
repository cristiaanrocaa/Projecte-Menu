import type { Dish } from '@/types';
import DishCard from './DishCard';

interface DishListProps {
  dishes: Dish[];
}

const DishList = ({ dishes }: DishListProps) => {
  if (dishes.length === 0) {
    return <p className="text-center text-muted-foreground py-8">No se encontraron platos. ¡Intenta una búsqueda diferente!</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {dishes.map((dish) => (
        <DishCard key={dish.id} dish={dish} />
      ))}
    </div>
  );
};

export default DishList;
