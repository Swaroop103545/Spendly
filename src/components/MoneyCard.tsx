import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { theme } from '../theme';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type MoneyCardProps = {
  balance: number;
  income: number;
  expense: number;
  navigation: NativeStackNavigationProp<RootStackParamList, 'TransactionScreen'>;
};
const MoneyCard = ({ balance, income, expense, onpress }: any) => {
  const [isVisible, setIsVisible] = useState(false);
  const [balanceValue, setBalanceValue] = useState(balance.toLocaleString());
  const [incomeValue, setIncomeValue] = useState(income.toLocaleString());
  const [expenseValue, setExpenseValue] = useState(expense.toLocaleString());

  const formatValue = (val: number | string) => {
    return isVisible ? val.toLocaleString() : ' ••••••';
  };

  return (
    <TouchableOpacity onPress={onpress} style={styles.card}>
      <View style={styles.topSection}>
        <View>
          <Text style={styles.label}>Net Worth</Text>
          <View style={styles.amountRow}>
            <Text style={styles.currency}>$</Text>
            <Text style={styles.balanceText}>{formatValue(balanceValue)}</Text>
            <TouchableOpacity onPress={() => {
              setIsVisible(!isVisible);
            }}>
              <Ionicons name={isVisible ? "eye-outline" : "eye-off-outline"} size={24} color={theme.colors.lightText} style={styles.arrowIcon} />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.trendIcon}>
          <Text style={styles.trendText}>+2.4%</Text>
        </View>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Inflow</Text>
          <Text style={styles.incomeValue}>${formatValue(incomeValue)}</Text>
        </View>

        <View style={styles.innerDivider} />

        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Outflow</Text>
          <Text style={styles.expenseValue}>${formatValue(expenseValue)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: 10,
    padding: 20,
    width: Dimensions.get('window').width - 32,
    alignSelf: 'center',
    overflow: 'hidden',
  },
  topSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  label: {
    color: theme.colors.lightText,
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 4,
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  currency: {
    color: theme.colors.text,
    fontSize: 20,
    fontWeight: '700',
    marginRight: 2,
  },
  balanceText: {
    color: theme.colors.text,
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -1,
  },
  trendIcon: {
    backgroundColor: '#1E293B',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  trendText: {
    color: theme.colors.green,
    fontSize: 12,
    fontWeight: '700',
  },
  statsContainer: {
    backgroundColor: theme.colors.background,
    flexDirection: 'row',
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  statBox: {
    flex: 1,
  },
  innerDivider: {
    width: 1,
    height: 20,
    backgroundColor: theme.colors.border,
    marginHorizontal: 12,
  },
  statLabel: {
    color: theme.colors.lightText,
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  incomeValue: {
    color: theme.colors.text,
    fontSize: 15,
    fontWeight: '600',
  },
  expenseValue: {
    color: theme.colors.text,
    fontSize: 15,
    fontWeight: '600',
  },
  arrowIcon: {
    marginLeft: 4,
  },
});

export default MoneyCard;