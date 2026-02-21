import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";



actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type UserProfile = {
    name : Text;
  };

  module Restaurant {
    public type OperatingHours = {
      openingTime : Text;
      closingTime : Text;
    };

    public type Restaurant = {
      id : Nat;
      name : Text;
      description : Text;
      cuisineType : Text;
      operatingHours : OperatingHours;
      createdAt : Time.Time;
    };

    public func make(
      id : Nat,
      name : Text,
      description : Text,
      cuisineType : Text,
      operatingHours : OperatingHours,
      createdAt : Time.Time,
    ) : Restaurant {
      {
        id;
        name;
        description;
        cuisineType;
        operatingHours;
        createdAt;
      };
    };
  };

  module MenuItem {
    public type Category = {
      #appetizer;
      #main;
      #dessert;
      #beverage;
    };

    public type MenuItem = {
      id : Nat;
      restaurantId : Nat;
      name : Text;
      description : Text;
      price : Nat;
      category : Category;
      isAvailable : Bool;
      createdAt : Time.Time;
    };

    public func make(
      id : Nat,
      restaurantId : Nat,
      name : Text,
      description : Text,
      price : Nat,
      category : Category,
      isAvailable : Bool,
      createdAt : Time.Time,
    ) : MenuItem {
      {
        id;
        restaurantId;
        name;
        description;
        price;
        category;
        isAvailable;
        createdAt;
      };
    };
  };

  let userProfiles = Map.empty<Principal, UserProfile>();
  let restaurants = Map.empty<Nat, Restaurant.Restaurant>();
  let menuItems = Map.empty<Nat, MenuItem.MenuItem>();
  var nextRestaurantId = 1;
  var nextMenuItemId = 1;

  // User Profile Functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Restaurant Functions
  public shared ({ caller }) func addRestaurant(
    name : Text,
    description : Text,
    cuisineType : Text,
    operatingHours : Restaurant.OperatingHours,
  ) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add restaurants");
    };
    let id = nextRestaurantId;
    let restaurant = Restaurant.make(
      id,
      name,
      description,
      cuisineType,
      operatingHours,
      Time.now(),
    );
    restaurants.add(id, restaurant);
    nextRestaurantId += 1;
    id;
  };

  public shared ({ caller }) func updateRestaurant(
    id : Nat,
    name : Text,
    description : Text,
    cuisineType : Text,
    operatingHours : Restaurant.OperatingHours,
  ) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update restaurants");
    };
    switch (restaurants.get(id)) {
      case (null) { Runtime.trap("Restaurant not found") };
      case (?existing) {
        let updated = Restaurant.make(
          id,
          name,
          description,
          cuisineType,
          operatingHours,
          existing.createdAt,
        );
        restaurants.add(id, updated);
      };
    };
  };

  public query func getRestaurant(id : Nat) : async ?Restaurant.Restaurant {
    restaurants.get(id);
  };

  public query func listRestaurants() : async [Restaurant.Restaurant] {
    restaurants.values().toArray();
  };

  // Menu Item Functions
  public shared ({ caller }) func addMenuItem(
    restaurantId : Nat,
    name : Text,
    description : Text,
    price : Nat,
    category : MenuItem.Category,
    isAvailable : Bool,
  ) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add menu items");
    };
    switch (restaurants.get(restaurantId)) {
      case (null) { Runtime.trap("Restaurant not found") };
      case (?_) {
        let id = nextMenuItemId;
        let menuItem = MenuItem.make(
          id,
          restaurantId,
          name,
          description,
          price,
          category,
          isAvailable,
          Time.now(),
        );
        menuItems.add(id, menuItem);
        nextMenuItemId += 1;
        id;
      };
    };
  };

  public shared ({ caller }) func updateMenuItem(
    id : Nat,
    restaurantId : Nat,
    name : Text,
    description : Text,
    price : Nat,
    category : MenuItem.Category,
    isAvailable : Bool,
  ) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update menu items");
    };
    switch (menuItems.get(id)) {
      case (null) { Runtime.trap("Menu item not found") };
      case (?existing) {
        let updated = MenuItem.make(
          id,
          restaurantId,
          name,
          description,
          price,
          category,
          isAvailable,
          existing.createdAt,
        );
        menuItems.add(id, updated);
      };
    };
  };

  public query func getMenuItem(id : Nat) : async ?MenuItem.MenuItem {
    menuItems.get(id);
  };

  public query func getMenuByRestaurant(restaurantId : Nat) : async [MenuItem.MenuItem] {
    let filtered = menuItems.values().toArray().filter(
      func(item) { item.restaurantId == restaurantId }
    );
    filtered;
  };

  public query func getMenuByCategory(restaurantId : Nat, category : MenuItem.Category) : async [MenuItem.MenuItem] {
    let filtered = menuItems.values().toArray().filter(
      func(item) { item.restaurantId == restaurantId and item.category == category }
    );
    filtered;
  };
};

