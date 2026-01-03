import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Text } from '../components/Text';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { colors } from '../theme/colors';
import { Mail, Lock, ChevronLeft, User } from 'lucide-react-native';
import { registerUser } from '../services/api';

export const SignupScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSignup = async () => {
        if (!email || !password || !fullName) {
            setError('Please fill all fields');
            return;
        }
        try {
            setLoading(true);
            setError('');
            await registerUser(email, password, fullName);
            // Auth status listener will redirect to Home automatically
        } catch (err: any) {
            setError(err.message || 'Failed to create account');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <SafeAreaView style={styles.safeArea}>
                <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
                    <ScrollView contentContainerStyle={styles.scrollContent}>
                        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                            <ChevronLeft size={24} color={colors.text.primary} />
                        </TouchableOpacity>

                        <View style={styles.header}>
                            <Text variant="h1">Create Account</Text>
                            <Text variant="body" color={colors.text.secondary}>Join HealthLink to find verified doctors</Text>
                        </View>

                        <View style={styles.form}>
                            <Input
                                label="Full Name"
                                value={fullName}
                                onChangeText={setFullName}
                                placeholder="John Doe"
                                icon={<User size={20} color={colors.text.muted} />}
                            />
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

                            {error ? <Text variant="caption" color={colors.error} style={styles.errorText}>{error}</Text> : null}

                            <Button
                                title="Create Account"
                                onPress={handleSignup}
                                loading={loading}
                                style={styles.signupBtn}
                            />
                        </View>

                        <View style={styles.footer}>
                            <Text variant="body" color={colors.text.secondary}>Already have an account? </Text>
                            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                                <Text variant="body" color={colors.primary} style={{ fontWeight: '700' }}>Sign In</Text>
                            </TouchableOpacity>
                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    safeArea: { flex: 1 },
    scrollContent: { padding: 24 },
    backButton: {
        width: 44, height: 44, borderRadius: 12, backgroundColor: colors.surface,
        justifyContent: 'center', alignItems: 'center', marginBottom: 32,
        shadowColor: colors.shadow, shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05, shadowRadius: 5, elevation: 2,
    },
    header: { marginBottom: 32 },
    form: { marginBottom: 32 },
    errorText: { marginBottom: 12, textAlign: 'center' },
    signupBtn: {
        shadowColor: colors.primary, shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2, shadowRadius: 15, elevation: 8,
    },
    footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 20 },
});
