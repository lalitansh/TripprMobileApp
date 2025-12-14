import React, {useState} from 'react';
import {
  TextInput,
  View,
  StyleSheet,
  TouchableOpacity,
  TextInputProps,
  Text,
  Modal,
  FlatList,
  TouchableWithoutFeedback,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import DateTimePickerModal from 'react-native-modal-datetime-picker';

// CustomInput Component
interface CustomInputProps extends TextInputProps {
  type?: 'email' | 'password';
}

const CustomInput: React.FC<CustomInputProps> = ({type, ...props}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [hasText, setHasText] = useState(false);

  const iconColor = isFocused ? '#1AB65C' : hasText ? '#212121' : '#9E9E9E';

  return (
    <View style={[styles.container, isFocused && styles.containerFocused]}>
      {type === 'email' && (
        <Ionicons name="mail" size={20} color={iconColor} style={styles.icon} />
      )}
      {type === 'password' && (
        <Ionicons
          name="lock-closed"
          size={20}
          color={iconColor}
          style={styles.icon}
        />
      )}
      <TextInput
        {...props}
        style={[styles.input, hasText && styles.boldText]}
        cursorColor="#212121"
        placeholderTextColor="#9E9E9E"
        secureTextEntry={type === 'password' && !isPasswordVisible}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onChangeText={text => {
          setHasText(!!text);
          if (props.onChangeText) {
            props.onChangeText(text);
          }
        }}
      />
      {type === 'password' && (
        <TouchableOpacity
          style={styles.eyeIcon}
          onPress={() => setIsPasswordVisible(!isPasswordVisible)}>
          <Ionicons
            name={isPasswordVisible ? 'eye' : 'eye-off'}
            size={20}
            color={iconColor}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

// CustomPlainInput Component
interface CustomPlainInputProps extends TextInputProps {
  iconName?: string;
}

const CustomPlainInput: React.FC<CustomPlainInputProps> = ({
  iconName,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [hasText, setHasText] = useState(false);

  const iconColor = isFocused ? '#1AB65C' : hasText ? '#212121' : '#9E9E9E';

  return (
    <View style={[styles.container, isFocused && styles.containerFocused]}>
      {iconName && (
        <Ionicons
          name={iconName}
          size={20}
          color={iconColor}
          style={styles.icon}
        />
      )}
      <TextInput
        {...props}
        style={[styles.input, hasText && styles.boldText]}
        cursorColor="#212121"
        placeholderTextColor="#9E9E9E"
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onChangeText={text => {
          setHasText(!!text);
          if (props.onChangeText) {
            props.onChangeText(text);
          }
        }}
      />
    </View>
  );
};

// CustomActionSheetPicker Component
interface CustomActionSheetPickerProps {
  options: string[];
  selectedValue: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
}

const CustomActionSheetPicker: React.FC<CustomActionSheetPickerProps> = ({
  options,
  selectedValue,
  onValueChange,
  placeholder = 'Select an option',
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const displayValue = selectedValue || placeholder;
  const iconColor = selectedValue ? '#212121' : '#9E9E9E';

  return (
    <>
      <TouchableOpacity
        style={[styles.container, isFocused && styles.containerFocused]}
        onPress={() => {
          setIsVisible(true);
          setIsFocused(true);
        }}>
        <Text
          style={[
            styles.input,
            styles.centeredText,
            selectedValue ? styles.selectedText : styles.placeholderText,
          ]}>
          {displayValue}
        </Text>
        <Ionicons
          name="caret-down"
          size={20}
          color={iconColor}
          style={styles.eyeIcon}
        />
      </TouchableOpacity>
      <Modal
        visible={isVisible}
        transparent
        animationType="slide"
        onRequestClose={() => {
          setIsVisible(false);
          setIsFocused(false);
        }}>
        <TouchableWithoutFeedback
          onPress={() => {
            setIsVisible(false);
            setIsFocused(false);
          }}>
          <View style={styles.actionSheetOverlay}>
            <View style={styles.actionSheetContent}>
              <TouchableOpacity
                style={styles.actionSheetItem}
                onPress={() => {
                  setIsVisible(false);
                  setIsFocused(false);
                }}>
                <Text style={styles.actionSheetCancelText}>Cancel</Text>
              </TouchableOpacity>
              <FlatList
                data={options}
                keyExtractor={item => item}
                renderItem={({item, index}) => (
                  <TouchableOpacity
                    style={[
                      styles.actionSheetItem,
                      index === options.length - 1 && styles.noBorderBottom,
                    ]}
                    onPress={() => {
                      onValueChange(item);
                      setIsVisible(false);
                      setIsFocused(false);
                    }}>
                    <Text style={styles.actionSheetItemText}>{item}</Text>
                  </TouchableOpacity>
                )}
              />
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </>
  );
};

// CustomDatePicker Component
interface CustomDatePickerProps {
  value: string;
  onChange: (date: string) => void;
  placeholder?: string;
}

const CustomDatePicker: React.FC<CustomDatePickerProps> = ({
  value,
  onChange,
  placeholder = 'Select Date',
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

  const formatDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const displayValue = value || placeholder;

  const handleConfirm = (date: Date) => {
    onChange(formatDate(date));
    setDatePickerVisibility(false);
    setIsFocused(false);
  };

  return (
    <>
      <TouchableOpacity
        style={[styles.container, isFocused && styles.containerFocused]}
        onPress={() => {
          setDatePickerVisibility(true);
          setIsFocused(true);
        }}>
        <Ionicons
          name="calendar"
          size={20}
          color={value ? '#212121' : '#9E9E9E'}
          style={styles.icon}
        />
        <Text
          style={[
            styles.input,
            styles.centeredText,
            value ? styles.selectedText : styles.placeholderText,
          ]}>
          {displayValue}
        </Text>
      </TouchableOpacity>
      <DateTimePickerModal
        isVisible={isDatePickerVisible}
        mode="date"
        onConfirm={handleConfirm}
        onCancel={() => {
          setDatePickerVisibility(false);
          setIsFocused(false);
        }}
        textColor="#212121"
        accentColor="#1AB65C"
      />
    </>
  );
};

// ErrorMessage Component
interface ErrorMessageProps {
  touched?: boolean;
  error?: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({touched, error}) => {
  if (!touched || !error) {
    return null;
  }
  return <Text style={styles.error}>{error}</Text>;
};

// Styles
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    height: 50,
    backgroundColor: '#FAFAFA',
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  containerFocused: {
    borderColor: '#1AB65C',
  },
  input: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 10,
    color: '#212121',
    fontSize: 14,
    fontFamily: 'Urbanist-Regular',
  },
  centeredText: {
    textAlignVertical: 'center',
  },
  boldText: {
    fontFamily: 'Urbanist-SemiBold',
  },
  selectedText: {
    color: '#212121',
    fontFamily: 'Urbanist-SemiBold',
  },
  placeholderText: {
    color: '#9E9E9E',
    fontFamily: 'Urbanist-Regular',
  },
  icon: {
    marginLeft: 10,
  },
  eyeIcon: {
    marginRight: 10,
  },
  actionSheetOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  actionSheetContent: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  actionSheetItem: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
    alignItems: 'center',
  },
  noBorderBottom: {
    borderBottomWidth: 0,
  },
  actionSheetItemText: {
    fontSize: 16,
    color: '#212121',
    fontFamily: 'Urbanist-Regular',
  },
  actionSheetCancelText: {
    fontSize: 16,
    color: '#1AB65C',
    fontFamily: 'Urbanist-SemiBold',
  },
  error: {
    color: 'red',
    fontSize: 12,
    marginBottom: 10,
    fontFamily: 'Urbanist-Regular',
    marginTop: -20,
  },
});

export {
  CustomInput,
  CustomPlainInput,
  CustomActionSheetPicker,
  CustomDatePicker,
  ErrorMessage,
};
