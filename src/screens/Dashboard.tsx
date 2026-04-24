import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RootStackParamList } from '../navigation/AppNavigator';
import { theme } from '../theme';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { CalendarStrip } from '../components/CalendarStrip';
import { BottomNavBar } from '../components/BottomNavBar';
import { StreakCard } from '../components';
import { Ionicons } from '@expo/vector-icons';
import MoneyCard from '../components/MoneyCard';

type DashboardNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Dashboard'>;

export const Dashboard = () => {
  const navigation = useNavigation<DashboardNavigationProp>();

  // 1. Add state to toggle the view
  const [showBottles, setShowBottles] = React.useState(false);

  // Constants
  const GLASS_SIZE = 250;
  const BOTTLE_SIZE = 500;
  const currentWater = 1000; // Example value

  // 2. Calculate both values
  const glasses = Math.floor(currentWater / GLASS_SIZE);
  const bottles = Math.floor(currentWater / BOTTLE_SIZE);

  // 3. Set up the 5-second timer
  useEffect(() => {
    const interval = setInterval(() => {
      setShowBottles((prev) => !prev);
    }, 5000);

    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  // 4. Determine what to display based on the toggle state
  const displayAmount = showBottles ? bottles : glasses;
  const displayUnit = showBottles
    ? (bottles === 1 ? 'BOTTLE' : 'BOTTLES')
    : (glasses === 1 ? 'GLASS' : 'GLASSES');

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.profileSection}>
          <Image
            source={{ uri: 'https://randomuser.me/api/portraits/women/44.jpg' }}
            style={styles.profilePic}
          />
          <View>
            <Text style={styles.greeting}>Good Morning</Text>
            <Text style={styles.name}>Selina</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.bellButton}>
          <Feather name="bell" size={24} color={theme.colors.black} />
          <View style={styles.badge} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <CalendarStrip />
        <View style={styles.streakContainer}>
          <Text onPress={() => navigation.navigate('Tasks', { priority: 'all' })} style={styles.pendingTasksText}>YOU HAVE <Text style={styles.pendingTasksTextBold}>5 TASKS</Text> PENDING TODAY</Text>
          <View style={styles.streakRow}>
            <StreakCard title="High" value="5" widthSize="third" bgColor={theme.colors.primary} icon={<MaterialCommunityIcons name="battery-high" size={32} color={theme.colors.black} onPress={() => navigation.navigate('Tasks', { priority: 'high' })} />} />
            <StreakCard title="Medium" value="12" widthSize="third" bgColor={theme.colors.yellow} icon={<MaterialCommunityIcons name="battery-medium" size={32} color={theme.colors.black} onPress={() => navigation.navigate('Tasks', { priority: 'medium' })} />} />
            <StreakCard title="Low" value="8" widthSize="third" bgColor={theme.colors.green} icon={<MaterialCommunityIcons name="battery-low" size={32} color={theme.colors.black} onPress={() => navigation.navigate('Tasks', { priority: 'low' })} />} />
          </View>
        </View>

        <View style={styles.streakContainer}>
          <View style={{}}>
            <MoneyCard balance={1000} income={1000} expense={1000} onpress={() => navigation.navigate('TransactionScreen')} />
          </View>
        </View>

        <View style={styles.streakContainer}>
          <Text
            onPress={() => navigation.navigate('HydroWarriorScreen')}
            style={styles.pendingTasksText}
          >
            YOU DRANK <Text style={styles.pendingTasksTextBold}>
              {displayAmount} {displayUnit}
            </Text> OF WATER
          </Text>
          {/* <Text onPress={() => navigation.navigate('HydroWarriorScreen')} style={styles.pendingTasksText}>YOU DRANK <Text style={styles.pendingTasksTextBold}>8 GLASSES</Text> OF WATER</Text> */}
          <View style={styles.streakRow}>
            <StreakCard title="Daily Goal" value="100%" progress={100} widthSize="full" bgColor={theme.colors.card} navButton={() => navigation.navigate('HydroWarriorScreen')} icon={<MaterialCommunityIcons name="cup-water" size={32} color={theme.colors.black} />} />
          </View>
        </View>


        {/* <View style={styles.streakContainer}>
          <Text onPress={() => navigation.navigate('HydroWarriorScreen')} style={styles.pendingTasksText}>YOU DRANK <Text style={styles.pendingTasksTextBold}>8 GLASSES</Text> OF WATER</Text>
          <View style={styles.streakRow}>
            <StreakCard title="Daily Goal" value="100%" progress={100} widthSize="full" bgColor={theme.colors.card} navButton={() => navigation.navigate('HydroWarriorScreen')} icon={<MaterialCommunityIcons name="cup-water" size={32} color={theme.colors.black} />} />
          </View>
        </View> */}

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 10,
    marginBottom: 20,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profilePic: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: theme.colors.border,
    marginRight: 15,
  },
  greeting: {
    fontSize: 16,
    color: theme.colors.text,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  bellButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: theme.colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
  },
  badge: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: theme.colors.primary,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  streakContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  pendingTasksText: {
    fontSize: 30,
    fontWeight: '800',
    fontFamily: 'System',
    color: theme.colors.lightText,
    marginBottom: 15,
  },
  streakRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  todoTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 20,
  },
  todoList: {
    backgroundColor: theme.colors.card,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: theme.colors.border,
    padding: 10,
    marginBottom: 12,
  },
  pendingTasksTextBold: {
    fontSize: 30,
    fontWeight: '800',
    color: theme.colors.primary,
    fontFamily: 'System',
  },
});