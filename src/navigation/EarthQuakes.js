import { createNativeStackNavigator } from "@react-navigation/native-stack";
import QuakesInfoScreen from "../features/EarthQuakes/QuakesInfoScreen";
import TestComponentsScreen from "../features/EarthQuakes/TestComponentsScreen";
import Layout from "../features/shortener/components/Layouts";
import BottomBar from "../features/EarthQuakes/components/bottomBar";
import ProductsList from "../features/EarthQuakes/Products";
import History from "../features/EarthQuakes/History";

const Stack = createNativeStackNavigator();

function EarthQuakes() {
  return (
    <Layout BottomTabs={BottomBar}>
      <Stack.Navigator>
        <Stack.Screen
          name="ExplComp"
          component={TestComponentsScreen}
        ></Stack.Screen>
        <Stack.Screen
          name="QuakeInfo"
          component={QuakesInfoScreen}
        ></Stack.Screen>
        <Stack.Screen
          name="products"
          component={ProductsList}
        ></Stack.Screen>
        <Stack.Screen
          name="history"
          component={History}
        ></Stack.Screen>
      </Stack.Navigator>
    </Layout>
  );
}

export default EarthQuakes;
