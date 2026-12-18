import { Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StyleSheet, TouchableOpacity } from 'react-native';
const Layout = () => {
  const router = useRouter();

  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerShown: false,
          contentStyle: {
            backgroundColor: '#fff',
          },
        }}
      />

       <Stack.Screen
        name="checkout"
        options={{
          headerBackButtonDisplayMode: 'minimal',
          title: '',
          contentStyle: {
            backgroundColor: '#fff',
          },
        }}
      />

    </Stack>
  )
}

export default Layout