import { useNavigate, useParams } from '@tanstack/react-router';
import { useGetRestaurant, useGetRestaurantMenu } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Clock, Loader2 } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import MenuItemCard from '../components/MenuItemCard';
import { Category } from '../backend';

export default function RestaurantMenuPage() {
  const navigate = useNavigate();
  const { id } = useParams({ from: '/restaurants/$id' });
  const restaurantId = BigInt(id);

  const { data: restaurant, isLoading: restaurantLoading, error: restaurantError } = useGetRestaurant(restaurantId);
  const { data: menuItems, isLoading: menuLoading, error: menuError } = useGetRestaurantMenu(restaurantId);

  const isLoading = restaurantLoading || menuLoading;
  const error = restaurantError || menuError;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 animate-spin text-orange-600 mx-auto" />
          <p className="text-lg text-muted-foreground">Loading menu...</p>
        </div>
      </div>
    );
  }

  if (error || !restaurant) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Alert variant="destructive" className="max-w-md">
          <AlertDescription>
            Failed to load restaurant menu. Please try again later.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  const categorizeItems = () => {
    const categories = {
      appetizer: menuItems?.filter(item => item.category === Category.appetizer) || [],
      main: menuItems?.filter(item => item.category === Category.main) || [],
      dessert: menuItems?.filter(item => item.category === Category.dessert) || [],
      beverage: menuItems?.filter(item => item.category === Category.beverage) || [],
    };
    return categories;
  };

  const categorizedItems = categorizeItems();

  const categoryLabels = {
    appetizer: 'Appetizers',
    main: 'Main Courses',
    dessert: 'Desserts',
    beverage: 'Beverages',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-amber-50 dark:from-red-950 dark:via-orange-950 dark:to-amber-950">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => navigate({ to: '/restaurants' })}
          className="mb-6 text-red-700 hover:text-red-900 dark:text-red-300 dark:hover:text-red-100"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Restaurants
        </Button>

        {/* Restaurant Header */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-8 mb-8 border-2 border-red-200 dark:border-red-800">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-48 h-48 rounded-xl overflow-hidden bg-gradient-to-br from-orange-100 to-red-100 dark:from-orange-900 dark:to-red-900 flex-shrink-0">
              <img
                src="/assets/generated/restaurant-placeholder.dim_400x300.png"
                alt={restaurant.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 space-y-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-red-900 dark:text-red-100 mb-2">
                  {restaurant.name}
                </h1>
                <p className="text-lg text-orange-600 dark:text-orange-400 font-semibold">
                  {restaurant.cuisineType}
                </p>
              </div>
              <p className="text-red-800 dark:text-red-200">
                {restaurant.description}
              </p>
              <div className="flex items-center gap-2 text-red-700 dark:text-red-300">
                <Clock className="w-5 h-5" />
                <span className="font-medium">
                  {restaurant.operatingHours.openingTime} - {restaurant.operatingHours.closingTime}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        {menuItems && menuItems.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-gray-900 rounded-2xl shadow-lg">
            <h3 className="text-xl font-semibold text-red-900 dark:text-red-100 mb-2">
              No Menu Items Yet
            </h3>
            <p className="text-red-700 dark:text-red-300">
              This restaurant hasn't added their menu yet.
            </p>
          </div>
        ) : (
          <div className="space-y-12">
            {Object.entries(categorizedItems).map(([category, items]) => {
              if (items.length === 0) return null;
              return (
                <div key={category}>
                  <h2 className="text-2xl md:text-3xl font-bold text-red-900 dark:text-red-100 mb-6">
                    {categoryLabels[category as keyof typeof categoryLabels]}
                  </h2>
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {items.map((item) => (
                      <MenuItemCard key={item.id.toString()} item={item} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
