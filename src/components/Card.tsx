import React from 'react';
import { View, StyleSheet, ViewStyle, Pressable } from 'react-native';
import { colors } from '../theme/colors';

interface CardProps {
    children: React.ReactNode;
    style?: ViewStyle;
    onPress?: () => void;
    variant?: 'elevated' | 'outline' | 'flat' | 'glass';
}

export const Card: React.FC<CardProps> = ({
    children,
    style,
    onPress,
    variant = 'elevated',
}) => {
    const CardContainer = onPress ? Pressable : View;

    return (
        <CardContainer
            onPress={onPress}
            style={[
                styles.base,
                styles[variant],
                style,
            ]}
        >
            {children}
        </CardContainer>
    );
};

const styles = StyleSheet.create({
    base: {
        borderRadius: 24, // Softer corners
        padding: 20,
        backgroundColor: colors.surface,
        overflow: 'hidden',
    },
    elevated: {
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.08,
        shadowRadius: 24,
        elevation: 8,
    },
    outline: {
        borderWidth: 1.5,
        borderColor: colors.border,
        backgroundColor: 'transparent',
    },
    flat: {
        backgroundColor: colors.anonymized,
    },
    glass: {
        backgroundColor: colors.glass,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.4)',
    }
});
