import 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, getFocusedRouteNameFromRoute } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Provider } from 'react-redux';
import { initDB } from './store/database';
import { Ionicons } from '@expo/vector-icons';
import { store } from './store/redux/store';
import FavoritesContextProvider from './store/context/favorites-context';

// Initialize SQLite database (creates tables if they don't exist)
initDB();

import HomeScreen from './screens/HomeScreen';
import BrowseScreen from './screens/BrowseScreen';
import MyListScreen from './screens/MyListScreen';
import ProfileScreen from './screens/ProfileScreen';
import GameDetailsScreen from './screens/GameDetailsScreen';
import FavoritesScreen from './screens/FavoritesScreen';

const Drawer = createDrawerNavigator();
const BottomTabs = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function HomeTabs() {
  return (
    <BottomTabs.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: '#b30000' },
        tabBarActiveTintColor: '#ffffff',
        tabBarInactiveTintColor: '#cccccc',
        sceneContainerStyle: { backgroundColor: '#121212' }
      }}
    >
      <BottomTabs.Screen
        name="Dashboard"
        component={HomeScreen}
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      <BottomTabs.Screen
        name="Browse"
        component={BrowseScreen}
        options={{
          title: 'Browse Games',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="search" size={size} color={color} />
          ),
        }}
      />
      <BottomTabs.Screen
        name="MyList"
        component={MyListScreen}
        options={{
          title: 'My Game List',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="list" size={size} color={color} />
          ),
        }}
      />
    </BottomTabs.Navigator>
  );
}

function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#b30000' },
        headerTintColor: 'white',
        contentStyle: { backgroundColor: '#121212' }
      }}
    >
      <Stack.Screen
        name="HomeTabs"
        component={HomeTabs}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="GameDetails"
        component={GameDetailsScreen}
        options={{
          title: 'Game Details'
        }}
      />
    </Stack.Navigator>
  );
}

function ProfileStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#b30000' },
        headerTintColor: 'white',
        contentStyle: { backgroundColor: '#121212' }
      }}
    >
      <Stack.Screen
        name="ProfileMain"
        component={ProfileScreen}
        options={{
          title: 'Profile',
          headerShown: false
        }}
      />
      <Stack.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{ title: 'My Favorites' }}
      />
      <Stack.Screen
        name="GameDetails"
        component={GameDetailsScreen}
        options={{
          title: 'Game Details'
        }}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <FavoritesContextProvider>
        <StatusBar style="light" />
        <NavigationContainer>
          <Drawer.Navigator
            screenOptions={{
              headerStyle: { backgroundColor: '#b30000' },
              headerTintColor: 'white',
              drawerStyle: {
                backgroundColor: '#b30000',
              },
              drawerActiveTintColor: '#ffffff',
              drawerInactiveTintColor: '#cccccc',
              sceneContainerStyle: { backgroundColor: '#121212' }
            }}
          >
            <Drawer.Screen
              name="Home"
              component={HomeStack}
              options={({ route }) => {
                const routeName = getFocusedRouteNameFromRoute(route);
                return {
                  title: 'Home',
                  headerShown: routeName !== 'GameDetails'
                };
              }}
            />
            <Drawer.Screen
              name="Profile"
              component={ProfileStack}
              options={({ route }) => {
                const routeName = getFocusedRouteNameFromRoute(route);
                return {
                  title: 'Profile',
                  headerShown: routeName !== 'Favorites' && routeName !== 'GameDetails'
                };
              }}
            />
          </Drawer.Navigator>
        </NavigationContainer>
      </FavoritesContextProvider>
    </Provider>
  );
}
