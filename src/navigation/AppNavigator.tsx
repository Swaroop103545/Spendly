// import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import { Dashboard, AddHabit, TaskList, TransactionScreen } from '../screens';

// export type RootStackParamList = {
//   Dashboard: undefined;
//   AddHabit: undefined;
//   Tasks: { priority?: 'all' | 'high' | 'medium' | 'low' };
//   TransactionScreen: undefined;
// };

// const Stack = createNativeStackNavigator<RootStackParamList>();

// export const AppNavigator = () => {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#f1e2e1' } }}>
//         <Stack.Screen name="Dashboard" component={Dashboard} />
//         <Stack.Screen name="AddHabit" component={AddHabit} />
//         <Stack.Screen name="Tasks" component={TaskList} />
//         <Stack.Screen name="TransactionScreen" component={TransactionScreen} />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// };


import React from 'react';
import { View, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Feather } from '@expo/vector-icons';
import { theme } from '../theme';

import { Dashboard, AddHabit, TaskList, TransactionScreen, Analytics, AIScreen, HydroWarriorScreen } from '../screens';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const CustomTabBar = ({ state, descriptors, navigation }: any) => {
  return (
    <View style={styles.container}>
      <View style={styles.navBar}>
        {state.routes.map((route: any, index: number) => {
          const isFocused = state.index === index;
          const onPress = () => {
            const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!isFocused && !event.defaultPrevented) navigation.navigate(route.name);
          };

          let iconName: any = 'home';
          if (route.name === 'Analytics') iconName = 'pie-chart';
          if (route.name === 'AI') iconName = 'cpu';

          return (
            <TouchableOpacity
              key={index}
              onPress={onPress}
              style={isFocused ? styles.activeTab : styles.tab}
            >
              <Feather 
                name={iconName} 
                size={22} 
                color={isFocused ? theme.colors.white : theme.colors.lightText} 
              />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const TabNavigator = () => (
  <Tab.Navigator 
    tabBar={(props) => <CustomTabBar {...props} />}
    screenOptions={{ headerShown: false }}
  >
    <Tab.Screen name="Dashboard" component={Dashboard} />
    <Tab.Screen name="Analytics" component={Analytics} />
    <Tab.Screen name="AI" component={AIScreen} />
  </Tab.Navigator>
);

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        screenOptions={{ 
          headerShown: false, 
          contentStyle: { backgroundColor: theme.colors.background } 
        }}
      >
        <Stack.Screen name="MainTabs" component={TabNavigator} />        
        <Stack.Screen name="AddHabit" component={AddHabit} />
        <Stack.Screen name="Tasks" component={TaskList} />
        <Stack.Screen name="TransactionScreen" component={TransactionScreen} />
        <Stack.Screen name="HydroWarriorScreen" component={HydroWarriorScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 30 : 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  navBar: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadii.round,
    height: 64,
    alignItems: 'center',
    paddingHorizontal: 8,
    marginRight: 15,
    borderWidth: 1,
    borderColor: theme.colors.border,
    shadowColor: theme.colors.black,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 5,
  },
  tab: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeTab: {
    flex: 1,
    backgroundColor: theme.colors.primary,
    height: 48,
    borderRadius: theme.borderRadii.round,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fab: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
});