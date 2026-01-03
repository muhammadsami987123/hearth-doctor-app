import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import { OnboardingScreen } from '../screens/OnboardingScreen';
import { LoginScreen } from '../screens/LoginScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { SymptomCheckerScreen } from '../screens/SymptomCheckerScreen';
import { DoctorDetailScreen } from '../screens/DoctorDetailScreen';
import { SignupScreen } from '../screens/SignupScreen'; // Added import for SignupScreen
import { useAuth } from '../hooks/useAuth';
import { ActivityIndicator, View } from 'react-native';
import { colors } from '../theme/colors';

export type RootStackParamList = {
    Onboarding: undefined;
    Login: undefined;
    Signup: undefined; // Added Signup to RootStackParamList
    Home: undefined;
    SymptomChecker: undefined;
    DoctorDetail: { doctor: any };
};

const Stack = createStackNavigator<RootStackParamList>();

export const AppNavigator = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background }}>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                {!user ? (
                    <Stack.Group>
                        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
                        <Stack.Screen name="Login" component={LoginScreen} />
                        <Stack.Screen name="Signup" component={SignupScreen as any} />
                    </Stack.Group>
                ) : (
                    <Stack.Group>
                        <Stack.Screen name="Home" component={HomeScreen} />
                        <Stack.Screen name="SymptomChecker" component={SymptomCheckerScreen} />
                        <Stack.Screen name="DoctorDetail" component={DoctorDetailScreen as any} />
                    </Stack.Group>
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
};
