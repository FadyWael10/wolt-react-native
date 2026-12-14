import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { useLocalSearchParams } from 'expo-router'
import { Colors } from '@/constants/theme';

const page = () => {
  const {id} =useLocalSearchParams();
  return (
    <View style={styles.container}>
      <Text>page : {id}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background
  },
})

export default page