import React from 'react';
import { TouchableOpacity, StyleSheet, ActivityIndicator, ViewStyle } from 'react-native';
import { Text } from './Text';
import { colors } from '../theme/colors';

interface ButtonProps {
    onPress: () => void;
    tx?: string;
    title?: string;
    variant?: 'primary' | 'secondary' | 'outline';
    loading?: boolean;
    disabled?: boolean;
    style?: ViewStyle;
}

export const Button: React.FC<ButtonProps> = ({
    onPress,
    tx,
    title,
    variant = 'primary',
    loading = false,
    disabled = false,
    style,
}) => {
    const isOutline = variant === 'outline';
    const isSecondary = variant === 'secondary';

    const backgroundColor = isOutline
        ? 'transparent'
        : isSecondary ? colors.secondary : colors.primary;

    const borderColor = isOutline ? colors.primary : 'transparent';
    const textColor = isOutline ? colors.primary : colors.text.inverse;

    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={disabled || loading}
            style={[
                styles.base,
                { backgroundColor, borderColor, borderWidth: isOutline ? 1 : 0 },
                disabled && styles.disabled,
                style,
            ]}
        >
            {loading ? (
                <ActivityIndicator color={textColor} />
            ) : (
                <Text
                    variant="button"
                    color={textColor}
                    tx={tx}
                >
                    {title}
                </Text>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    base: {
        height: 56, // Fixed height for consistency
        paddingHorizontal: 24,
        borderRadius: 18, // More modern
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 4,
    },
    disabled: {
        opacity: 0.5,
    },
});
