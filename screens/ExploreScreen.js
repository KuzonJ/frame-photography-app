import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Modal,
} from 'react-native';

export default function ExploreScreen({ collection, setCollection }) {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (loading) {
      progress.setValue(0);

      const animation = Animated.loop(
        Animated.timing(progress, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: false,
        })
      );

      animation.start();

      return () => animation.stop();
    }
  }, [loading]);

  const savePhoto = () => {
    const exists = collection.some(
      (photo) => photo.id === selectedPhoto.id
    );

    if (!exists) {
      setCollection([...collection, selectedPhoto]);
    }

    setSelectedPhoto(null);
  };

  const loadPhotos = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        'https://picsum.photos/v2/list?page=3&limit=30'
      );

      if (!response.ok) {
        throw new Error('Request failed');
      }

      const data = await response.json();
      setPhotos(data);
    } catch (error) {
      setError('Unable to load photos.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.button}
        onPress={loadPhotos}
        disabled={loading}
      >
        <Text style={styles.buttonText}>Load Photos</Text>
      </TouchableOpacity>

      {loading && (
        <View style={styles.progressBar}>
          <Animated.View
            style={[
              styles.progressFill,
              {
                width: progress.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['0%', '100%'],
                }),
              },
            ]}
          />
        </View>
      )}

      {error !== '' && (
        <Text style={styles.author}>{error}</Text>
      )}

      <FlatList
        data={photos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => setSelectedPhoto(item)}
            activeOpacity={0.8}
          >
            <Image
              source={{
                uri: `https://picsum.photos/id/${item.id}/600/400`,
              }}
              style={styles.image}
            />
            <Text style={styles.author}>{item.author}</Text>
          </TouchableOpacity>
        )}
      />

      <Modal
        visible={selectedPhoto !== null}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setSelectedPhoto(null)}
      >
        <View style={styles.modalBackground}>
          {selectedPhoto && (
            <View style={styles.modalContent}>
              <Image
                source={{
                  uri: `https://picsum.photos/id/${selectedPhoto.id}/800/600`,
                }}
                style={styles.modalImage}
                resizeMode="contain"
              />

              <Text style={styles.author}>
                Photographer: {selectedPhoto.author}
              </Text>

              <Text style={styles.author}>
                Original size: {selectedPhoto.width} x {selectedPhoto.height}
              </Text>

              <TouchableOpacity
                style={styles.button}
                onPress={savePhoto}
              >
                <Text style={styles.buttonText}>
                  Save to Collection
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.button}
                onPress={() => setSelectedPhoto(null)}
              >
                <Text style={styles.buttonText}>Close</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#171717',
  },
  button: {
    backgroundColor: '#333333',
    padding: 15,
    borderRadius: 6,
    marginBottom: 15,
    marginTop: 10,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
  },
  card: {
    marginBottom: 20,
  },
  image: {
    width: '100%',
    height: 220,
    borderRadius: 6,
  },
  author: {
    color: 'white',
    marginTop: 8,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#444444',
    borderRadius: 3,
    marginBottom: 15,
    overflow: 'hidden',
  },
  progressFill: {
    height: 6,
    backgroundColor: '#ffffff',
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#222222',
    padding: 15,
    borderRadius: 8,
  },
  modalImage: {
    width: '100%',
    height: 280,
  },
});