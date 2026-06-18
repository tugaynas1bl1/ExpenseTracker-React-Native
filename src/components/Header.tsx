import { StyleSheet, Text, TextInput, TouchableOpacity, View, Dimensions } from 'react-native'
import Ionicons from '@expo/vector-icons/Ionicons'
import { Image } from 'expo-image';
import * as SecureStore from 'expo-secure-store';
import { useEffect, useState } from 'react';

const Header = ({balance} : any) => {
    const [userInfo, setUserInfo] = useState(null);

    const width = Dimensions.get('screen').width

    useEffect(() => {
        const loadUser = async () => {
            const data = await SecureStore.getItemAsync('userInfo');

            if (data) {
                setUserInfo(JSON.parse(data));
            }
        };

        loadUser();
    }, []);

    return (
        <View className='bg-[#181c49] pt-10 pb-39 gap-7 px-10 rounded-b-[40px] relative mb-25'>
            <View className='flex-row justify-between items-center'>
                <Image 
                    source={require("../../assets/logo.png")}
                    style={{ width: 20, height: 20 }}
                />

                <Text className='text-white text-[48px] font-extrabold'>:</Text>
            </View>

            <Text className='text-white text-[26px] mb-5'>Welcome Back!</Text>

            <View className='flex-row justify-between relative'>
                <View>
                    <Image 
                        source={{
                            uri:  "https://cdn2.penguin.com.au/authors/original/94819au.jpg"
                        }}
                        style={{ 
                            width: 130, 
                            height:200, 
                            borderRadius: 20, 
                            position: 'absolute',
                            shadowColor: "#000",
                            shadowOffset: { width: 0, height: 20 },
                            shadowOpacity: 0.45,
                            shadowRadius: 30,
                            elevation: 20,
                        }}
                    />
                </View>
                
                <View className='pr-5 absolute right-0'>
                    <Text className='text-white text-[26px]'>{`${userInfo?.name || ""} ${userInfo?.lastname || ""}` || "Guest"}</Text>
                    <Text className='text-white text-[42px] font-semibold'>${balance}</Text>
                    <Text className='text-white text-[16px] font-light'>Available Balance</Text>

                </View>
            </View>
            
        </View>
    )
}

export default Header