
import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function Schedule() {
  const router = useRouter();
  const [selectedTime, setSelectedTime] = useState('12:00');

  const times = ['12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose Delivery Time</Text>

      {times.map(time => (
        <TouchableOpacity
          key={time}
          style={[
            styles.time,
            selectedTime === time && styles.active,
          ]}
          onPress={() => setSelectedTime(time)}
        >
          <Text>{time}</Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.back()}
      >
        <Text style={styles.buttonText}>Confirm</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  time: { padding: 16, borderWidth: 1, borderColor: '#ddd', marginBottom: 10, borderRadius: 10 },
  active: { backgroundColor: '#dff5ff', borderColor: '#009de0' },
  button: { backgroundColor: '#009de0', padding: 16, borderRadius: 12, marginTop: 20, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});
