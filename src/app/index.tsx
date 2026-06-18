import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useRouter } from 'expo-router'
import OnboardingRegister from '@/components/OnboardingRegister'
import * as SecureStore from 'expo-secure-store'

const Onboarding = () => {

  const [step, setStep] = useState(1)
  const [userInfo, setUserInfo] = useState(null)
  const router = useRouter()

  useEffect(() => {
    const loadUser = async () => {
      const data = await SecureStore.getItemAsync('userInfo')

      if (data) {
        const parsed = JSON.parse(data)
        setUserInfo(parsed)
      }
    }

    loadUser()
  }, [])

  useEffect(() => {
    if (step === 4 || userInfo?.name)
      router.push('/(tabs)')
  }, [step, userInfo])

  

  return (
    <View className={`flex-1 bg-[#181c49] ${step < 3 ? 'px-16' : ''} justify-center`}>
      {step === 1 ? <View>
        <Image source={require('../../assets/onboarding.png')} className='object-center size-75'/>
        <Text className='text-white text-[30px] text-center font-semibold leading-6'>Track your expenses, save your money</Text>
        <Text className='text-zinc-200 text-[20px] text-center font-light mt-3'>Remember to keep track of your daily expenses</Text>
      </View> : step === 2 ? <View>
        <Image source={require('../../assets/onboarding2.png')} className='object-center size-75'/>
        <Text className='text-white text-[30px] text-center font-semibold leading-6'>Stay easy and connected to us</Text>
        <Text className='text-zinc-200 text-[20px] text-center font-light mt-3'>Remember to keep track of your daily expenses</Text>
      </View> : <OnboardingRegister setStep={setStep} />}

      <View className='w-full self-center flex-row items-center justify-between absolute bottom-12'>
        {step < 3 && <> <TouchableOpacity onPress={() => {
          setStep(4)
        }}>
          <Text className='text-white font-bold text-2xl'>SKIP</Text>
        </TouchableOpacity> 

        <TouchableOpacity className={`px-10 py-5 bg-black ${step < 3 ? "w-fit" : "w-full"} rounded-full`}
        onPress={() => {
          setStep(prevState => prevState + 1)
        }}>
          <Text className='text-center text-white font-bold text-2xl'>{step === 3 ? "START" : "NEXT"}</Text>
        </TouchableOpacity>
        </>
        }

        
      </View>
      
    </View>
  )
}

export default Onboarding