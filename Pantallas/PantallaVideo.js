import React, { useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Video } from 'expo-av';

export default function PantallaVideo() {

  const referenciaVideo = useRef(null);

  const reproducirVideo = async () => {
    await referenciaVideo.current.playAsync();
  };

  const pausarVideo = async () => {
    await referenciaVideo.current.pauseAsync();
  };

  const detenerVideo = async () => {
    await referenciaVideo.current.stopAsync();
  };

  return (
    <View style={estilos.contenedor}>

      <Text style={estilos.titulo}>
        Reproductor de Video
      </Text>

      <Video
        ref={referenciaVideo}
        source={require('../assets/video/video.mp4')}
        style={estilos.video}
        resizeMode="contain"
        useNativeControls={false}
      />

      <View style={estilos.fila}>

        <TouchableOpacity
          style={[estilos.boton, estilos.play]}
          onPress={reproducirVideo}
        >
          <Text style={estilos.texto}>
            Play
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[estilos.boton, estilos.pause]}
          onPress={pausarVideo}
        >
          <Text style={estilos.texto}>
            Pause
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[estilos.boton, estilos.stop]}
          onPress={detenerVideo}
        >
          <Text style={estilos.texto}>
            Stop
          </Text>
        </TouchableOpacity>

      </View>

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
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  video: {
    width: 350,
    height: 220,
    backgroundColor: '#000',
  },

  fila: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 15,
  },

  boton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },

  play: {
    backgroundColor: '#2D2D2D',
  },

  pause: {
    backgroundColor: '#888888',
  },

  stop: {
    backgroundColor: '#555555',
  },

  texto: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});