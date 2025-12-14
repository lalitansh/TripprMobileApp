import React, {} from 'react';
import { Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Fonts } from '../assets/fonts';

const PhoneModal = (props) => {
  const { text = '', inputValue, onChangeText, onPressCancel, visible, onRequestClose, ref, onPress } = props || {};

  return (
      <Modal
        transparent={true}
        visible={visible}
        onRequestClose={onRequestClose}>
        <View style={styles.modalContainer1}>
          <View style={styles.modalContent1}>
            <Text style={styles.modalTitle}>
              {text}
            </Text>
            <View style={styles.inputContainer}>
              <Text style={styles.prefix}>+91</Text>
              <TextInput
                ref={ref}
                autoFocus
                style={styles.input}
                placeholder="Phone Number"
                placeholderTextColor="#808080"
                keyboardType="phone-pad"
                value={inputValue}
                onChangeText={onChangeText}
                maxLength={10}
              />
            </View>
            <TouchableOpacity
              style={styles.modalButton}
              onPress={onPress}>
              <Text style={styles.modalButtonText}>Submit</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.modalButton}
              onPress={onPressCancel}>
              <Text style={styles.modalButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
  );
};

export default PhoneModal;

const styles = StyleSheet.create({
  modalContainer1: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent1: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    width: '80%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 12,
    marginBottom: 10,
    textAlign: 'center',
    fontFamily: Fonts.ManropeBold,
  },
  modalInput: {
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    width: '100%',
    paddingVertical: 5,
    color: '#666',
    marginBottom: 20,
    fontFamily: Fonts.ManropeBold,
  },
  modalButton: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 5,
    marginVertical: 5,
    width: '100%',
    alignItems: 'center',
  },
  modalButtonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: Fonts.ManropeBold,
  },
   inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 10,
    borderRadius: 6,
    margin: 16,
  },
  prefix: {
    marginRight: 6,
    fontSize: 16,
    color: '#333',
  },
  input: {
    flex: 1,
    fontSize: 16,
    // borderBottomWidth: 1,
    // borderBottomColor: '#ccc',
    // width: '100%',
    // paddingVertical: 5,
    // marginBottom: 20,
    fontFamily: Fonts.ManropeBold,
  },
});
