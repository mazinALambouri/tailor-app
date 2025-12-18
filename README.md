# Tailor App - Expo React Native

A complete tailor services app for Oman that allows users to store body measurements and browse local tailors and fabrics.

## Features

### 1. User Measurement Profile System
- **Profile Creation**: Create profiles with name, gender, skin tone, and measurement units (CM/Inches)
- **Measurement Input**: Interactive body diagram with measurement fields for Head, Neck, Chest, Waist, Hip, Thigh, Knee, Ankle
- **Profile Management**: List, search, sort, edit, and delete profiles

### 2. Tailor Discovery & Browsing
- **Home Screen**: Browse fabrics with "For you" and "Sale" tabs
- **Tailor Listing**: Filter by Omani cities (Muscat, Salalah, Sohar, Nizwa, Sur, etc.)
- **Tailor Detail Page**: View tailor info, fabric catalog, and book appointments

### 3. Fabric Catalog
- **Fabric Cards**: High-quality images, prices in OMR, ratings, color options
- **Fabric Detail Screen**: Full descriptions, material composition, color selection, quantity picker
- **Add to Cart**: Shopping cart functionality with favorites

### 4. Additional Features
- **Booking System**: Book appointments with tailors
- **Favorites/Wishlist**: Save favorite fabrics
- **Shopping Bag**: Cart management with checkout
- **Dark Mode**: Beautiful dark theme with gold accents

## Tech Stack

- **Framework**: Expo React Native with TypeScript
- **Navigation**: React Navigation (Bottom Tabs + Stack Navigator)
- **Storage**: AsyncStorage for data persistence
- **UI**: Custom components with SVG support
- **Theme**: Dark mode (#1A1A1A) with primary gold color (#F5A623)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on your device:
- **iOS**: Press `i` or scan QR code with Camera app
- **Android**: Press `a` or scan QR code with Expo Go app
- **Web**: Press `w` to open in browser

## Project Structure

```
tailor-app/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── BodyDiagram.tsx
│   │   ├── FabricCard.tsx
│   │   └── TailorCard.tsx
│   ├── data/                # Sample data
│   │   └── sampleData.ts
│   ├── navigation/          # Navigation setup
│   │   └── AppNavigator.tsx
│   ├── screens/             # App screens
│   │   ├── HomeScreen.tsx
│   │   ├── TailorListScreen.tsx
│   │   ├── TailorDetailScreen.tsx
│   │   ├── FabricDetailScreen.tsx
│   │   ├── ProfileListScreen.tsx
│   │   ├── ProfileCreationScreen.tsx
│   │   ├── MeasurementInputScreen.tsx
│   │   ├── BookingScreen.tsx
│   │   ├── FavoritesScreen.tsx
│   │   └── BagScreen.tsx
│   ├── theme/               # Theme configuration
│   │   ├── colors.ts
│   │   └── typography.ts
│   ├── types/               # TypeScript types
│   │   └── index.ts
│   └── utils/               # Utility functions
│       ├── helpers.ts
│       └── storage.ts
├── App.tsx                  # Main app entry
└── package.json
```

## Key Features Implementation

### Measurement Profile System
- Create and manage multiple measurement profiles
- Interactive body diagram with visual measurement indicators
- Unit conversion between CM and Inches
- Search and sort profiles by name or date

### Tailor & Fabric Discovery
- Browse 16+ sample fabrics across 4 tailors
- Filter tailors by Omani cities
- View detailed fabric information with color selection
- Rate and review system (0.0 - 5.0 stars)

### Shopping Experience
- Add fabrics to favorites with heart icon
- Shopping cart with quantity management
- Color selection for each fabric
- Checkout functionality

### Booking System
- Book appointments with tailors
- Select measurement profile for booking
- Choose time slots
- Add special notes/requests

## Data Persistence

All data is stored locally using AsyncStorage:
- Measurement profiles
- Favorites
- Shopping cart items
- Bookings

## Customization

### Theme Colors
Edit `src/theme/colors.ts` to customize colors:
- Primary: #F5A623 (Gold)
- Background: #1A1A1A (Dark)
- Card Background: #2A2A2A

### Sample Data
Edit `src/data/sampleData.ts` to add more:
- Tailors
- Fabrics
- Cities

## Screenshots Features

- Dark mode with gold accents
- Bottom tab navigation (Home, Service, Booking, Like, Bag)
- Interactive body measurement diagram
- Fabric cards with images, prices, and ratings
- Tailor cards with location and distance
- Color swatches for fabric selection

## License

MIT License
