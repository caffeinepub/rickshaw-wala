# Specification

## Summary
**Goal:** Add admin interface for managing restaurants and menu items with role-based access control.

**Planned changes:**
- Create admin page for adding new restaurants with name, cuisine type, description, image URL, and operating hours
- Create admin page for adding menu items to restaurants with name, description, price (₹), category, and availability status
- Implement role-based access control to restrict admin pages to authenticated admin users only
- Add navigation links in header for admin users to access restaurant and menu management pages

**User-visible outcome:** Admin users can add new restaurants and menu items through dedicated management interfaces accessible from the header navigation. Non-admin users cannot access these admin features.
