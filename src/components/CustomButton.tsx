import React from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  Text,
  TouchableOpacityProps,
} from 'react-native';

// Extend props to allow a more flexible onPress type
interface CustomButtonProps extends Omit<TouchableOpacityProps, 'onPress'> {
  title: string;
  isActive: boolean;
  onPress: () => void; // Simplified to a void function for compatibility
}

const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  isActive,
  onPress,
  ...props
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        isActive ? styles.activeButton : styles.inactiveButton,
      ]}
      onPress={onPress}
      {...props}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: '100%',
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25,
  },
  activeButton: {
    backgroundColor: '#1AB65C',
  },
  inactiveButton: {
    backgroundColor: '#53A777',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Urbanist-SemiBold',
  },
});

export default CustomButton;
