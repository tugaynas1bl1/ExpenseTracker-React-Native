import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  StyleSheet,
  TextInput
} from 'react-native';

import Header from '@/components/Header';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useFocusEffect, useRouter } from 'expo-router';
import Modal from 'react-native-modal'
import ModalComponent from '@/components/ModalComponent';
import * as SecureStore from 'expo-secure-store'

export default function HomeScreenBody() {

  const router = useRouter()

  const [isExpModalVisible, setExpModalVisible] = useState(false);
  const [isTopModalVisible, setTopModalVisible] = useState(false);

  const [cardInfo, setCardInfo] = useState(null)

  const [expense, setExpense] = useState(0)
  const [topup, setTopup] = useState(0)
  const [refreshKey, setRefreshKey] = useState(0)

  useFocusEffect(
    useCallback(() => {
      const loadCard = async () => {
        const data = await SecureStore.getItemAsync('card')

        if (data) {
          setCardInfo(JSON.parse(data))
        }
      }

      loadCard()
    }, [])
  )

  const saveCard = async (updated) => {
    setCardInfo(updated)
    await SecureStore.setItemAsync('card', JSON.stringify(updated))
  }

  const toggleExpModal = () => {
    setExpModalVisible(prevState => !prevState);
  };

  const toggleTopModal = () => {
    setTopModalVisible(prevState => !prevState);
  };

  return (
    <ScrollView className="flex-1 bg-white">
      <Header balance={cardInfo?.initialBalance}/>

      <View className="px-5 pt-6 pb-24">

        {/* EXPENSE MODAL (UNCHANGED UI) */}
        <ModalComponent isModalVisible={isExpModalVisible} setModalVisible={setExpModalVisible}>
          <View className='h-[300px] bg-white rounded-t-3xl p-5'>
            <View>
              <Text className='mb-1'>Expense amount</Text>

              <TextInput
                inputMode='numeric'
                onChangeText={(text) => setExpense(Number(text))}
                placeholder='Enter amount'
                className='border rounded-lg border-zinc-400 pl-3'
              />
            </View>

            <TouchableOpacity
              onPress={async () => {
                if (!cardInfo) return

                const updated = {
                  ...cardInfo,
                  initialBalance: Number(cardInfo?.initialBalance) - expense
                }

                await saveCard(updated)
              }}
              className='bg-[#191b4b] py-5 rounded-2xl mt-20'
            >
              <Text className='text-white text-center font-medium text-lg'>Withdraw</Text>
            </TouchableOpacity>
          </View>
        </ModalComponent>

        <ModalComponent isModalVisible={isTopModalVisible} setModalVisible={setTopModalVisible}>
          <View className='h-[300px] bg-white rounded-t-3xl p-5'>
            <View>
              <Text className='mb-1'>Topup amount</Text>

              <TextInput
                inputMode='numeric'
                onChangeText={(text) => setTopup(Number(text))}
                placeholder='Enter amount'
                className='border rounded-lg border-zinc-400 pl-3'
              />
            </View>

            <TouchableOpacity
              onPress={async () => {
                if (!cardInfo) return

                const updated = {
                  ...cardInfo,
                  initialBalance: Number(cardInfo.initialBalance) + topup
                }

                await saveCard(updated)
              }}
              className='bg-[#191b4b] py-5 rounded-2xl mt-20'
            >
              <Text className='text-white text-center font-medium text-lg'>Add</Text>
            </TouchableOpacity>
          </View>
        </ModalComponent>

        {/* UI (UNCHANGED) */}
        <View className="flex-row justify-between items-center mb-4 px-3">
          <Text className="text-3xl font-bold text-[#1A1A2E]">Activities</Text>
          <Text className="text-md text-black">Monthly Report</Text>
        </View>

        <View className="flex-row gap-3">

          <View className="flex-1 gap-3">

            <TouchableOpacity
              onPress={() => setExpModalVisible(true)}
              className="bg-[#F97316] justify-center items-center rounded-[20px] p-[18px] min-h-[130px] overflow-hidden"
            >
              <Ionicons color='white' size={40} name='cash-outline' />
              <Text className="text-white text-sm font-medium mb-1">Details</Text>

              <Text className="text-white text-xl font-bold">
                ${cardInfo?.initialBalance || 0}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setTopModalVisible(true)}
              className="bg-[#0D1B4B] rounded-[20px] p-[18px] min-h-[100px] items-center justify-center"
            >
              <View className="w-11 h-11 rounded-xl border-2 border-white items-center justify-center mb-2">
                <Ionicons size={34} color={'white'} name='arrow-up-circle-outline' />
              </View>

              <Text className="text-white text-sm font-semibold">Topup</Text>
            </TouchableOpacity>

          </View>

          <TouchableOpacity className="flex-1 bg-[#0D1B4B] rounded-[20px] p-4.5 items-center justify-center">

            <View className="h-11 w-11 border-2 border-white rounded-xl self-center p-2 mb-3">
              <Ionicons color='white' size={20} name='git-pull-request-outline' />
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