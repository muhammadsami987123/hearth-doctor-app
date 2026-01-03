import React from 'react';
import { View, StyleSheet, SafeAreaView, Image } from 'react-native';
import { Text } from '../components/Text';
import { Button } from '../components/Button';
import { LanguageToggle } from '../components/LanguageToggle';
import { colors } from '../theme/colors';
import { HeartPulse, Activity } from 'lucide-react-native';
import { Card } from '../components/Card';

export const OnboardingScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const onFinish = () => navigation.navigate('Login');
    return (
        <View style={styles.container}>
            <View style={styles.backgroundBlob1} />
            <View style={styles.backgroundBlob2} />

            <SafeAreaView style={styles.safeArea}>
                <View style={styles.content}>
                    <View style={styles.topSection}>
                        <View style={styles.iconContainer}>
                            <View style={styles.iconPulse} />
                            <View style={styles.iconCircle}>
                                <HeartPulse size={48} color={colors.primary} />
                            </View>
                        </View>
                        <Text variant="h1" tx="welcome" style={styles.title} />
                        <Text variant="body" tx="slogan" color={colors.text.secondary} align="center" style={styles.subtitle} />
                    </View>

                    <View style={styles.bottomSection}>
                        <Card variant="glass" style={styles.languageCard}>
                            <Text variant="caption" tx="selectLanguage" color={colors.text.secondary} style={styles.label} />
                            <LanguageToggle />
                        </Card>

                        <Button
                            tx="getStarted"
                            onPress={onFinish}
                            style={styles.button}
                        />

                        <View style={styles.privacyRow}>
                            <Activity size={12} color={colors.text.muted} />
                            <Text variant="caption" tx="privacyNote" color={colors.text.muted} style={styles.privacyText} />
                        </View>
                    </View>
                </View>
            </SafeAreaView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        overflow: 'hidden',
    },
    backgroundBlob1: {
        position: 'absolute',
        top: -100,
        right: -100,
        width: 300,
        height: 300,
        borderRadius: 150,
        backgroundColor: colors.primary + '10',
    },
    backgroundBlob2: {
        position: 'absolute',
        bottom: -50,
        left: -100,
        width: 350,
        height: 350,
        borderRadius: 175,
        backgroundColor: colors.teal + '05',
    },
    safeArea: {
        flex: 1,
    },
    content: {
        flex: 1,
        padding: 30,
        justifyContent: 'space-between',
    },
    topSection: {
        marginTop: 60,
        alignItems: 'center',
    },
    iconContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 40,
    },
    iconPulse: {
        position: 'absolute',
        width: 140,
        height: 140,
        borderRadius: 70,
        backgroundColor: colors.primary + '08',
    },
    iconCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 15 },
        shadowOpacity: 0.15,
        shadowRadius: 20,
        elevation: 12,
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
        textAlign: 'center',
        color: colors.text.primary,
        lineHeight: 40,
        marginBottom: 12,
    },
    subtitle: {
        paddingHorizontal: 20,
        lineHeight: 24,
    },
    bottomSection: {
        width: '100%',
        gap: 24,
    },
    languageCard: {
        padding: 16,
        borderRadius: 20,
    },
    label: {
        marginBottom: 12,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 1,
        textAlign: 'center',
    },
    button: {
        height: 60,
        borderRadius: 18,
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 15,
        elevation: 10,
    },
    privacyRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        marginBottom: 10,
    },
    privacyText: {
        textAlign: 'center',
    },
});
