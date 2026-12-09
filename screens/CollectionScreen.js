import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Modal,
} from 'react-native';

export default function CollectionScreen({ collection, setCollection }) {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const removePhoto = () => {
    setCollection(
      collection.filter((photo) => photo.id !== selectedPhoto.id)
    );

    setSelectedPhoto(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Collection</Text>

      <Text style={styles.text}>
        Saved photographs: {collection.length}
      </Text>

      {collection.length === 0 && (
        <Text style={styles.text}>No saved photographs yet.</Text>
      )}

      <FlatList
        data={collection}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={{
                uri: `https://picsum.photos/id/${item.id}/600/400`,
              }}
              style={styles.image}
            />

            <Text style={styles.text}>{item.author}</Text>

            <TouchableOpacity
              style={styles.button}
              onPress={() => setSelectedPhoto(item)}
            >
              <Text style={styles.buttonText}>Remove</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <Modal
        visible={selectedPhoto !== null}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setSelectedPhoto(null)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContent}>
            <Text style={styles.title}>Remove photograph?</Text>

            <Text style={styles.text}>
              Are you sure you want to remove this photograph
              from your collection?
            </Text>

            <TouchableOpacity
              style={styles.removeButton}
              onPress={removePhoto}
            >
              <Text style={styles.buttonText}>Confirm</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.button}
              onPress={() => setSelectedPhoto(null)}
            >
              <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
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
  title: {
    fontSize: 24,
    color: 'white',
    marginBottom: 15,
  },
  text: {
    color: 'white',
    marginTop: 8,
    marginBottom: 8,
  },
  card: {
    marginBottom: 20,
  },
  image: {
    width: '100%',
    height: 220,
    borderRadius: 6,
  },
  button: {
    backgroundColor: '#333333',
    padding: 12,
    borderRadius: 6,
    marginTop: 10,
  },
  removeButton: {
    backgroundColor: '#8b3030',
    padding: 12,
    borderRadius: 6,
    marginTop: 10,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#222222',
    padding: 20,
    borderRadius: 8,
  },
});