import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import home from './src/screens/home/HomeScreen';
import Produtos from './src/screens/Produtos/ProdutosScreen';
import Contato from './src/screens/Contato/ContatoScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>

        <Stack.Screen
          name="home"
          component={home}
        />

        <Stack.Screen
          name="Produtos"
          component={Produtos}
        />

        <Stack.Screen
          name="Contato"
          component={Contato}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}