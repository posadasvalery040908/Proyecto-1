import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MainMenuScreen } from '../screens/MainMenuScreen';
import { PlantsScreen } from '../screens/PlantsScreen';
import { ChemicalTestsScreen } from '../screens/ChemicalTestsScreen';
import { ReflectionLetterScreen } from '../screens/ReflectionLetterScreen';
import { VideosScreen } from '../screens/VideosScreen';
import { GrandpatherAdviceScreen } from '../screens/GrandpatherAdviceScreen';
import { GlossaryScreen } from '../screens/GlossaryScreen';
import { SynthesisScreen } from '../screens/SynthesisScreen';
import { InfographyScreen } from '../screens/InfographyScreen';
import { LegalScreen } from '../screens/LegalScreen';
import { BottomTabBar } from '../components/BottomTabBar';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Stacks para cada tab
const MainMenuStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
      animationEnabled: false,
    }}
  >
    <Stack.Screen name="MainMenu" component={MainMenuScreen} />
  </Stack.Navigator>
);

const PlantsStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
      animationEnabled: false,
    }}
  >
    <Stack.Screen name="Plants" component={PlantsScreen} />
  </Stack.Navigator>
);

const LegalStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
      animationEnabled: false,
    }}
  >
    <Stack.Screen name="Legal" component={LegalScreen} />
  </Stack.Navigator>
);

// Bottom Tab Navigator
const BottomTabNavigator = () => (
  <Tab.Navigator
    tabBar={(props) => <BottomTabBar {...props} />}
    screenOptions={{
      headerShown: false,
      animationEnabled: false,
    }}
  >
    <Tab.Screen name="Plants" component={PlantsStack} />
    <Tab.Screen name="MainMenu" component={MainMenuStack} />
    <Tab.Screen name="Legal" component={LegalStack} />
  </Tab.Navigator>
);

// Main Stack Navigator con Drawer + Tab
export const MainStackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animationEnabled: true,
      }}
    >
      <Stack.Screen name="BottomTabs" component={BottomTabNavigator} />
      
      {/* Drawer Screens */}
      <Stack.Group screenOptions={{ presentation: 'modal' }}>
        <Stack.Screen name="chemical" component={ChemicalTestsScreen} />
        <Stack.Screen name="videos" component={VideosScreen} />
        <Stack.Screen name="advice" component={GrandpatherAdviceScreen} />
        <Stack.Screen name="glossary" component={GlossaryScreen} />
        <Stack.Screen name="reflections" component={ReflectionLetterScreen} />
        <Stack.Screen name="infography" component={InfographyScreen} />
      </Stack.Group>
    </Stack.Navigator>
  );
};
