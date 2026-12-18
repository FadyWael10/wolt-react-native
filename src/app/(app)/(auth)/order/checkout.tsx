
import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { PurchaseButton } from '@/components/buttons/PurchaseButton';

export default function Checkout() {
  const router = useRouter();
  const [deliveryTime, setDeliveryTime] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Checkout</Text>

      <TouchableOpacity
        style={styles.option}
        onPress={() => router.push('/order/schedule')}
      >
        <Text>Choose delivery time</Text>
        <Text>{deliveryTime || 'Select time →'}</Text>
      </TouchableOpacity>

      <View style={styles.option}>
        <Text>Payment Method</Text>
        <Text>Apple Pay</Text>
      </View>

      <View style={styles.option}>
        <Text>Total</Text>
        <Text>€25.00</Text>
      </View>

      <PurchaseButton
        onPress={() => console.log('Order confirmed')}
        deliveryTimeSelected={!!deliveryTime}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 30 },
  option: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
