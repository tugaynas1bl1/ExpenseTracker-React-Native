import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import Header from '../components/Header';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function HomeScreenBody() {
  return (
    <ScrollView className="flex-1 bg-white">
      <Header />
      <View className="px-5 pt-6 pb-24">
        
        
        <View className="flex-row justify-between items-center mb-4 px-3">
          <Text className="text-3xl font-bold text-[#1A1A2E]">Activities</Text>
          <Text className="text-md text-black">Monthly Report</Text>
        </View>

        <View className="flex-row gap-3">

          <View className="flex-1 gap-3">

            <View className="bg-[#F97316] justify-center items-center rounded-[20px] p-[18px] min-h-[130px] overflow-hidden">
              <Ionicons color='white' size={40} name='cash-outline' />
              <Text className="text-white text-sm font-medium mb-1">Details</Text>
              <Text className="text-white text-xl font-bold">$2,839.2</Text>
            </View>

            <TouchableOpacity className="bg-[#0D1B4B] rounded-[20px] p-[18px] min-h-[100px] items-center justify-center">
              <View className="w-11 h-11 rounded-xl border-2 border-white items-center justify-center mb-2">
                <Ionicons size={34} color={'white'} name='arrow-up-circle-outline'/>
              </View>
              <Text className="text-white text-sm font-semibold">Topup</Text>
            </TouchableOpacity>

          </View>

          <TouchableOpacity className="flex-1 bg-[#0D1B4B] rounded-[20px] p-4.5 items-center justify-center">

            <View className="h-11 w-11 border-2 border-white rounded-xl self-center p-2 mb-3">
              <Ionicons color='white' size={20} name='git-pull-request-outline'/>
            </View>

            <Text className="text-white text-[32px] font-bold leading-9">18</Text>
            <Text className="text-white text-sm font-medium mt-0.5">Requests</Text>
            <Text className="text-[#8A8FA3] text-xs mt-2 mb-2">Requests channel</Text>

            <View className="flex-row items-center">
              <Image
                source={{ uri: 'https://i.pravatar.cc/100?img=1' }}
                className="w-8 h-8 rounded-full border-2 border-[#0D1B4B] z-30"
              />
              <Image
                source={{ uri: 'https://i.pravatar.cc/100?img=2' }}
                className="w-8 h-8 rounded-full border-2 border-[#0D1B4B] -ml-2.5 z-20"
              />
              <View className="w-8 h-8 rounded-full bg-[#2A3A7A] border-2 border-[#0D1B4B] -ml-2.5 z-10 items-center justify-center">
                <Text className="text-white text-[9px] font-bold">+14</Text>
              </View>
            </View>

          </TouchableOpacity>

        </View>
      </View>

     
    </ScrollView>
  );
}