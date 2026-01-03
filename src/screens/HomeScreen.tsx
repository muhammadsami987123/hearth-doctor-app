import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { Text } from '../components/Text';
import { Input } from '../components/Input';
import { Card } from '../components/Card';
import { colors } from '../theme/colors';
import { Search, MapPin, User, Stethoscope, Activity, Eye, Brain } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { logoutUser, getUserProfile } from '../services/api';

const CATEGORIES = [
    { id: '1', name: 'General', icon: Stethoscope, color: '#007AFF' },
    { id: '2', name: 'Cardiology', icon: Activity, color: '#FF3B30' },
    { id: '3', name: 'Neurology', icon: Brain, color: '#5856D6' },
    { id: '4', name: 'Ophthalmology', icon: Eye, color: '#FF9500' },
];

interface HomeScreenProps {
    navigation: any;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
    const { t } = useTranslation();
    const [search, setSearch] = useState('');
    const [userName, setUserName] = useState('User');

    const onCheckPress = () => navigation.navigate('SymptomChecker');
    const onDoctorDetails = (doctor: any) => navigation.navigate('DoctorDetail', { doctor });

    const handleLogout = async () => {
        try {
            await logoutUser();
        } catch (e) {
            console.error(e);
        }
    };

    // Load user profile on mount
    React.useEffect(() => {
        const loadUserProfile = async () => {
            const profile = await getUserProfile();
            if (profile?.fullName) {
                setUserName(profile.fullName);
            }
        };
        loadUserProfile();
    }, []);

    return (
        <View style={styles.container}>
            {/* Background Decor */}
            <View style={styles.headerBaground} />

            <SafeAreaView style={styles.safeArea}>
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                    <View style={styles.header}>
                        <View>
                            <Text variant="body" color={colors.text.muted} tx="welcome" />
                            <Text variant="h1" style={styles.userName}>Hello, {userName}</Text>
                        </View>
                        <TouchableOpacity style={styles.profileCircle} onPress={handleLogout}>
                            <User size={24} color={colors.primary} />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.searchSection}>
                        <Card variant="elevated" style={styles.searchCard}>
                            <Input
                                value={search}
                                onChangeText={setSearch}
                                txPlaceholder="symptomPlaceholder"
                                icon={<Search size={22} color={colors.primary} />}
                                style={styles.searchInput}
                            />
                            <View style={styles.locationRow}>
                                <MapPin size={14} color={colors.text.muted} />
                                <Text variant="caption" color={colors.text.muted} style={{ marginLeft: 4 }}>
                                    Islamabad, Pakistan
                                </Text>
                            </View>
                        </Card>
                    </View>

                    <View style={styles.section}>
                        <Text variant="h2" tx="specialties" style={styles.sectionTitle} />
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryList}>
                            {CATEGORIES.map((cat) => (
                                <TouchableOpacity key={cat.id} style={styles.catItem}>
                                    <View style={[styles.catIcon, { backgroundColor: cat.color + '12' }]}>
                                        <cat.icon size={26} color={cat.color} />
                                    </View>
                                    <Text variant="caption" style={styles.catName}>{cat.name}</Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </View>

                    <View style={styles.checkerSection}>
                        <Card style={styles.checkerCard}>
                            <View style={styles.checkerContent}>
                                <View style={styles.checkerText}>
                                    <Text variant="h3" color={colors.text.inverse}>Symptom Checker</Text>
                                    <Text variant="caption" color={colors.text.inverse} style={{ opacity: 0.8 }}>
                                        Identify the right specialist in seconds.
                                    </Text>
                                </View>
                                <TouchableOpacity style={styles.checkerBtn} onPress={onCheckPress}>
                                    <Text variant="caption" color={colors.primary} style={{ fontWeight: '700' }}>CHECK</Text>
                                </TouchableOpacity>
                            </View>
                        </Card>
                    </View>

                    <View style={styles.section}>
                        <View style={styles.sectionHeader}>
                            <Text variant="h2" tx="recommendedDoctors" />
                            <TouchableOpacity>
                                <Text variant="caption" color={colors.primary} style={{ fontWeight: '600' }}>See All</Text>
                            </TouchableOpacity>
                        </View>

                        <Card style={styles.doctorCard} onPress={() => onDoctorDetails({ id: '1', name: 'Dr. Ahmed Khan', specialty: 'Cardiology', rating: 4.8, experience: 12 })}>
                            <View style={styles.doctorInfo}>
                                <View style={styles.avatarContainer}>
                                    <View style={styles.avatarPlaceholder} />
                                    <View style={styles.onlineBadge} />
                                </View>
                                <View style={styles.details}>
                                    <View style={styles.nameRow}>
                                        <Text variant="h3">Dr. Ahmed Khan</Text>
                                        <View style={styles.verifiedBadge}>
                                            <Stethoscope size={10} color={colors.success} />
                                        </View>
                                    </View>
                                    <Text variant="caption" color={colors.text.muted}>Cardiologist • 12+ Years Exp</Text>
                                    <View style={styles.statsRow}>
                                        <View style={styles.stat}>
                                            <Text variant="caption" style={{ fontWeight: '700' }}>★ 4.8</Text>
                                        </View>
                                        <View style={styles.statDot} />
                                        <Text variant="caption" color={colors.text.muted}>1.2k Reviews</Text>
                                    </View>
                                </View>
                            </View>
                        </Card>

                        <Card style={styles.doctorCard} onPress={() => onDoctorDetails({ id: '2', name: 'Dr. Sara Malik', specialty: 'General Physician', rating: 4.5, experience: 5 })}>
                            <View style={styles.doctorInfo}>
                                <View style={styles.avatarContainer}>
                                    <View style={[styles.avatarPlaceholder, { backgroundColor: colors.teal + '20' }]} />
                                </View>
                                <View style={styles.details}>
                                    <View style={styles.nameRow}>
                                        <Text variant="h3">Dr. Sara Malik</Text>
                                    </View>
                                    <Text variant="caption" color={colors.text.muted}>General Physician • 5 Years Exp</Text>
                                    <View style={styles.statsRow}>
                                        <View style={styles.stat}>
                                            <Text variant="caption" style={{ fontWeight: '700' }}>★ 4.5</Text>
                                        </View>
                                        <View style={styles.statDot} />
                                        <Text variant="caption" color={colors.text.muted}>850 Reviews</Text>
                                    </View>
                                </View>
                            </View>
                        </Card>
                    </View>
                </ScrollView>
            </SafeAreaView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    headerBaground: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 250,
        backgroundColor: colors.primary + '08',
        borderBottomLeftRadius: 40,
        borderBottomRightRadius: 40,
    },
    safeArea: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 40,
    },
    header: {
        padding: 24,
        paddingTop: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    userName: {
        fontSize: 24,
        fontWeight: '800',
    },
    profileCircle: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 4,
    },
    searchSection: {
        paddingHorizontal: 24,
        marginTop: 10,
        marginBottom: 30,
    },
    searchCard: {
        padding: 16,
        borderRadius: 24,
    },
    searchInput: {
        marginBottom: 0,
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 12,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: colors.border + '50',
    },
    section: {
        marginBottom: 32,
    },
    sectionTitle: {
        paddingHorizontal: 24,
        marginBottom: 16,
        fontSize: 20,
        fontWeight: '700',
    },
    sectionHeader: {
        paddingHorizontal: 24,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    categoryList: {
        paddingLeft: 24,
    },
    catItem: {
        alignItems: 'center',
        marginRight: 24,
    },
    catIcon: {
        width: 68,
        height: 68,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    catName: {
        fontWeight: '600',
        color: colors.text.primary,
    },
    checkerSection: {
        paddingHorizontal: 24,
        marginBottom: 32,
    },
    checkerCard: {
        backgroundColor: colors.primary,
        padding: 24,
        borderRadius: 28,
    },
    checkerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    checkerText: {
        flex: 1,
    },
    checkerBtn: {
        backgroundColor: colors.surface,
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 14,
    },
    doctorCard: {
        marginHorizontal: 24,
        marginBottom: 16,
        padding: 16,
    },
    doctorInfo: {
        flexDirection: 'row',
    },
    avatarContainer: {
        position: 'relative',
        marginRight: 16,
    },
    avatarPlaceholder: {
        width: 74,
        height: 74,
        borderRadius: 20,
        backgroundColor: colors.primary + '15',
    },
    onlineBadge: {
        position: 'absolute',
        bottom: -2,
        right: -2,
        width: 14,
        height: 14,
        borderRadius: 7,
        backgroundColor: colors.success,
        borderWidth: 2,
        borderColor: colors.surface,
    },
    details: {
        flex: 1,
        justifyContent: 'center',
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginBottom: 4,
    },
    verifiedBadge: {
        backgroundColor: colors.success + '15',
        padding: 4,
        borderRadius: 6,
    },
    statsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
    },
    statDot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: colors.text.muted,
        marginHorizontal: 8,
        opacity: 0.3,
    },
    stat: {
        backgroundColor: colors.warning + '15',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 6,
    },
});
