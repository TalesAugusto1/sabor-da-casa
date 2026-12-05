# Sabor da Casa

<div align="center">
  <img src="./docs/screenshots/cover.png" alt="Sabor da Casa" width="800" />
  <p><strong>Mobile food ordering application for restaurants</strong></p>
  <p>React Native · TypeScript · Expo</p>
</div>

---

## About

**Sabor da Casa** is a complete mobile food delivery application built with React Native. The app provides a full ordering experience from browsing dishes to order tracking, with a modern interface and smooth animations optimized for iOS and Android.

### Features

- **Menu Browser**: Browse dishes by category with search functionality
- **Dish Details**: Customizable options (cooking preference, add-ons) with live price calculation
- **Shopping Cart**: Smart cart management with quantity updates
- **Checkout**: Choose delivery or pickup, enter address, and select payment method (Pix, card, cash)
- **Order Tracking**: Animated timeline showing order status and estimated delivery time
- **Order History**: View past orders
- **Dark Mode**: Native dark theme support
- **Smooth Animations**: Fluid transitions using React Native Reanimated
- **Haptic Feedback**: Touch feedback on important interactions

---

## Screenshots

<div align="center">
  <img src="./docs/screenshots/home.png" width="250" alt="Home Screen" />
  <img src="./docs/screenshots/dish-detail.png" width="250" alt="Dish Detail" />
  <img src="./docs/screenshots/cart.png" width="250" alt="Cart" />
</div>

<div align="center">
  <img src="./docs/screenshots/checkout.png" width="250" alt="Checkout" />
  <img src="./docs/screenshots/tracking.png" width="250" alt="Order Tracking" />
  <img src="./docs/screenshots/history.png" width="250" alt="Order History" />
</div>

<div align="center">
  <img src="./docs/screenshots/profile.png" width="250" alt="Profile" />
  <img src="./docs/screenshots/dark-mode.png" width="250" alt="Dark Mode" />
</div>

---

## Tech Stack

### Mobile App
- **React Native** (Expo SDK 58)
- **TypeScript**
- **React Navigation** (Stack + Bottom Tabs)
- **React Native Reanimated** (Animations)
- **Expo Haptics** (Tactile feedback)
- **AsyncStorage** (Local persistence)

### Kitchen Panel (Web)
- **React**
- **TypeScript**
- **Vite**

### Architecture
- Component-based architecture with separation of concerns (screens, components, services, data)
- Context-free state management with AsyncStorage
- Full TypeScript typing
- Theme system (light/dark mode)

---

## Running Locally

### Prerequisites

- Node.js 18+ and npm
- Expo CLI (`npm install -g expo-cli`)
- For Android: Android Studio or Expo Go app
- For iOS: Xcode (macOS only) or Expo Go app

### Installation

```bash
# Install dependencies
npm install

# Start Expo development server
npm start
```

### Running on Device/Emulator

```bash
# Android
npm run android

# iOS (macOS only)
npm run ios

# Web (for preview)
npm run web
```

### Kitchen Panel

The kitchen panel is a web interface for managing incoming orders.

```bash
cd kitchen-panel
npm install
npm run dev
```

Access at: `http://localhost:3001`

---

## Project Structure

```
├── App.tsx                  # Main navigation
├── src/
│   ├── components/          # Reusable components
│   ├── screens/             # App screens
│   │   ├── HomeScreen.tsx
│   │   ├── DishDetailScreen.tsx
│   │   ├── CartScreen.tsx
│   │   ├── CheckoutScreen.tsx
│   │   ├── OrderTrackingScreen.tsx
│   │   ├── OrderHistoryScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── services/            # Business logic
│   ├── data/                # Mock data
│   ├── types/               # TypeScript definitions
│   └── utils/               # Utilities and theme
├── assets/images/           # Dish images
├── kitchen-panel/           # Web kitchen dashboard
└── docs/                    # Screenshots and assets
```

---

## License

This project is open source and available under the MIT License.

---

## Português

**Sabor da Casa** é um aplicativo mobile completo de delivery de comida construído com React Native. O app oferece uma experiência completa de pedidos, desde a navegação pelo menu até o rastreamento do pedido, com interface moderna e animações suaves otimizadas para iOS e Android.

**Funcionalidades principais**: Catálogo de produtos, detalhes do prato com opções customizáveis, carrinho inteligente, checkout completo, rastreamento de pedido com timeline animada, histórico de pedidos, modo escuro nativo.

**Tecnologias**: React Native (Expo SDK 58), TypeScript, React Navigation, Reanimated, AsyncStorage, Expo Haptics. Painel web da cozinha com React + Vite.

Para executar localmente, instale as dependências com `npm install` e inicie o servidor Expo com `npm start`.
