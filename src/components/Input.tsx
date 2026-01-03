import React from 'react';
import { View, TextInput, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { colors } from '../theme/colors';
import { Text } from './Text';
import { useTranslation } from 'react-i18next';

interface InputProps {
    label?: string;
    txLabel?: string;
    placeholder?: string;
    txPlaceholder?: string;
    value: string;
    onChangeText: (text: string) => void;
    icon?: React.ReactNode;
    secureTextEntry?: boolean;
    style?: ViewStyle;
    inputStyle?: TextStyle;
    error?: string;
}

export const Input: React.FC<InputProps> = ({
    label,
    txLabel,
    placeholder,
    txPlaceholder,
    value,
    onChangeText,
    icon,
    secureTextEntry,
    style,
    inputStyle,
    error,
}) => {
    const { t } = useTranslation();

    const displayPlaceholder = txPlaceholder ? t(txPlaceholder) : placeholder;
    const displayLabel = txLabel ? t(txLabel) : label;

    return (
        <View style={[styles.container, style]}>
            {displayLabel && (
                <Text variant="caption" color={colors.text.secondary} style={styles.label}>
                    {displayLabel}
                </Text>
            )}
            <View style={[
                styles.inputWrapper,
                error ? styles.inputError : null
            ]}>
                {icon && <View style={styles.iconWrapper}>{icon}</View>}
                <TextInput
                    style={[styles.input, inputStyle]}
                    placeholder={displayPlaceholder}
                    placeholderTextColor={colors.text.secondary}
                    value={value}
                    onChangeText={onChangeText}
                    secureTextEntry={secureTextEntry}
                />
            </View>
            {error && (
                <Text variant="caption" color={colors.error} style={styles.errorText}>
                    {error}
                </Text>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 20,
        width: '100%',
    },
    label: {
        marginBottom: 8,
        marginLeft: 6,
        fontWeight: '600',
        letterSpacing: 0.5,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        borderRadius: 20,
        borderWidth: 1.5,
        borderColor: colors.border,
        paddingHorizontal: 16,
        minHeight: 58,
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.03,
        shadowRadius: 10,
        elevation: 1,
    },
    inputError: {
        borderColor: colors.error,
    },
    iconWrapper: {
        marginRight: 12,
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: colors.text.primary,
        paddingVertical: 12,
    },
    errorText: {
        marginTop: 6,
        marginLeft: 6,
    },
});
