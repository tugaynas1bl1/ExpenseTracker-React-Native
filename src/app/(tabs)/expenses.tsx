import { Text, View } from 'react-native'
import React, { useCallback, useState, useMemo } from 'react'
import { useLocalSearchParams, useFocusEffect, useRouter } from 'expo-router'
import { FlashList } from '@shopify/flash-list'
import * as SecureStore from 'expo-secure-store'
import Ionicons from '@expo/vector-icons/Ionicons'

const PRIMARY = '#181c49'

const categoryColors: any = {
  Food: '#4f6cff',
  Transport: '#38bdf8',
  Shopping: '#a78bfa',
  Entertainment: '#fb7185',
  Health: '#34d399',
  default: PRIMARY
}

const Expenses = () => {
  const { category } = useLocalSearchParams()
  const router = useRouter()
  const [cardInfo, setCardInfo] = useState<any>(null)

  useFocusEffect(
    
    useCallback(() => {
      console.log('category', category)
      const loadCard = async () => {
        const data = await SecureStore.getItemAsync('card')
        if (data) setCardInfo(JSON.parse(data))
      }
      loadCard()

      if (!category) {
        router.setParams({ category: undefined });
      }

    }, [category])
  )

  const expenses = cardInfo?.expenses ?? []

  const expenseItems = useMemo(() => {
    return category
      ? expenses.filter((item: any) => item.category === category)
      : expenses
  }, [expenses, category])

  const total = useMemo(() => {
    return expenseItems.reduce(
      (sum: number, item: any) => sum + Number(item.amount || 0),
      0
    )
  }, [expenseItems])

  return (
    <View className="flex-1">

      {/* HEADER */}
      <View
        style={{ backgroundColor: PRIMARY }}
        className="pt-16 pb-10 px-5 rounded-b-[40px]"
      >

        <Text className="text-white text-3xl font-extrabold">
          {category || 'All Expenses'}
        </Text>

        <Text className="text-white/70 mt-1">
          Your spending overview
        </Text>

        {/* TOTAL CARD */}
        <View className="mt-6 bg-white/10 border border-white/20 p-5 rounded-2xl">

          <Text className="text-white/70 text-sm">
            Total spent
          </Text>

          <Text className="text-white text-4xl font-extrabold mt-1">
            ${total.toFixed(2)}
          </Text>

        </View>

      </View>

      {/* LIST */}
      <FlashList
        data={expenseItems}
        estimatedItemSize={90}
        contentContainerStyle={{ padding: 16 }}
        keyExtractor={(item, index) => index.toString()}

        renderItem={({ item }: any) => {
          const color = categoryColors[item.category] || PRIMARY

          return (
            <View className="bg-white rounded-2xl p-4 mb-3 flex-row items-center justify-between shadow-sm border border-zinc-100">

              {/* LEFT */}
              <View className="flex-row items-center flex-1">

                <View
                  style={{ backgroundColor: color + '20' }}
                  className="w-12 h-12 rounded-full items-center justify-center"
                >
                  <Ionicons name="wallet-outline" size={22} color={color} />
                </View>

                <View className="ml-3 flex-1">

                  <Text className="text-base font-bold text-zinc-900">
                    {item.name}
                  </Text>

                  <View
                    style={{ backgroundColor: PRIMARY }}
                    className="px-2 py-1 rounded-full mt-1 self-start"
                  >
                    <Text className="text-white text-[10px] font-semibold">
                      {item.category}
                    </Text>
                  </View>

                </View>

              </View>

              {/* RIGHT */}
              <Text
                className="text-lg font-extrabold"
                style={{ color: PRIMARY }}
              >
                -${item.amount}
              </Text>

            </View>
          )
        }}

        ListEmptyComponent={() => (
          <View className="items-center mt-40">

            <Ionicons
              name="wallet-outline"
              size={90}
              color={PRIMARY}
            />

            <Text className="text-xl font-bold mt-4 text-zinc-800">
              No expenses yet
            </Text>

            <Text className="text-zinc-500 text-center mt-2 px-10">
              Start tracking your expenses to see insights here.
            </Text>

          </View>
        )}
      />

    </View>
  )
}

export default Expenses