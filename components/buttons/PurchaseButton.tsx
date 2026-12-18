
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

interface Props {
  onPress: () => void;
  deliveryTimeSelected: boolean;
  disabled?: boolean;
}

export const PurchaseButton = ({
  onPress,
  deliveryTimeSelected,
  disabled,
}: Props) => {
  return (
    <TouchableOpacity
      style={[styles.button, disabled && styles.disabled]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={styles.text}>
        {deliveryTimeSelected ? 'Pay with Apple Pay' : 'PAY'}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#009de0',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 30,
  },
  disabled: { backgroundColor: '#ccc' },
  text: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
