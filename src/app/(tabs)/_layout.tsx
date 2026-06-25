import { Tabs, useRouter } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Text, View } from "react-native";

export default function TabsLayout() {
  const router = useRouter();
  return (
    <Tabs
      screenOptions={{
        sceneStyle: {
          backgroundColor: "white",
        },
        tabBarShowLabel: false,
        tabBarBackground: () => (
          <View className="bg-white h-15 absolute left-0 right-0 bottom-25 rounded-b-[48px]" />
        ),
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#e8e7e8",
          height: 125,
          paddingTop: 10
        },
        tabBarActiveTintColor: "#181c49",
        tabBarInactiveTintColor: "#686868",
        tabBarItemStyle: {
          marginTop: 50,
        },
      }}
    >
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ size, color, focused }) => (
            <View className="bg-transparent rounded-full h-16 w-16 justify-center items-center">
              <Ionicons
                color={color}
                size={35}
                name={focused ? "person-circle" : "person-circle-outline"}
              />
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="card"
        options={{
          tabBarIcon: ({ size, color, focused }) => (
            <View className="bg-transparent rounded-full h-16 w-16 justify-center items-center">
               <Ionicons
              color={color}
              size={35}
              name={focused ? "card" : "card-outline"}
            />
            </View>
           
          ),
        }}
      />

      <Tabs.Screen
        name="expenses"
        listeners={{
          tabPress: () => {
            router.push("/(tabs)/expenses");
          },
        }}
        options={{
          tabBarIcon: ({ focused }) => (
            <View className="bg-transparent rounded-full h-16 w-16 justify-center items-center">
                <Text
                className={`${
                  focused ? "text-[#181c49] font-bold" : "text-[#686868]"
                } text-[33px]`}
              >
                $
              </Text>
            </View>
            
          ),
        }}
      />

      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ size, focused }) => (
            <View className={`${focused ? 'bg-[#191b4b]' : 'bg-transparent border-2 border-[#686868]'} rounded-full h-16 w-16 justify-center items-center`}>
              <Ionicons color={focused ? 'white' : '#686868'} size={30} name={focused ? 'add-circle' : 'add-circle-outline'} />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}