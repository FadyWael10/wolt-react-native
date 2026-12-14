import { withLayoutContext } from 'expo-router';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { withScreenTransitions } from 'react-native-screen-transitions';

const createTransitionStack = withScreenTransitions(
  createNativeStackNavigator
);

const NativeStack = createTransitionStack();

export const Stack = withLayoutContext<
  any,
  typeof NativeStack.Navigator,
  any,
  any
>(NativeStack.Navigator);
