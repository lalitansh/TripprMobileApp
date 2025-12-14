import AsyncStorage from '@react-native-async-storage/async-storage';

// Save data (string, number, boolean, object, array)
export async function setData(key, value) {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, jsonValue);
  } catch (e) {
    console.log('AsyncStorage Save Error:', e);
  }
}

// Get data back in its original type
export async function getData(key) {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (e) {
    console.log('AsyncStorage Read Error:', e);
    return null;
  }
}


export async function removeData(key) {
  try {
    return await AsyncStorage.removeItem(key);
  } catch (e) {
    // error reading value
    console.log(e);
  }
}

const KeyboardType = {
  email: 'email-address',
  numeric: 'numeric',
  numberPad: 'number-pad',
  phonePad: 'phone-pad',
  decimalPad: 'decimal-pad',
  default: 'default',
};

const ReturnType = {
  next: 'next',
  done: 'done',
};

export {KeyboardType, ReturnType};
