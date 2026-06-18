import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import Ionicons from '@expo/vector-icons/Ionicons'
import { FlashList } from "@shopify/flash-list"
import { useRouter } from 'expo-router'

const Profile = () => {

  const router = useRouter()

  const menu_items = [
    {
      title: "Edit Personal Info",
      icon: () => <Ionicons size={24} name='person-outline'/>,
      route: '/editUser'
    },
    {
      title: "Add Card",
      icon: () => <Ionicons size={24} name='card-outline'/>,
      route: '/addCard'
    },
  ]

  return (
    <View className='bg-white flex-1 px-5 py-30'>
        <FlashList data={menu_items} renderItem={({item}) => <TouchableOpacity
          className='bg-gray-200 p-5 flex-row items-center gap-4 mb-4 rounded-lg justify-between'
          style={{gap: 16}}
          onPress={() => {
            router.push(item.route as any)
          }} >
            <View className='flex-row gap-5'>
              {item.icon()}
              <Text className='font-medium text-lg'>{item.title}</Text>
            </View>
            <Ionicons size={20} name='chevron-forward-outline' />
            
        </TouchableOpacity>}/>
    </View>
  )
}

export default Profile

const styles = StyleSheet.create({})