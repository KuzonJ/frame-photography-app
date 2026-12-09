import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Animated,
  StyleSheet,
} from 'react-native';

export default function HomeScreen({ navigation }) {
  const fade = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.7)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 5,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: 'https://picsum.photos/id/1018/800/600',
        }}
        style={styles.image}
      />

      <Animated.View
        style={{
          opacity: fade,
          transform: [{ scale: scale }],
        }}
      >
        <Text style={styles.title}>Frame.</Text>

        <Text style={styles.subtitle}>
          Discover photography.
          Find inspiration.
        </Text>
      </Animated.View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Explore')}
      >
        <Text style={styles.buttonText}>Explore Photos</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => navigation.navigate('Collection')}
      >
        <Text style={styles.secondaryText}>My Collection</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        See the world differently.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#171717',
    padding: 20,
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: 240,
    borderRadius: 6,
    marginBottom: 25,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#f5f5f5',
  },
  subtitle: {
    fontSize: 17,
    color: '#bbbbbb',
    marginBottom: 30,
    marginTop: 10,
  },
  button: {
    backgroundColor: '#f5f5f5',
    padding: 16,
    borderRadius: 6,
    marginBottom: 12,
  },
  buttonText: {
    color: '#171717',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: '#777777',
    padding: 16,
    borderRadius: 6,
  },
  secondaryText: {
    color: '#f5f5f5',
    textAlign: 'center',
  },
  footer: {
    color: '#888888',
    textAlign: 'center',
    marginTop: 30,
    fontSize: 12,
  },
});