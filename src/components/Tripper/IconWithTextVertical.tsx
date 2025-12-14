import { Hotel } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

const IconWithText = ({ label = '', Icon = null }) => (
  <View style={styles.detailItem}>
    {Icon ? <Icon /> : <Hotel />}
    <Text style={{ fontSize: 12, marginTop: 4 }}>{label}</Text>
  </View>
);

export default IconWithText;

const styles = StyleSheet.create({
    detailItem: { alignItems: 'center' },
});
