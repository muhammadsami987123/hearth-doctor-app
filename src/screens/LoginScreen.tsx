import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Text } from '../components/Text';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { colors } from '../theme/colors';
import { Mail, Lock, ChevronLeft, Github, Chrome as Google } from 'lucide-react-native';

import { loginUser } from '../services/api';

interface LoginScreenProps {
    navigation: any;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = async () => {
        try {
            setLoading(true);
            setError('');
            await loginUser(email, password);
            // Navigation is handled by the auth listener in AppNavigator
        } catch (err: any) {
            setError('Invalid email or password');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.backgroundBlob} />

            <SafeAreaView style={styles.safeArea}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={{ flex: 1 }}
                >
                    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                            <ChevronLeft size={24} color={colors.text.primary} />
                        </TouchableOpacity>

                        <View style={styles.headerSection}>
                            <Text variant="h1" style={styles.title}>Welcome Back</Text>
                            <Text variant="body" color={colors.text.secondary}>Sign in to access your health dashboard</Text>
                        </View>

                        <View style={styles.form}>
                            <Input
                                label="Email Address"
                                value={email}
                                onChangeText={setEmail}
                                placeholder="example@mail.com"
                                icon={<Mail size={20} color={colors.text.muted} />}
                            />
                            <Input
                                label="Password"
                                value={password}
                                onChangeText={setPassword}
                                placeholder="••••••••"
                                secureTextEntry
                                icon={<Lock size={20} color={colors.text.muted} />}
                            />

                            {error ? <Text variant="caption" color={colors.error} style={{ marginBottom: 10 }}>{error}</Text> : null}

                            <TouchableOpacity style={styles.forgotPass}>
                                <Text variant="caption" color={colors.primary} style={{ fontWeight: '600' }}>Forgot Password?</Text>
                            </TouchableOpacity>

                            <Button
                                title="Sign In"
                                onPress={handleLogin}
                                loading={loading}
                                style={styles.loginBtn}
                            />

                            <View style={styles.signupLinkRow}>
                                <Text variant="body" color={colors.text.secondary}>Don't have an account? </Text>
                                <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
                                    <Text variant="body" color={colors.primary} style={{ fontWeight: '700' }}>Sign Up</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        <View style={styles.dividerSection}>
                            <View style={styles.line} />
                            <Text variant="caption" color={colors.text.muted} style={styles.dividerText}>OR CONTINUE WITH</Text>
                            <View style={styles.line} />
                        </View>

                        <View style={styles.socialRow}>
                            <TouchableOpacity style={styles.socialBtn}>
                                <Google size={24} color="#EA4335" />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.socialBtn}>
                                <Github size={24} color="#181717" />
                            </TouchableOpacity>
                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    backgroundBlob: {
        position: 'absolute',
        top: -150,
        left: -100,
        width: 400,
        height: 400,
        borderRadius: 200,
        backgroundColor: colors.primary + '05',
    },
    safeArea: {
        flex: 1,
    },
    scrollContent: {
        padding: 24,
        paddingTop: 10,
        flexGrow: 1,
    },
    backButton: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 32,
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    headerSection: {
        marginBottom: 40,
    },
    title: {
        fontSize: 34,
        fontWeight: '800',
        marginBottom: 8,
    },
    form: {
        marginBottom: 32,
    },
    forgotPass: {
        alignSelf: 'flex-end',
        marginBottom: 24,
    },
    loginBtn: {
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 15,
        elevation: 8,
    },
    signupLinkRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 20,
        marginBottom: 10,
    },
    dividerSection: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
    },
    line: {
        flex: 1,
        height: 1,
        backgroundColor: colors.border,
    },
    dividerText: {
        marginHorizontal: 16,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    socialRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 16,
        marginBottom: 40,
    },
    socialBtn: {
        width: 60,
        height: 60,
        borderRadius: 18,
        backgroundColor: colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1.5,
        borderColor: colors.border,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 'auto',
        paddingBottom: 20,
    },
});
