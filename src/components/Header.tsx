import { View, Text } from 'react-native'
import React from 'react'
import { Ionicons } from '@expo/vector-icons'

const Header = () => {
  return (
    <>
      <View style={{ flexDirection: 'row', alignItems: 'center', padding: 16 }}>
        <View style={{ height: 50, width: 50, backgroundColor: 'red', borderRadius: 25, marginRight: 10 }} />
        <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Swaroop Prataparao</Text>
        <Ionicons name="notifications-outline" size={24} color="black" />
      </View>
    </>
  )
}

export default Header