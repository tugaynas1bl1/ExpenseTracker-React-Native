import { Link } from 'expo-router'
import { StyleSheet, Text, View } from 'react-native'

const Card = () => {
  return (
    <View>
      <Text>About page</Text>
      <Link href={'/products'}>Go To Products page</Link>
    </View>
  )
}

export default Card