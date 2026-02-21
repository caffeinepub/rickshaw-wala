import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface MenuItem {
    id: bigint;
    name: string;
    createdAt: Time;
    isAvailable: boolean;
    description: string;
    restaurantId: bigint;
    category: Category;
    price: bigint;
}
export type Time = bigint;
export interface Restaurant {
    id: bigint;
    name: string;
    createdAt: Time;
    cuisineType: string;
    description: string;
    operatingHours: OperatingHours;
}
export interface OperatingHours {
    openingTime: string;
    closingTime: string;
}
export interface UserProfile {
    name: string;
}
export enum Category {
    dessert = "dessert",
    main = "main",
    appetizer = "appetizer",
    beverage = "beverage"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addMenuItem(restaurantId: bigint, name: string, description: string, price: bigint, category: Category, isAvailable: boolean): Promise<bigint>;
    addRestaurant(name: string, description: string, cuisineType: string, operatingHours: OperatingHours): Promise<bigint>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getMenuByCategory(restaurantId: bigint, category: Category): Promise<Array<MenuItem>>;
    getMenuByRestaurant(restaurantId: bigint): Promise<Array<MenuItem>>;
    getMenuItem(id: bigint): Promise<MenuItem | null>;
    getRestaurant(id: bigint): Promise<Restaurant | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    listRestaurants(): Promise<Array<Restaurant>>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateMenuItem(id: bigint, restaurantId: bigint, name: string, description: string, price: bigint, category: Category, isAvailable: boolean): Promise<void>;
    updateRestaurant(id: bigint, name: string, description: string, cuisineType: string, operatingHours: OperatingHours): Promise<void>;
}
