
import type { Dish } from '@/types';

// Función auxiliar para formatear nombres de platos a nombres de archivo de imagen
// Asegura minúsculas, reemplaza espacios con guiones, elimina acentos y caracteres especiales.
// Por defecto usa la extensión .jpg si no se especifica otra.
const formatDishNameToImageFile = (dishName: string, extension: string = 'jpg'): string => {
  let normalizedName = dishName
    .toLowerCase() // Convertir a minúsculas
    .normalize("NFD") // Descomponer acentos y caracteres especiales
    .replace(/[\u0300-\u036f]/g, "") // Eliminar diacríticos (acentos)
    .replace(/ñ/g, 'n'); // Reemplazar ñ con n

  normalizedName = normalizedName
    .replace(/\s+/g, '-') // Reemplazar espacios (uno o más) con un solo guion
    .replace(/[^a-z0-9-]/g, '') // Eliminar cualquier caracter restante no alfanumérico o guion
    .replace(/-+/g, '-') // Reemplazar múltiples guiones consecutivos con uno solo
    .replace(/^-+|-+$/g, ''); // Eliminar guiones al principio o al final

  return `/fotos/${normalizedName}.${extension}`;
};

// Funciones específicas por extensión
export const formatDishNameToImageFileWebp = (dishName: string): string => {
  return formatDishNameToImageFile(dishName, 'webp');
};

export const formatDishNameToImageFileJpeg = (dishName: string): string => {
  return formatDishNameToImageFile(dishName, 'jpeg');
};

export const formatDishNameToImageFilePng = (dishName: string): string => {
  return formatDishNameToImageFile(dishName, 'png');
};


export const allDishes: Dish[] = [
  {
    id: '1',
    name: 'Pizza Margherita Clásica',
    description: 'Mozzarella fresca, albahaca y salsa de tomate sobre una base crujiente.',
    imageUrl: formatDishNameToImageFile('Pizza Margherita Clásica'),
    imageHint: 'pizza margherita',
    foodishCategory: 'pizza',
    ingredients: ['masa', 'salsa de tomate', 'mozzarella', 'albahaca', 'aceite de oliva'],
    cuisine: 'Italiana',
    dietaryTags: ['vegetariano'],
    price: '$12.99',
  },
  {
    id: '2',
    name: 'Curry Verde Tailandés Picante',
    description: 'Aromático curry verde con pollo, brotes de bambú y leche de coco.',
    imageUrl: formatDishNameToImageFile('Curry Verde Tailandés Picante'),
    imageHint: 'curry tailandes',
    // No direct Foodish category, will use local image
    ingredients: ['pollo', 'pasta de curry verde', 'leche de coco', 'brotes de bambú', 'pimientos', 'albahaca'],
    cuisine: 'Tailandesa',
    dietaryTags: ['picante'],
    price: '$15.50',
  },
  {
    id: '3',
    name: 'Sopa Vegana de Lentejas',
    description: 'Sopa contundente y nutritiva con lentejas rojas, verduras y especias.',
    imageUrl: formatDishNameToImageFile('Sopa Vegana de Lentejas'),
    imageHint: 'sopa lentejas',
    // No direct Foodish category, will use local image
    ingredients: ['lentejas rojas', 'zanahorias', 'apio', 'cebolla', 'caldo de verduras', 'cúrcuma', 'comino'],
    cuisine: 'Internacional',
    dietaryTags: ['vegano', 'sin gluten'],
    price: '$9.75',
  },
  {
    id: '4',
    name: 'Salmón a la Parrilla con Espárragos',
    description: 'Salmón jugoso a la parrilla servido con espárragos tiernos y salsa de eneldo y limón.',
    imageUrl: formatDishNameToImageFile('Salmón a la Parrilla con Espárragos'),
    imageHint: 'salmon esparragos',
    // No direct Foodish category, will use local image
    ingredients: ['filete de salmón', 'espárragos', 'limón', 'eneldo', 'aceite de oliva'],
    cuisine: 'Americana',
    dietaryTags: ['saludable', 'sin gluten'],
    price: '$18.00',
  },
  {
    id: '5',
    name: 'Tacos de Ternera',
    description: 'Carne de ternera sazonada en tortillas crujientes con lechuga, queso y salsa.',
    imageUrl: formatDishNameToImageFile('Tacos de Ternera'),
    imageHint: 'tacos ternera',
    // No direct Foodish category, 'burger' is closest but not ideal. Will use local image
    ingredients: ['carne picada de ternera', 'sazonador de tacos', 'tortillas de taco', 'lechuga', 'queso cheddar', 'salsa', 'crema agria'],
    cuisine: 'Mexicana',
    dietaryTags: [],
    price: '$13.25',
  },
  {
    id: '6',
    name: 'Ensalada César',
    description: 'Lechuga romana crujiente, queso parmesano, picatostes y aderezo César.',
    imageUrl: formatDishNameToImageFile('Ensalada César'),
    imageHint: 'ensalada cesar',
    // No direct Foodish category, will use local image
    ingredients: ['lechuga romana', 'queso parmesano', 'picatostes', 'aderezo césar'],
    cuisine: 'Americana',
    dietaryTags: ['vegetariano'],
    price: '$10.50',
  },
   {
    id: '7',
    name: 'Pasta Carbonara',
    description: 'Clásica pasta italiana con huevos, queso Pecorino Romano, panceta y pimienta negra.',
    imageUrl: formatDishNameToImageFile('Pasta Carbonara'),
    imageHint: 'pasta carbonara',
    foodishCategory: 'pasta',
    ingredients: ['spaghetti', 'huevos', 'pecorino romano', 'panceta', 'pimienta negra'],
    cuisine: 'Italiana',
    dietaryTags: [],
    price: '$16.00',
  },
  {
    id: '8',
    name: 'Tostada de Aguacate',
    description: 'Aguacate machacado sobre pan artesano tostado, con un toque de escamas de pimiento rojo.',
    imageUrl: formatDishNameToImageFile('Tostada de Aguacate'),
    imageHint: 'tostada aguacate',
    // No direct Foodish category, will use local image
    ingredients: ['aguacate', 'pan artesano', 'escamas de pimiento rojo', 'sal', 'zumo de limón'],
    cuisine: 'Fusión',
    dietaryTags: ['vegano', 'saludable'],
    price: '$11.00',
  },
  {
    id: '9',
    name: 'Pasta Alfredo con Pollo',
    description: 'Cremosa salsa Alfredo con pollo a la parrilla y pasta fettuccine.',
    imageUrl: formatDishNameToImageFile('Pasta Alfredo con Pollo'),
    imageHint: 'pollo alfredo',
    foodishCategory: 'pasta',
    ingredients: ['fettuccine', 'pechuga de pollo', 'nata espesa', 'queso parmesano', 'ajo', 'mantequilla'],
    cuisine: 'Italiana',
    dietaryTags: [],
    price: '$17.00',
  },
  {
    id: '10',
    name: 'Salteado de Verduras con Tofu',
    description: 'Una colorida mezcla de verduras frescas y tofu salteados en una sabrosa salsa, servido con arroz.',
    imageUrl: formatDishNameToImageFile('Salteado de Verduras con Tofu'),
    imageHint: 'tofu salteado',
    foodishCategory: 'rice', // Assuming served with rice
    ingredients: ['tofu', 'brócoli', 'zanahorias', 'pimientos', 'guisantes', 'salsa de soja', 'jengibre', 'ajo', 'arroz'],
    cuisine: 'Asiática',
    dietaryTags: ['vegano', 'vegetariano', 'saludable'],
    price: '$14.50',
  },
  {
    id: '11',
    name: 'Risotto de Champiñones',
    description: 'Cremoso arroz Arborio cocinado con una variedad de champiñones y queso Parmesano.',
    imageUrl: formatDishNameToImageFile('Risotto de Champiñones'),
    imageHint: 'risotto champinones',
    foodishCategory: 'rice',
    ingredients: ['arroz arborio', 'champiñones', 'caldo de verduras', 'cebolla', 'vino blanco', 'queso parmesano', 'mantequilla'],
    cuisine: 'Italiana',
    dietaryTags: ['vegetariano'],
    price: '$16.75',
  },
  {
    id: '12',
    name: 'Sándwich de Cerdo Desmenuzado',
    description: 'Cerdo desmenuzado cocinado a fuego lento en salsa BBQ, servido en pan brioche con ensalada de col.',
    imageUrl: formatDishNameToImageFile('Sándwich de Cerdo Desmenuzado'),
    imageHint: 'sandwich cerdo',
    foodishCategory: 'burger', // Closest category for sandwich type item
    ingredients: ['paleta de cerdo', 'salsa bbq', 'pan brioche', 'ensalada de col'],
    cuisine: 'Americana',
    dietaryTags: [],
    price: '$14.00',
  },
  {
    id: '13',
    name: 'Ensalada Griega',
    description: 'Ensalada griega tradicional con tomates, pepinos, aceitunas, queso feta y un aderezo de limón y hierbas.',
    imageUrl: formatDishNameToImageFile('Ensalada Griega'),
    imageHint: 'ensalada griega',
    // No direct Foodish category, will use local image
    ingredients: ['tomates', 'pepinos', 'aceitunas kalamata', 'queso feta', 'cebolla roja', 'aceite de oliva', 'zumo de limón', 'orégano'],
    cuisine: 'Griega',
    dietaryTags: ['vegetariano', 'sin gluten', 'saludable'],
    price: '$11.50',
  },
  {
    id: '14',
    name: 'Bandeja de Sushi (Selección del Chef)',
    description: 'Una selección de nigiris y makis frescos, elegidos por nuestro chef de sushi.',
    imageUrl: formatDishNameToImageFile('Bandeja de Sushi (Selección del Chef)'),
    imageHint: 'bandeja sushi',
    foodishCategory: 'rice', // Sushi involves rice
    ingredients: ['arroz de sushi', 'nori', 'pescado variado (atún, salmón, etc.)', 'aguacate', 'pepino', 'salsa de soja', 'wasabi', 'jengibre'],
    cuisine: 'Japonesa',
    dietaryTags: [],
    price: '$22.00',
  },
  {
    id: '15',
    name: 'Sopa de Calabaza Butternut',
    description: 'Sopa de calabaza butternut cremosa y reconfortante, ligeramente especiada.',
    imageUrl: formatDishNameToImageFile('Sopa de Calabaza Butternut'),
    imageHint: 'sopa calabaza',
    // No direct Foodish category, will use local image
    ingredients: ['calabaza butternut', 'caldo de verduras', 'cebolla', 'ajo', 'nata', 'nuez moscada', 'canela'],
    cuisine: 'Internacional',
    dietaryTags: ['vegetariano', 'sin gluten'],
    price: '$10.00',
  },
  {
    id: '16',
    name: 'Wrap de Falafel',
    description: 'Crujientes bolas de falafel con hummus, salsa tahini y verduras frescas en un pan de pita.',
    imageUrl: formatDishNameToImageFile('Wrap de Falafel'),
    imageHint: 'wrap falafel',
    // No direct Foodish category, will use local image
    ingredients: ['garbanzos', 'hierbas', 'especias', 'pan de pita', 'hummus', 'salsa tahini', 'lechuga', 'tomate', 'pepino'],
    cuisine: 'Oriente Medio',
    dietaryTags: ['vegano', 'vegetariano'],
    price: '$12.00',
  },
  {
    id: '17',
    name: 'Coulant de Chocolate',
    description: 'Pastel de chocolate caliente con un centro de chocolate fundido, servido con helado de vainilla.',
    imageUrl: formatDishNameToImageFile('Coulant de Chocolate'),
    imageHint: 'coulant chocolate',
    foodishCategory: 'dessert',
    ingredients: ['chocolate negro', 'mantequilla', 'huevos', 'azúcar', 'harina', 'helado de vainilla'],
    cuisine: 'Postre',
    dietaryTags: ['vegetariano'],
    price: '$8.50',
  },
  {
    id: '18',
    name: 'Pad See Ew',
    description: 'Fideos de arroz anchos salteados al estilo tailandés con brócoli chino, huevo y elección de proteína (pollo/ternera/tofu).',
    imageUrl: formatDishNameToImageFile('Pad See Ew'),
    imageHint: 'pad see ew',
    foodishCategory: 'pasta', // Noodle dish
    ingredients: ['fideos de arroz anchos', 'brócoli chino', 'huevo', 'salsa de soja', 'salsa de ostras', 'proteína (pollo/ternera/tofu)'],
    cuisine: 'Tailandesa',
    dietaryTags: [],
    price: '$15.00',
  },
  {
    id: '19',
    name: 'Plato de Shawarma de Pollo',
    description: 'Shawarma de pollo marinado servido con arroz, pan de pita, hummus y salsa de ajo.',
    imageUrl: formatDishNameToImageFile('Plato de Shawarma de Pollo'),
    imageHint: 'shawarma pollo',
    // No direct Foodish category, 'butter-chicken' is for a specific dish. Will use local.
    ingredients: ['pollo', 'especias', 'arroz', 'pan de pita', 'hummus', 'salsa de ajo', 'pepinillos'],
    cuisine: 'Oriente Medio',
    dietaryTags: [],
    price: '$16.50',
  },
  {
    id: '20',
    name: 'Ensalada de Quinoa con Verduras Asadas',
    description: 'Nutritiva ensalada de quinoa con pimientos asados, calabacín y un aderezo de limón y tahini.',
    imageUrl: formatDishNameToImageFile('Ensalada de Quinoa con Verduras Asadas'),
    imageHint: 'ensalada quinoa',
    foodishCategory: 'rice', // Quinoa is grain-like
    ingredients: ['quinoa', 'pimientos', 'calabacín', 'cebolla roja', 'zumo de limón', 'tahini', 'perejil'],
    cuisine: 'Saludable',
    dietaryTags: ['vegano', 'vegetariano', 'sin gluten', 'saludable'],
    price: '$13.75',
  },
  {
    id: '21',
    name: 'Fish and Chips',
    description: 'Clásico pescado rebozado y frito al estilo británico servido con patatas fritas gruesas y salsa tártara.',
    imageUrl: formatDishNameToImageFile('Fish and Chips'),
    imageHint: 'fish chips',
    // No direct Foodish category, will use local image
    ingredients: ['bacalao', 'harina', 'cerveza', 'patatas', 'salsa tártara', 'limón'],
    cuisine: 'Británica',
    dietaryTags: [],
    price: '$17.25',
  },
  {
    id: '22',
    name: 'Sopa de Ramen',
    description: 'Sabroso caldo con fideos ramen, huevo cocido a baja temperatura, panceta de cerdo (o tofu) y nori.',
    imageUrl: formatDishNameToImageFile('Sopa de Ramen'),
    imageHint: 'sopa ramen',
    foodishCategory: 'pasta', // Ramen are noodles
    ingredients: ['fideos ramen', 'caldo (cerdo/pollo/miso)', 'panceta de cerdo (o tofu)', 'huevo cocido', 'nori', 'cebolleta'],
    cuisine: 'Japonesa',
    dietaryTags: [],
    price: '$15.75',
  },
  {
    id: '23',
    name: 'Lassi de Mango',
    description: 'Una refrescante bebida india a base de yogur mezclada con mangos dulces.',
    imageUrl: formatDishNameToImageFile('Lassi de Mango'),
    imageHint: 'lassi mango',
    foodishCategory: 'dessert', // Often considered a sweet drink/dessert
    ingredients: ['pulpa de mango', 'yogur', 'leche', 'azúcar', 'cardamomo'],
    cuisine: 'India',
    dietaryTags: ['vegetariano', 'sin gluten'],
    price: '$5.00',
  },
  {
    id: '24',
    name: 'Gazpacho Andaluz',
    description: 'Sopa fría española refrescante hecha de verduras crudas mezcladas, perfecta para el verano.',
    imageUrl: formatDishNameToImageFile('Gazpacho Andaluz'),
    imageHint: 'gazpacho soup',
    // No direct Foodish category, will use local image
    ingredients: ['tomates', 'pimientos', 'pepinos', 'cebolla', 'ajo', 'aceite de oliva', 'vinagre'],
    cuisine: 'Española',
    dietaryTags: ['vegano', 'vegetariano', 'sin gluten', 'saludable'],
    price: '$8.00',
  },
  {
    id: '25',
    name: 'Paella de Mariscos',
    description: 'Plato de arroz español icónico con una variedad de mariscos frescos, azafrán y verduras.',
    imageUrl: formatDishNameToImageFile('Paella de Mariscos'),
    imageHint: 'seafood paella',
    foodishCategory: 'rice',
    ingredients: ['arroz bomba', 'calamares', 'gambas', 'mejillones', 'almejas', 'azafrán', 'pimientos', 'guisantes', 'tomate'],
    cuisine: 'Española',
    dietaryTags: [],
    price: '$25.00',
  },
  {
    id: '26',
    name: 'Moussaka Griega',
    description: 'Cazuela griega tradicional hecha con capas de berenjena, carne picada de cordero y una rica salsa bechamel.',
    imageUrl: formatDishNameToImageFile('Moussaka Griega'),
    imageHint: 'greek moussaka',
    // No direct Foodish category, will use local image
    ingredients: ['berenjena', 'carne picada de cordero', 'cebolla', 'tomate', 'canela', 'salsa bechamel', 'patatas'],
    cuisine: 'Griega',
    dietaryTags: [],
    price: '$19.00',
  },
  {
    id: '27',
    name: 'Gyoza Japonesa (Empanadillas)',
    description: 'Empanadillas japonesas rellenas de cerdo picado y verduras, fritas en sartén hasta quedar crujientes por debajo.',
    imageUrl: formatDishNameToImageFile('Gyoza Japonesa (Empanadillas)'),
    imageHint: 'japanese gyoza',
    foodishCategory: 'samosa', // Closest for dumpling/filled pastry
    ingredients: ['masa de gyoza', 'cerdo picado', 'col', 'cebolleta', 'jengibre', 'ajo', 'salsa de soja'],
    cuisine: 'Japonesa',
    dietaryTags: [],
    price: '$10.50',
  },
  {
    id: '28',
    name: 'Pollo Tikka Masala',
    description: 'Trozos de pollo marinado a la parrilla en una salsa de curry cremosa y especiada.',
    imageUrl: formatDishNameToImageFile('Pollo Tikka Masala'),
    imageHint: 'chicken tikka masala',
    foodishCategory: 'butter-chicken', // Closest category
    ingredients: ['pollo', 'yogur', 'jengibre', 'ajo', 'garam masala', 'tomate', 'nata', 'cilantro'],
    cuisine: 'India',
    dietaryTags: [],
    price: '$17.50',
  },
  {
    id: '29',
    name: 'Hamburguesa Clásica Americana',
    description: 'Jugosa carne de vacuno a la parrilla con lechuga, tomate, cebolla, pepinillos y queso en un panecillo.',
    imageUrl: formatDishNameToImageFile('Hamburguesa Clásica Americana'),
    imageHint: 'classic burger',
    foodishCategory: 'burger',
    ingredients: ['carne picada de vacuno', 'pan de hamburguesa', 'queso cheddar', 'lechuga', 'tomate', 'cebolla', 'pepinillos', 'ketchup', 'mostaza'],
    cuisine: 'Americana',
    dietaryTags: [],
    price: '$14.00',
  },
  {
    id: '30',
    name: 'Ceviche Peruano',
    description: 'Pescado fresco marinado en zumo de lima con cebolla roja, cilantro y ají limo, servido con batata y maíz cancha.',
    imageUrl: formatDishNameToImageFile('Ceviche Peruano'),
    imageHint: 'peruvian ceviche',
    // No direct Foodish category, will use local image
    ingredients: ['pescado blanco', 'zumo de lima', 'cebolla roja', 'cilantro', 'ají limo', 'batata', 'maíz cancha'],
    cuisine: 'Peruana',
    dietaryTags: ['sin gluten', 'saludable'],
    price: '$16.00',
  },
  {
    id: '31',
    name: 'Sopa Pho Vietnamita',
    description: 'Aromática sopa de fideos vietnamita con un rico caldo de ternera, finas lonchas de ternera, hierbas frescas y brotes de soja.',
    imageUrl: formatDishNameToImageFile('Sopa Pho Vietnamita'),
    imageHint: 'pho soup',
    foodishCategory: 'pasta', // Pho are noodles
    ingredients: ['fideos de arroz', 'caldo de ternera', 'ternera en lonchas finas', 'cebolla', 'jengibre', 'anís estrellado', 'canela', 'hierbabuena', 'cilantro', 'brotes de soja', 'lima'],
    cuisine: 'Vietnamita',
    dietaryTags: ['sin gluten'],
    price: '$15.00',
  },
  {
    id: '32',
    name: 'Arepas Venezolanas (Reina Pepiada)',
    description: 'Pan de maíz venezolano relleno de una mezcla cremosa de pollo desmenuzado, aguacate y mayonesa.',
    imageUrl: formatDishNameToImageFile('Arepas Venezolanas (Reina Pepiada)'),
    imageHint: 'arepas reina pepiada',
    foodishCategory: 'idly', // Idly is steamed rice cake, Arepa is corn cake - somewhat similar concept
    ingredients: ['harina de maíz precocida', 'pollo', 'aguacate', 'mayonesa', 'cebolla', 'cilantro'],
    cuisine: 'Venezolana',
    dietaryTags: ['sin gluten'],
    price: '$12.50',
  },
  {
    id: '33',
    name: 'Feijoada Brasileña',
    description: 'Guiso contundente de frijoles negros con varias carnes de cerdo y ternera, servido con arroz, farofa y berza.',
    imageUrl: formatDishNameToImageFile('Feijoada Brasileña'),
    imageHint: 'brazilian feijoada',
    foodishCategory: 'biryani', // Biryani is a mixed rice dish, Feijoada is a bean stew often with rice. Loose connection.
    ingredients: ['frijoles negros', 'panceta', 'costillas de cerdo', 'salchicha ahumada', 'carne seca', 'cebolla', 'ajo', 'laurel'],
    cuisine: 'Brasileña',
    dietaryTags: [],
    price: '$20.00',
  },
  {
    id: '34',
    name: 'Sachertorte (Tarta Sacher Austriaca)',
    description: 'Clásica tarta de chocolate austriaca con una fina capa de mermelada de albaricoque y glaseado de chocolate negro.',
    imageUrl: formatDishNameToImageFile('Sachertorte (Tarta Sacher Austriaca)'),
    imageHint: 'sachertorte cake',
    foodishCategory: 'dessert',
    ingredients: ['chocolate negro', 'mantequilla', 'azúcar', 'huevos', 'harina', 'mermelada de albaricoque'],
    cuisine: 'Postre',
    dietaryTags: ['vegetariano'],
    price: '$9.00',
  },
  {
    id: '35',
    name: 'Bife de Chorizo Argentino',
    description: 'Un corte grueso y jugoso de solomillo argentino a la parrilla, servido con chimichurri.',
    imageUrl: formatDishNameToImageFile('Bife de Chorizo Argentino'),
    imageHint: 'argentine steak',
    // No direct Foodish category, will use local image
    ingredients: ['bife de chorizo (solomillo)', 'sal gruesa', 'chimichurri (perejil, ajo, orégano, vinagre, aceite)'],
    cuisine: 'Argentina',
    dietaryTags: [],
    price: '$28.00',
  },
  {
    id: '36',
    name: 'Poutine Canadiense',
    description: 'Patatas fritas crujientes cubiertas con cuajada de queso fresco y bañadas en una rica salsa gravy.',
    imageUrl: formatDishNameToImageFile('Poutine Canadiense'),
    imageHint: 'canadian poutine',
    // No direct Foodish category, will use local image
    ingredients: ['patatas fritas', 'cuajada de queso', 'salsa gravy'],
    cuisine: 'Canadiense',
    dietaryTags: ['vegetariano (si la gravy es vegetal)'],
    price: '$11.00',
  },
  {
    id: '37',
    name: 'Kimchi Coreano',
    description: 'Guarnición tradicional coreana de verduras fermentadas y picantes, principalmente col napa y rábano.',
    imageUrl: formatDishNameToImageFile('Kimchi Coreano'),
    imageHint: 'korean kimchi',
    // No direct Foodish category, will use local image
    ingredients: ['col napa', 'rábano coreano', 'gochugaru (chile coreano en polvo)', 'ajo', 'jengibre', 'salsa de pescado', 'cebolleta'],
    cuisine: 'Coreana',
    dietaryTags: ['picante', 'sin gluten (verificar salsa de pescado)'],
    price: '$6.00',
  },
  {
    id: '38',
    name: 'Laksa Malaya (Sopa de Fideos Cremosa)',
    description: 'Sopa de fideos picante y sabrosa con un rico caldo a base de coco, gambas o pollo, tofu puffs y brotes de soja.',
    imageUrl: formatDishNameToImageFile('Laksa Malaya (Sopa de Fideos Cremosa)'),
    imageHint: 'malaysian laksa',
    foodishCategory: 'pasta', // Laksa is a noodle soup
    ingredients: ['fideos de arroz', 'leche de coco', 'pasta de laksa', 'gambas (o pollo)', 'tofu puffs', 'brotes de soja', 'huevo duro', 'hojas de cilantro'],
    cuisine: 'Malaya',
    dietaryTags: ['picante'],
    price: '$16.50',
  },
  {
    id: '39',
    name: 'Katsudon Japonés',
    description: 'Un cuenco de arroz cubierto con una chuleta de cerdo empanada y frita (tonkatsu), huevo y condimentos.',
    imageUrl: formatDishNameToImageFile('Katsudon Japonés'),
    imageHint: 'katsudon bowl',
    foodishCategory: 'rice',
    ingredients: ['chuleta de cerdo', 'huevo', 'cebolla', 'arroz', 'salsa dashi', 'salsa de soja', 'mirin'],
    cuisine: 'Japonesa',
    dietaryTags: [],
    price: '$15.50',
  },
  {
    id: '40',
    name: 'Tiramisú Italiano',
    description: 'Postre italiano clásico hecho con bizcochos de soletilla mojados en café, capas de una mezcla batida de huevos, azúcar y queso mascarpone, espolvoreado con cacao.',
    imageUrl: formatDishNameToImageFile('Tiramisú Italiano'),
    imageHint: 'tiramisu dessert',
    foodishCategory: 'dessert',
    ingredients: ['bizcochos de soletilla', 'café espresso', 'queso mascarpone', 'huevos', 'azúcar', 'cacao en polvo'],
    cuisine: 'Postre',
    dietaryTags: ['vegetariano'],
    price: '$9.50',
  },
  {
    id: '41',
    name: 'Bibimbap Coreano',
    description: 'Un cuenco de arroz coreano cubierto con verduras sazonadas y salteadas, gochujang (pasta de chile), huevo frito y carne en lonchas (generalmente ternera).',
    imageUrl: formatDishNameToImageFile('Bibimbap Coreano'),
    imageHint: 'bibimbap bowl',
    foodishCategory: 'rice',
    ingredients: ['arroz', 'espinacas', 'zanahorias', 'brotes de soja', 'champiñones', 'ternera', 'huevo', 'gochujang'],
    cuisine: 'Coreana',
    dietaryTags: [],
    price: '$17.00',
  },
  {
    id: '42',
    name: 'Churros con Chocolate',
    description: 'Masa frita española, espolvoreada con azúcar y servida con una taza de chocolate caliente espeso para mojar.',
    imageUrl: formatDishNameToImageFile('Churros con Chocolate'),
    imageHint: 'churros chocolate',
    foodishCategory: 'dessert',
    ingredients: ['harina', 'agua', 'sal', 'azúcar', 'aceite para freír', 'chocolate para mojar'],
    cuisine: 'Postre',
    dietaryTags: ['vegetariano'],
    price: '$7.50',
  },
  {
    id: '43',
    name: 'Samosas Indias',
    description: 'Pastelitos fritos u horneados con un relleno sabroso, como patatas especiadas, cebollas, guisantes o lentejas.',
    imageUrl: formatDishNameToImageFile('Samosas Indias'),
    imageHint: 'indian samosas',
    foodishCategory: 'samosa',
    ingredients: ['masa', 'patatas', 'guisantes', 'cebolla', 'especias indias (comino, cilantro, cúrcuma)'],
    cuisine: 'India',
    dietaryTags: ['vegetariano', 'vegano (si no se usa ghee)'],
    price: '$6.50',
  }
];
