import React from "react";
import { View, StyleSheet } from "react-native";
import MapView, { Marker } from "react-native-maps";

const MapScreen = ({ latitude, longitude }) => {
  const region = {
    latitude: latitude || 14.54782, // Default value if latitude is not provided
    longitude: longitude || 74.31886, // Default value if longitude is not provided
    latitudeDelta: 0.01, // Zoom level
    longitudeDelta: 0.01, // Zoom level
  };

  return (
    <View style={styles.container}>
      <MapView style={styles.map} initialRegion={region}>
        <Marker
          coordinate={{ latitude: region.latitude, longitude: region.longitude }}
          title="Property Location"
          description="This is the property location."
        />
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f8f8",
  },
  map: {
    width: "100%",
    height: "100%",
  },
});

export default MapScreen;
