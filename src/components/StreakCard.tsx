import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { theme } from '../theme';

interface ProgressBarProps {
    progress: number;
}

const ProgressBar = ({ progress }: ProgressBarProps) => {
    return (
        <View style={styles.progressBar}>
            <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
        </View>
    );
};

export interface StreakCardProps {
    title: string;
    value?: string | number;
    progress?: number;
    icon?: React.ReactNode;
    widthSize?: 'full' | 'half' | 'third';
    bgColor?: string;
    navigation?: any;
    navButton?: () => void;
}

export const StreakCard = ({ title, value, progress, icon, widthSize = 'half', bgColor = theme.colors.card, navigation, navButton }: StreakCardProps) => {
    const getWidthStyle = () => {
        if (widthSize === 'full') return { width: '100%' as const };
        if (widthSize === 'third') return { width: '31%' as const };
        return { width: '48%' as const };
    };

    return (
        <TouchableOpacity style={[styles.container, getWidthStyle(), { backgroundColor: bgColor }]} onPress={navButton}>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

                <View style={styles.header}>
                    <Text style={styles.title}>{title}</Text>
                    <Text style={progress ? styles.titleValue : styles.value}>{value}</Text>
                </View>

                <View>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        {icon && <View style={styles.iconContainer}>{icon}</View>}
                    </View>
                </View>
            </View>
            {typeof progress === 'number' && <ProgressBar progress={progress} />}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: theme.colors.card,
        borderRadius: 16,
        borderWidth: 2,
        borderColor: theme.colors.border,
        padding: 10,
        marginBottom: 12,
    },
    header: {
        gap: 6
    },
    iconContainer: {
        marginRight: 8,
    },
    title: {
        fontSize: 12,
        fontWeight: '600',
        color: theme.colors.text,
        flex: 1,
    },
    value: {
        fontSize: 16,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    titleValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    progressBar: {
        width: '100%',
        height: 10,
        backgroundColor: theme.colors.border,
        borderRadius: 5,
        marginTop: 10,
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: theme.colors.primary,
        borderRadius: 5,
    },
});
