import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import PantallaInicio from './Pantallas/PantallaInicio';
import PantallaReproductor from './Pantallas/PantallaReproductor';
import PantallaVideo from './Pantallas/PantallaVideo';

const Pila = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Pila.Navigator>

        <Pila.Screen
          name="Inicio"
          component={PantallaInicio}
          options={{
            title: 'Menú Principal',
          }}
        />

        <Pila.Screen
          name="Audio"
          component={PantallaReproductor}
          options={{
            title: 'Reproductor de Audio',
          }}
        />

        <Pila.Screen
          name="Video"
          component={PantallaVideo}
          options={{
            title: 'Reproductor de Video',
          }}
        />

      </Pila.Navigator>
    </NavigationContainer>
  );
}