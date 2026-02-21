import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { UtensilsCrossed, Clock, Search, Star } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-red-50 via-orange-50 to-amber-50 dark:from-red-950 dark:via-orange-950 dark:to-amber-950">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="grid gap-8 md:grid-cols-2 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold text-red-900 dark:text-red-100 leading-tight">
                Delicious Food, <span className="text-orange-600 dark:text-orange-400">Delivered Fresh</span>
              </h1>
              <p className="text-lg md:text-xl text-red-800 dark:text-red-200">
                Explore menus from your favorite restaurants. Browse cuisines, discover dishes, and find your next meal.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  onClick={() => navigate({ to: '/restaurants' })}
                  className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-8 py-6 text-lg rounded-full shadow-lg"
                >
                  Browse Restaurants
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="/assets/generated/food-hero.dim_1200x400.png"
                alt="Delicious Food"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-red-900 dark:text-red-100 mb-4">
              Why Choose Our Platform?
            </h2>
            <p className="text-lg text-red-700 dark:text-red-300">
              Discover the best dining experience at your fingertips
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <Card className="border-2 border-red-200 dark:border-red-800 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center mb-4">
                  <UtensilsCrossed className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                </div>
                <CardTitle className="text-red-900 dark:text-red-100">Wide Selection</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-red-700 dark:text-red-300">
                  Browse menus from diverse restaurants and cuisines all in one place
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-2 border-red-200 dark:border-red-800 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mb-4">
                  <Search className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <CardTitle className="text-red-900 dark:text-red-100">Easy Discovery</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-red-700 dark:text-red-300">
                  Find exactly what you're craving with organized menu categories
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-2 border-red-200 dark:border-red-800 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle className="text-red-900 dark:text-red-100">Operating Hours</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-red-700 dark:text-red-300">
                  Check restaurant availability and plan your meals ahead of time
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-2 border-red-200 dark:border-red-800 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center mb-4">
                  <Star className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
                </div>
                <CardTitle className="text-red-900 dark:text-red-100">Quality Choices</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-red-700 dark:text-red-300">
                  Explore detailed descriptions and prices for every dish
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-orange-600 to-red-600 dark:from-orange-800 dark:to-red-800">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Explore?
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Join thousands discovering their favorite meals through our restaurant catalog
          </p>
          <Button
            size="lg"
            onClick={() => navigate({ to: '/restaurants' })}
            className="bg-white text-orange-600 hover:bg-orange-50 font-semibold px-8 py-6 text-lg rounded-full shadow-lg"
          >
            View All Restaurants
          </Button>
        </div>
      </section>
    </div>
  );
}
