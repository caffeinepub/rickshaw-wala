import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import AdminGuard from '../components/AdminGuard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAddMenuItem, useListRestaurants } from '../hooks/useQueries';
import { Category } from '../backend';
import { ArrowLeft, ChefHat } from 'lucide-react';

export default function AddMenuItemPage() {
  const navigate = useNavigate();
  const addMenuItem = useAddMenuItem();
  const { data: restaurants, isLoading: restaurantsLoading } = useListRestaurants();

  const [formData, setFormData] = useState({
    restaurantId: '',
    name: '',
    description: '',
    price: '',
    category: '' as Category | '',
    isAvailable: true,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.restaurantId) {
      newErrors.restaurantId = 'Please select a restaurant';
    }

    if (!formData.name.trim()) {
      newErrors.name = 'Item name is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    if (!formData.price) {
      newErrors.price = 'Price is required';
    } else {
      const priceNum = parseFloat(formData.price);
      if (isNaN(priceNum) || priceNum <= 0) {
        newErrors.price = 'Price must be a positive number';
      }
    }

    if (!formData.category) {
      newErrors.category = 'Please select a category';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      // Convert rupees to paise (multiply by 100)
      const priceInPaise = BigInt(Math.round(parseFloat(formData.price) * 100));

      await addMenuItem.mutateAsync({
        restaurantId: BigInt(formData.restaurantId),
        name: formData.name,
        description: formData.description,
        price: priceInPaise,
        category: formData.category as Category,
        isAvailable: formData.isAvailable,
      });

      // Reset form
      setFormData({
        restaurantId: '',
        name: '',
        description: '',
        price: '',
        category: '',
        isAvailable: true,
      });

      // Navigate to restaurant menu if restaurant was selected
      if (formData.restaurantId) {
        setTimeout(() => {
          navigate({ to: `/restaurants/${formData.restaurantId}` });
        }, 1000);
      }
    } catch (error) {
      console.error('Failed to add menu item:', error);
    }
  };

  return (
    <AdminGuard>
      <div className="min-h-[80vh] bg-gradient-to-b from-orange-50 to-white dark:from-gray-900 dark:to-gray-800 py-12">
        <div className="container mx-auto px-4 max-w-2xl">
          <Button
            variant="ghost"
            onClick={() => navigate({ to: '/restaurants' })}
            className="mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Restaurants
          </Button>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                  <ChefHat className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-2xl">Add Menu Item</CardTitle>
                  <CardDescription>Add a new dish to a restaurant's menu</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="restaurant">Restaurant *</Label>
                  <Select
                    value={formData.restaurantId}
                    onValueChange={(value) => setFormData({ ...formData, restaurantId: value })}
                  >
                    <SelectTrigger className={errors.restaurantId ? 'border-destructive' : ''}>
                      <SelectValue placeholder="Select a restaurant" />
                    </SelectTrigger>
                    <SelectContent>
                      {restaurantsLoading ? (
                        <SelectItem value="loading" disabled>
                          Loading restaurants...
                        </SelectItem>
                      ) : restaurants && restaurants.length > 0 ? (
                        restaurants.map((restaurant) => (
                          <SelectItem key={restaurant.id.toString()} value={restaurant.id.toString()}>
                            {restaurant.name}
                          </SelectItem>
                        ))
                      ) : (
                        <SelectItem value="none" disabled>
                          No restaurants available
                        </SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                  {errors.restaurantId && <p className="text-sm text-destructive">{errors.restaurantId}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="name">Item Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Butter Chicken"
                    className={errors.name ? 'border-destructive' : ''}
                  />
                  {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe the dish, ingredients, and preparation..."
                    rows={3}
                    className={errors.description ? 'border-destructive' : ''}
                  />
                  {errors.description && <p className="text-sm text-destructive">{errors.description}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="price">Price (₹) *</Label>
                    <Input
                      id="price"
                      type="number"
                      step="0.01"
                      min="0"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      placeholder="e.g., 299.00"
                      className={errors.price ? 'border-destructive' : ''}
                    />
                    {errors.price && <p className="text-sm text-destructive">{errors.price}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category">Category *</Label>
                    <Select
                      value={formData.category}
                      onValueChange={(value) => setFormData({ ...formData, category: value as Category })}
                    >
                      <SelectTrigger className={errors.category ? 'border-destructive' : ''}>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={Category.appetizer}>Appetizer</SelectItem>
                        <SelectItem value={Category.main}>Main Course</SelectItem>
                        <SelectItem value={Category.dessert}>Dessert</SelectItem>
                        <SelectItem value={Category.beverage}>Beverage</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.category && <p className="text-sm text-destructive">{errors.category}</p>}
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="isAvailable"
                    checked={formData.isAvailable}
                    onCheckedChange={(checked) =>
                      setFormData({ ...formData, isAvailable: checked as boolean })
                    }
                  />
                  <Label htmlFor="isAvailable" className="cursor-pointer">
                    Item is available for ordering
                  </Label>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    type="submit"
                    disabled={addMenuItem.isPending}
                    className="flex-1"
                  >
                    {addMenuItem.isPending ? 'Adding Item...' : 'Add Menu Item'}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate({ to: '/restaurants' })}
                    disabled={addMenuItem.isPending}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminGuard>
  );
}
