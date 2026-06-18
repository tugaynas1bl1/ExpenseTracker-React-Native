import { Image, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import * as SecureStore from 'expo-secure-store';

const AddCard = () => {

    const [userInfo, setUserInfo] = useState(null)
    const [cardType, setCardType] = useState('')
    const [isEditMode, setIsEditMode] = useState(false)

    const [cardInfo, setCardInfo] = useState({
        cardNumb: '',
        expirationDate: '',
        cvv: '',
        initialBalance: 0
    })

    const [errors, setErrors] = useState({
        numbError: '',
        expirationError: '',
        cvvError: '',
    })

    const cardLogo = {
        visa: require('../../assets/visa-logo.png'),
        mastercard: require('../../assets/mastercard-logo.png'),
    };
    
    useEffect(() => {
        const loadData = async () => {

            const user = await SecureStore.getItemAsync('userInfo')
            if (user) setUserInfo(JSON.parse(user))

            const savedCard = await SecureStore.getItemAsync('card')

            if (savedCard) {
                const card = JSON.parse(savedCard)

                setCardInfo({
                    cardNumb: card.cardNumb || '',
                    expirationDate: card.expirationDate || '',
                    cvv: card.cvv || '',
                    initialBalance: card.initialBalance || 0
                })

                setCardType(card.type || '')
                setIsEditMode(true)
            }
        }

        loadData()
    }, [])

    const formatCardNumber = (text) => {
        const cleaned = text.replace(/\D/g, '').slice(0, 16);
        return cleaned.match(/.{1,4}/g)?.join(' ') || '';
    };

    const formatExpiry = (text) => {
        const cleaned = text.replace(/\D/g, '').slice(0, 4);

        if (cleaned.length < 3) return cleaned;

        return cleaned.slice(0, 2) + '/' + cleaned.slice(2);
    };

    const getCardType = (number) => {
        const cleaned = number.replace(/\s/g, '');

        if (/^4/.test(cleaned)) return 'visa';
        if (/^5[1-5]/.test(cleaned)) return 'mastercard';
        if (/^2(2[2-9]|[3-6]|7[01])/.test(cleaned)) return 'mastercard';

        return 'unknown';
    };

    // ✔ SAVE / UPDATE CARD
    const addCardHandled = async () => {

        const newErrors = {
            numbError: cardInfo.cardNumb.length !== 19 ? 'Card number should be 16 digits' : '',
            expirationError: cardInfo.expirationDate.length !== 5 ? 'Wrong expiry date' : '',
            cvvError: cardInfo.cvv.length !== 3 ? 'CVV must be 3 digits' : '',
        }

        setErrors(newErrors)

        const hasError = Object.values(newErrors).some(e => e !== '')
        if (hasError) return

        const newCard = {
            ...cardInfo,
            type: cardType,
            owner: {
                name: userInfo?.name,
                lastname: userInfo?.lastname
            },
            createdAt: new Date().toISOString()
        }

        // ✔ overwrite same key
        await SecureStore.setItemAsync('card', JSON.stringify(newCard))

        setIsEditMode(true)
        console.log('Card saved / updated')
    }

    return (
        <View className='justify-center items-center flex-1 px-6 gap-10'>

            <View className={`h-70 w-full relative gap-3 justify-center items-center px-10 bg-linear-to-br rounded-4xl overflow-hidden
                ${
                    cardType === 'visa' ? "from-[#166ec9] via-[#024da1] to-[#023674]" :
                    cardType === 'mastercard' ? "from-[#939392] to-[#050505]" :
                    'from-gray-600 to-black'
                } `}>

                <Image
                    source={require('../../assets/world.jpg')}
                    className={`absolute inset-0 w-[364px] rounded-4xl z-0 h-full ${cardType === 'visa' ? 'opacity-20' : 'opacity-0'}`}
                />

                <Image
                    source={require('../../assets/world-black.png')}
                    className={`absolute -left-35 w-[400px] rotate-15 z-0 h-full ${cardType === 'mastercard' ? 'opacity-30' : 'opacity-0'}`}
                />

                <Text className='text-white absolute top-5 text-[18px] left-10 font-medium'>
                    Expense Tracker
                </Text>

                <Image className='w-10 h-10 absolute top-5 right-10' source={require('../../assets/NFC.png')} />

                <Image
                    className={`w-15 h-10 absolute bottom-5 right-5 ${cardType !== 'unknown' ? 'opacity-100' : 'opacity-0'}`}
                    source={cardLogo[cardType]}
                />

                <Image className='w-12 h-12 absolute top-11 left-10' source={require('../../assets/silver-chip.png')} />

                <TextInput
                    value={cardInfo.cardNumb}
                    onChangeText={(text) => {
                        const formatted = formatCardNumber(text)
                        setCardInfo(prev => ({ ...prev, cardNumb: formatted }))
                        setCardType(getCardType(formatted))
                    }}
                    keyboardType='numeric'
                    className='w-full mt-5 font-bold text-[20px] bg-white/20 border-white/70 border rounded-lg text-white'
                    textAlign='center'
                    placeholderTextColor='white'
                    placeholder='Card number'
                />

                <View className='flex-row w-full gap-5 items-center'>

                    <TextInput
                        value={cardInfo.expirationDate}
                        onChangeText={(text) =>
                            setCardInfo(prev => ({
                                ...prev,
                                expirationDate: formatExpiry(text)
                            }))
                        }
                        maxLength={5}
                        className='bg-white/20 font-bold text-xl border-white/70 flex-1 border rounded-lg text-white'
                        textAlign='center'
                        placeholderTextColor='white'
                        placeholder='Expiration Date'
                    />

                    <TextInput
                        value={cardInfo.cvv}
                        maxLength={3}
                        keyboardType='numeric'
                        onChangeText={(text) =>
                            setCardInfo(prev => ({
                                ...prev,
                                cvv: text
                            }))
                        }
                        className='bg-white/20 font-bold text-xl border-white/70 flex-1 border rounded-lg text-white'
                        textAlign='center'
                        placeholderTextColor='white'
                        placeholder='CVV'
                    />
                </View>

                <Text className='text-[18px] font-semibold absolute bottom-7 left-11 text-white'>
                    {userInfo?.name} {userInfo?.lastname}
                </Text>
            </View>

            <TextInput
                value={String(cardInfo.initialBalance)}
                onChangeText={(text) =>
                    setCardInfo(prev => ({ ...prev, initialBalance: text }))
                }
                className='border-r-0 text-[18px] border border-blue-950 rounded-xl text-[#181c49] bg-[#181c49]/30 w-40 h-15'
                placeholderTextColor={'#181c49'}
                placeholder='Initial Balance'
            />

            <TouchableOpacity
                onPress={addCardHandled}
                className='bg-[#181c49] w-40 h-15 justify-center items-center rounded-lg'
            >
                <Text className='text-white text-center text-2xl font-semibold'>
                    {isEditMode ? "Save Changes" : "Add Card"}
                </Text>
            </TouchableOpacity>

        </View>
    )
}

export default AddCard