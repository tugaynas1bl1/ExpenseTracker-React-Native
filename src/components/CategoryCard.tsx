import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Ionicons from '@expo/vector-icons/Ionicons'

const CategoryCard = ({title, lastDate, hour} : any) => {
  return (
    <TouchableOpacity className='bg-white p-5 rounded-xl w-[48%] relative'>
        <Text className='font-bold text-xl mb-3'>{title}</Text>
        <Text className='text-zinc-400'>{lastDate}</Text>
        <Text className='text-zinc-400'>{hour}</Text>
        <Ionicons className='absolute right-4 bottom-4' size={32} color={'191b4b'}/>
    </TouchableOpacity>
  )
}

export default CategoryCard

const styles = StyleSheet.create({})