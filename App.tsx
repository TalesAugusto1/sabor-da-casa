import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { NavigationContainer, useNavigationState, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { HomeScreen } from './src/screens/HomeScreen';
import { DishDetailScreen } from './src/screens/DishDetailScreen';
import { CartScreen } from './src/screens/CartScreen';
import { CheckoutScreen } from './src/screens/CheckoutScreen';
import { OrderTrackingScreen } from './src/screens/OrderTrackingScreen';
import { OrderHistoryScreen } from './src/screens/OrderHistoryScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { CustomTabBar } from './src/components/CustomTabBar';
import { Colors } from './src/utils/theme';

const Stack = createNativeStackNavigator();

// Create wrapper components for tab screens that include the tab bar
function withTabBar(Component: React.ComponentType<any>, screenName: string) {
  return function WrappedScreen(props: any) {
    const navigation = useNavigation<any>();
    const currentRoute = useNavigationState(state => {
      if (!state) return screenName;
      const route = state.routes[state.index];
      return route.name;
    });

    const handleNavigate = (route: string) => {
      if (currentRoute !== route) {
        navigation.navigate(route);
      }
    };

    return (
      <View style={{ flex: 1 }}>
        <Component {...props} />
        <CustomTabBar
          currentRoute={currentRoute || screenName}
          onNavigate={handleNavigate}
        />
      </View>
    );
  };
}

const HomeWithTabs = withTabBar(HomeScreen, 'Home');
const CartWithTabs = withTabBar(CartScreen, 'Cart');
const OrderHistoryWithTabs = withTabBar(OrderHistoryScreen, 'OrderHistory');
const ProfileWithTabs = withTabBar(ProfileScreen, 'Profile');

export default function App() {
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? Colors.dark : Colors.light;

  return (
    <SafeAreaProvider>
      <NavigationContainer
        theme={{
          dark: colorScheme === 'dark',
          colors: {
            primary: colors.primary,
            background: colors.background,
            card: colors.card,
            text: colors.text,
            border: colors.border,
            notification: colors.primary,
          },
        }}
      >
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="Home" component={HomeWithTabs} />
          <Stack.Screen name="Cart" component={CartWithTabs} />
          <Stack.Screen name="OrderHistory" component={OrderHistoryWithTabs} />
          <Stack.Screen name="Profile" component={ProfileWithTabs} />
          <Stack.Screen name="DishDetail" component={DishDetailScreen} />
          <Stack.Screen name="Checkout" component={CheckoutScreen} />
          <Stack.Screen name="OrderTracking" component={OrderTrackingScreen} />
        </Stack.Navigator>
      </NavigationContainer>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
    </SafeAreaProvider>
  );
}
