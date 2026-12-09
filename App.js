import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './screens/HomeScreen';
import ExploreScreen from './screens/ExploreScreen';
import CollectionScreen from './screens/CollectionScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [collection, setCollection] = useState([]);

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#171717',
          },
          headerTintColor: '#ffffff',
          headerShadowVisible: false,
          contentStyle: {
            backgroundColor: '#171717',
          },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />

        <Stack.Screen name="Explore">
          {(props) => (
            <ExploreScreen
              {...props}
              collection={collection}
              setCollection={setCollection}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Collection">
          {(props) => (
            <CollectionScreen
              {...props}
              collection={collection}
              setCollection={setCollection}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}