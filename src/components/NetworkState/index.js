import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

export default function NetworkStatus() {
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected);
    });

    return () => {
      unsubscribe(); // cleanup
    };
  }, []);

  let UI;

  if(!isConnected) {
    UI = (
      <View style={styles.container}>
        <MaterialIcons name="wifi-off" size={100} color={'#0056FB'} />
      <Text style={styles.text}>
        🔴 No internet connection
      </Text>
    </View>
    );
  }

  return (
    UI
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    backgroundColor: '#fff',
    position: 'absolute',
    height: '100%',
    width: '100%',
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
