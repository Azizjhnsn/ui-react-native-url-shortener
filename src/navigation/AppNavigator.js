import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { navigationRef } from "./NavigationService";
import EarthQuakes from "./EarthQuakes";
import Shortener from "./Shortener";

const RootStack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer ref={navigationRef}>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        <RootStack.Screen name="EarthQuakes" component={EarthQuakes} />
        <RootStack.Screen name="Shortener" component={Shortener} />
      </RootStack.Navigator>
    </NavigationContainer>
  );
}
