import React from 'react';
import { View, StyleSheet, TouchableOpacity, I18nManager } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Text } from './Text';
import { colors } from '../theme/colors';

export const LanguageToggle: React.FC = () => {
    const { i18n } = useTranslation();

    const changeLanguage = (lng: string) => {
        i18n.changeLanguage(lng);
        const isRTL = lng === 'ur';

        if (I18nManager.isRTL !== isRTL) {
            I18nManager.forceRTL(isRTL);
        }
    };

    const currentLng = i18n.language;

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={[
                    styles.button,
                    currentLng === 'en' && styles.activeButton,
                ]}
                onPress={() => changeLanguage('en')}
            >
                <Text
                    color={currentLng === 'en' ? colors.text.inverse : colors.text.primary}
                    fontWeight="600"
                >
                    English
                </Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={[
                    styles.button,
                    currentLng === 'ur' && styles.activeButton,
                ]}
                onPress={() => changeLanguage('ur')}
            >
                <Text
                    color={currentLng === 'ur' ? colors.text.inverse : colors.text.primary}
                    fontWeight="600"
                >
                    اردو
                </Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: colors.background,
        borderRadius: 12,
        padding: 4,
        width: '100%',
    },
    button: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: 8,
    },
    activeButton: {
        backgroundColor: colors.primary,
    },
});
