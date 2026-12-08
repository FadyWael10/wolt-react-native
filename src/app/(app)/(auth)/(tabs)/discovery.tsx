import { View, Text, Button } from 'react-native'
import React from 'react'
import useUserStore from '@/hooks/use-userstore';

const Page = () => {
    const { setIsGuest } = useUserStore();
    
  return (
    <View>
      <Text>My Inside Page</Text>
      <Button title='Go Login' onPress={() => setIsGuest(false)} />
    </View>
  )
}

export default Page