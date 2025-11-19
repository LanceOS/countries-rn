import AntDesign from '@expo/vector-icons/AntDesign';
import { Tabs } from "expo-router";
import { Platform, StyleSheet } from "react-native";


const IS_WEB = Platform.OS === 'web';

export default function RootLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarPosition: IS_WEB ? "top" : "bottom"
      
    }}>
      <Tabs.Screen name="index" options={{
        title: "Home",
        tabBarIcon: ({color}) => (
          <AntDesign name="home" size={24} color={color} />
        ),
      }} />
    </Tabs>
  )
}

const styles = StyleSheet.create({
  navbarWeb: {

  }
})
