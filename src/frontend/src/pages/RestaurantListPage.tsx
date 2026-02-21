import { useNavigate } from '@tanstack/react-router';
import { useListRestaurants } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, ChefHat, Loader2 } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function RestaurantListPage() {
  const navigate = useNavigate();
  const { data: restaurants, isLoading, error } = useListRestaurants();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 animate-spin text-orange-600 mx-auto" />
          <p className="text-lg text-muted-foreground">Loading restaurants...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Alert variant="destructive" className="max-w-md">
          <AlertDescription>
            Failed to load restaurants. Please try again later.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-amber-50 dark:from-red-950 dark:via-orange-950 dark:to-amber-950">
      <div className="container mx-auto px-4 py-12">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-red-900 dark:text-red-100 mb-4">
            Our Restaurants
          </h1>
          <p className="text-lg text-red-700 dark:text-red-300 max-w-2xl mx-auto">
            Discover delicious cuisines from our curated selection of restaurants
          </p>
        </div>

        {restaurants && restaurants.length === 0 ? (
          <div className="text-center py-16">
            <ChefHat className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-red-900 dark:text-red-100 mb-2">
              No Restaurants Yet
            </h3>
            <p className="text-red-700 dark:text-red-300">
              Check back soon for new restaurants!
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {restaurants?.map((restaurant) => (
              <Card
                key={restaurant.id.toString()}
                className="border-2 border-red-200 dark:border-red-800 hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer overflow-hidden"
                onClick={() => navigate({ to: `/restaurants/${restaurant.id}` })}
              >
                <div className="aspect-video w-full overflow-hidden bg-gradient-to-br from-orange-100 to-red-100 dark:from-orange-900 dark:to-red-900">
                  <img
                    src="/assets/generated/restaurant-placeholder.dim_400x300.png"
                    alt={restaurant.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-red-900 dark:text-red-100 text-xl">
                    {restaurant.name}
                  </CardTitle>
                  <CardDescription className="text-red-700 dark:text-red-300">
                    {restaurant.cuisineType}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-red-800 dark:text-red-200 line-clamp-2">
                    {restaurant.description}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-red-700 dark:text-red-300">
                    <Clock className="w-4 h-4" />
                    <span>
                      {restaurant.operatingHours.openingTime} - {restaurant.operatingHours.closingTime}
                    </span>
                  </div>
                  <Button
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate({ to: `/restaurants/${restaurant.id}` });
                    }}
                  >
                    View Menu
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
