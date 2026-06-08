import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function PantallaInicio({ navigation }) {
  return (
    <View style={estilos.contenedor}>

      <Text style={estilos.titulo}>
        Laboratorio Multimedia
      </Text>

      <TouchableOpacity
        style={estilos.boton}
        onPress={() => navigation.navigate('Audio')}
      >
        <Text style={estilos.textoBoton}>
          Reproductor de Audio
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={estilos.boton}
        onPress={() => navigation.navigate('Video')}
      >
        <Text style={estilos.textoBoton}>
          Reproductor de Video
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 40,
  },

  boton: {
    backgroundColor: '#2D2D2D',
    width: 250,
    padding: 15,
    borderRadius: 10,
    marginVertical: 10,
  },

  textoBoton: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});