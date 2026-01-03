import React from 'react';
import { Text as RNText, TextStyle, StyleSheet, TextProps } from 'react-native';
import { useTranslation } from 'react-i18next';
import { typography } from '../theme/typography';
import { colors } from '../theme/colors';

interface CustomTextProps extends TextProps {
    variant?: keyof typeof typography;
    color?: string;
    tx?: string; // Localization key
    txOptions?: object;
    children?: React.ReactNode;
    align?: 'auto' | 'left' | 'right' | 'center' | 'justify';
}

export const Text: React.FC<CustomTextProps> = ({
    variant = 'body',
    color = colors.text.primary,
    tx,
    txOptions,
    children,
    style,
    align,
    ...props
}) => {
    const { t } = useTranslation();
    const content = tx ? t(tx, txOptions) : children;

    const textStyle: TextStyle = {
        ...typography[variant],
        color,
        textAlign: align || (tx ? 'auto' : undefined), // Auto handles RTL/LTR based on language
    };

    return (
        <RNText style={[textStyle, style]} {...props}>
            {content}
        </RNText>
    );
};
