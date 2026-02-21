import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { useInternetIdentity } from './useInternetIdentity';
import type { UserProfile, Restaurant, MenuItem, OperatingHours, Category } from '../backend';
import { toast } from 'sonner';

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      await actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
      toast.success('Profile saved successfully!');
    },
    onError: (error: any) => {
      toast.error('Failed to save profile', {
        description: error.message || 'Please try again',
      });
    },
  });
}

export function useListRestaurants() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Restaurant[]>({
    queryKey: ['restaurants'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listRestaurants();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetRestaurant(id: bigint) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Restaurant | null>({
    queryKey: ['restaurant', id.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getRestaurant(id);
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetRestaurantMenu(restaurantId: bigint) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<MenuItem[]>({
    queryKey: ['menu', restaurantId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMenuByRestaurant(restaurantId);
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useIsCallerAdmin() {
  const { actor, isFetching: actorFetching } = useActor();
  const { identity } = useInternetIdentity();

  return useQuery<boolean>({
    queryKey: ['isAdmin'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !actorFetching && !!identity,
  });
}

export function useAddRestaurant() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      name: string;
      description: string;
      cuisineType: string;
      operatingHours: OperatingHours;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addRestaurant(
        data.name,
        data.description,
        data.cuisineType,
        data.operatingHours
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['restaurants'] });
      toast.success('Restaurant added successfully!');
    },
    onError: (error: any) => {
      toast.error('Failed to add restaurant', {
        description: error.message || 'Please try again',
      });
    },
  });
}

export function useAddMenuItem() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      restaurantId: bigint;
      name: string;
      description: string;
      price: bigint;
      category: Category;
      isAvailable: boolean;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addMenuItem(
        data.restaurantId,
        data.name,
        data.description,
        data.price,
        data.category,
        data.isAvailable
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menu'] });
      toast.success('Menu item added successfully!');
    },
    onError: (error: any) => {
      toast.error('Failed to add menu item', {
        description: error.message || 'Please try again',
      });
    },
  });
}
