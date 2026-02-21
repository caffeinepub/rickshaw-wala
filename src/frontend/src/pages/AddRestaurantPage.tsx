import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import AdminGuard from '../components/AdminGuard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAddRestaurant } from '../hooks/useQueries';
import { ArrowLeft, UtensilsCrossed } from 'lucide-react';

export default function AddRestaurantPage() {
  const navigate = useNavigate();
  const addRestaurant = useAddRestaurant();

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    cuisineType: '',
    openingTime: '',
    closingTime: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Restaurant name is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    if (!formData.cuisineType.trim()) {
      newErrors.cuisineType = 'Cuisine type is required';
    }

    if (!formData.openingTime) {
      newErrors.openingTime = 'Opening time is required';
    }

    if (!formData.closingTime) {
      newErrors.closingTime = 'Closing time is required';
    }

    // Validate time format (HH:MM)
    const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
    if (formData.openingTime && !timeRegex.test(formData.openingTime)) {
      newErrors.openingTime = 'Invalid time format (use HH:MM)';
    }

    if (formData.closingTime && !timeRegex.test(formData.closingTime)) {
      newErrors.closingTime = 'Invalid time format (use HH:MM)';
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
      await addRestaurant.mutateAsync({
        name: formData.name,
        description: formData.description,
        cuisineType: formData.cuisineType,
        operatingHours: {
          openingTime: formData.openingTime,
          closingTime: formData.closingTime,
        },
      });

      // Reset form
      setFormData({
        name: '',
        description: '',
        cuisineType: '',
        openingTime: '',
        closingTime: '',
      });

      // Navigate to restaurants list
      setTimeout(() => {
        navigate({ to: '/restaurants' });
      }, 1000);
    } catch (error) {
      console.error('Failed to add restaurant:', error);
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
                  <UtensilsCrossed className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-2xl">Add New Restaurant</CardTitle>
                  <CardDescription>Fill in the details to add a new restaurant to the platform</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Restaurant Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Spice Garden"
                    className={errors.name ? 'border-destructive' : ''}
                  />
                  {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cuisineType">Cuisine Type *</Label>
                  <Input
                    id="cuisineType"
                    value={formData.cuisineType}
                    onChange={(e) => setFormData({ ...formData, cuisineType: e.target.value })}
                    placeholder="e.g., Indian, Chinese, Italian"
                    className={errors.cuisineType ? 'border-destructive' : ''}
                  />
                  {errors.cuisineType && <p className="text-sm text-destructive">{errors.cuisineType}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe the restaurant, its specialties, and ambiance..."
                    rows={4}
                    className={errors.description ? 'border-destructive' : ''}
                  />
                  {errors.description && <p className="text-sm text-destructive">{errors.description}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="openingTime">Opening Time *</Label>
                    <Input
                      id="openingTime"
                      type="time"
                      value={formData.openingTime}
                      onChange={(e) => setFormData({ ...formData, openingTime: e.target.value })}
                      className={errors.openingTime ? 'border-destructive' : ''}
                    />
                    {errors.openingTime && <p className="text-sm text-destructive">{errors.openingTime}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="closingTime">Closing Time *</Label>
                    <Input
                      id="closingTime"
                      type="time"
                      value={formData.closingTime}
                      onChange={(e) => setFormData({ ...formData, closingTime: e.target.value })}
                      className={errors.closingTime ? 'border-destructive' : ''}
                    />
                    {errors.closingTime && <p className="text-sm text-destructive">{errors.closingTime}</p>}
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    type="submit"
                    disabled={addRestaurant.isPending}
                    className="flex-1"
                  >
                    {addRestaurant.isPending ? 'Adding Restaurant...' : 'Add Restaurant'}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate({ to: '/restaurants' })}
                    disabled={addRestaurant.isPending}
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
