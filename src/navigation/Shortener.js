import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Layout from "../features/shortener/components/Layouts";
import TopBar from "../features/shortener/components/TopBar";
import BottomTabs from "../features/shortener/components/BottomTabs";

import ShortenScreen from "../features/shortener/screens/ShortenScreen";
import StatsScreen from "../features/shortener/screens/StatsScreen";
import UrlsListScreen from "../features/shortener/screens/UrlsListScreen";

const Stack = createNativeStackNavigator();

function Shortener() {
  return (
    <Layout TopBar={TopBar} BottomTabs={BottomTabs}>
      <Stack.Navigator initialRouteName="Shorten">
        <Stack.Screen name="Shorten" component={ShortenScreen} />
        <Stack.Screen name="UrlsList" component={UrlsListScreen} />
        <Stack.Screen name="Stats" component={StatsScreen} />
      </Stack.Navigator>
    </Layout>
  );
}

export default Shortener;
