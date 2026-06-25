import { StyleSheet, Text, TextInput, TouchableOpacity, View, Dimensions, Alert } from 'react-native'
import Ionicons from '@expo/vector-icons/Ionicons'
import { Image } from 'expo-image';
import * as SecureStore from 'expo-secure-store';
import { useEffect, useState } from 'react';
import * as ImagePicker from 'expo-image-picker';

const Header = ({balance} : any) => {
    const [userInfo, setUserInfo] = useState(null);
    const [image, setImage] = useState<string | null>(null);
    const width = Dimensions.get('screen').width

    const pickImage = async () => {
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (!permissionResult.granted) {
        Alert.alert('Permission required', 'Permission to access the media library is required.');
        return;
        }

        let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images', 'videos'],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
        });

        console.log(result);

        if (!result.canceled && userInfo) {
            setImage(result.assets[0].uri);
            const updatedUserInfo = {
                ...userInfo,
                profileImage: result.assets[0].uri,
            };

            setUserInfo(updatedUserInfo);

            await SecureStore.setItemAsync(
                'userInfo',
                JSON.stringify(updatedUserInfo)
            );
        }
    };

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
                <TouchableOpacity className='bg-zinc-300' onPress={pickImage}>
                    <Image 
                        source={{
                            uri:  image || userInfo?.profileImage || "https://static.vecteezy.com/system/resources/previews/043/361/860/non_2x/hand-drawnman-avatar-profile-icon-for-social-networks-forums-and-dating-sites-user-avatar-profile-placeholder-anonymous-user-male-no-photo-web-template-default-user-picture-profile-male-symbol-free-vector.jpg"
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
                </TouchableOpacity>
                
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