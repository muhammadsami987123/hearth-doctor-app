import React from 'react';
import { View, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Image, Platform } from 'react-native';
import { Text } from '../components/Text';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { colors } from '../theme/colors';
import { ChevronLeft, Star, Clock, MapPin, Award, Phone, Calendar } from 'lucide-react-native';

interface DoctorDetailScreenProps {
    doctor: any;
    onBack: () => void;
}

export const DoctorDetailScreen: React.FC<DoctorDetailScreenProps> = ({ doctor, onBack }) => {
    return (
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                {/* Header Header Image Background */}
                <View style={styles.headerBackground}>
                    <SafeAreaView>
                        <TouchableOpacity onPress={onBack} style={styles.backButton}>
                            <ChevronLeft size={24} color={colors.text.primary} />
                        </TouchableOpacity>
                    </SafeAreaView>
                </View>

                <View style={styles.content}>
                    <View style={styles.profileHeader}>
                        <View style={styles.avatarLarge} />
                        <View style={styles.nameSection}>
                            <Text variant="h1" style={styles.name}>{doctor.name || 'Dr. Ahmed Khan'}</Text>
                            <Text variant="body" color={colors.text.secondary}>{doctor.specialty || 'Cardiologist'}</Text>

                            <View style={styles.ratingRow}>
                                <Star size={16} color={colors.warning} fill={colors.warning} />
                                <Text variant="caption" style={styles.ratingText}>
                                    {doctor.rating || '4.8'} (1.2k Reviews)
                                </Text>
                            </View>
                        </View>
                    </View>

                    <View style={styles.statsBar}>
                        <View style={styles.statItem}>
                            <View style={[styles.statIcon, { backgroundColor: colors.primary + '10' }]}>
                                <Award size={20} color={colors.primary} />
                            </View>
                            <Text variant="caption" color={colors.text.muted}>Exp.</Text>
                            <Text variant="body" style={styles.statVal}>{doctor.experience || '12'}+ Yrs</Text>
                        </View>
                        <View style={styles.statItem}>
                            <View style={[styles.statIcon, { backgroundColor: colors.success + '10' }]}>
                                <Clock size={20} color={colors.success} />
                            </View>
                            <Text variant="caption" color={colors.text.muted}>Hours</Text>
                            <Text variant="body" style={styles.statVal}>9am-5pm</Text>
                        </View>
                        <View style={styles.statItem}>
                            <View style={[styles.statIcon, { backgroundColor: colors.teal + '10' }]}>
                                <Phone size={20} color={colors.teal} />
                            </View>
                            <Text variant="caption" color={colors.text.muted}>Consult</Text>
                            <Text variant="body" style={styles.statVal}>Video/Call</Text>
                        </View>
                    </View>

                    <View style={styles.section}>
                        <Text variant="h3" style={styles.sectionTitle}>About Doctor</Text>
                        <Text variant="body" color={colors.text.secondary} style={styles.aboutText}>
                            Dr. Ahmed is a top-rated cardiologist with over 12 years of experience. He specializes in heart health,
                            hypertension management, and preventative care. He has successfully treated thousands of patients
                            and is highly recommended by local health NGOs.
                        </Text>
                    </View>

                    <View style={styles.section}>
                        <Text variant="h3" style={styles.sectionTitle}>Location</Text>
                        <Card variant="outline" style={styles.locationCard}>
                            <View style={styles.locationInfo}>
                                <View style={styles.mapPinBg}>
                                    <MapPin size={24} color={colors.primary} />
                                </View>
                                <View style={{ flex: 1 }}>
                                    <Text variant="body" style={{ fontWeight: '700' }}>City Hospital, Blue Area</Text>
                                    <Text variant="caption" color={colors.text.secondary}>Plot 12, Main Jinnah Avenue, Islamabad</Text>
                                </View>
                            </View>
                        </Card>
                    </View>

                    <View style={styles.footerSpace} />
                </View>
            </ScrollView>

            {/* Booking Bar */}
            <View style={styles.bookingBar}>
                <View style={styles.priceSection}>
                    <Text variant="caption" color={colors.text.muted}>Consultation Fee</Text>
                    <Text variant="h2" color={colors.primary}>Rs. 2,500</Text>
                </View>
                <Button
                    tx="bookAppointment"
                    onPress={() => { }}
                    style={styles.bookBtn}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    scrollContent: {
        flexGrow: 1,
    },
    headerBackground: {
        height: 200,
        backgroundColor: colors.primary,
        borderBottomLeftRadius: 40,
        borderBottomRightRadius: 40,
    },
    backButton: {
        marginTop: 10,
        marginLeft: 20,
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        marginTop: -80,
        paddingHorizontal: 24,
    },
    profileHeader: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        marginBottom: 32,
    },
    avatarLarge: {
        width: 120,
        height: 120,
        borderRadius: 30,
        backgroundColor: colors.surface,
        borderWidth: 4,
        borderColor: colors.background,
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 15,
        elevation: 10,
    },
    nameSection: {
        flex: 1,
        marginLeft: 20,
        paddingBottom: 10,
    },
    name: {
        fontSize: 26,
        fontWeight: '800',
        marginBottom: 4,
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
    },
    ratingText: {
        marginLeft: 6,
        fontWeight: '600',
        color: colors.text.primary,
    },
    statsBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 32,
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: colors.surface,
        paddingVertical: 16,
        borderRadius: 20,
        marginHorizontal: 4,
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.03,
        shadowRadius: 10,
        elevation: 2,
    },
    statIcon: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    statVal: {
        fontWeight: '700',
        marginTop: 2,
    },
    section: {
        marginBottom: 32,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 16,
    },
    aboutText: {
        lineHeight: 24,
    },
    locationCard: {
        padding: 16,
    },
    locationInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    mapPinBg: {
        width: 50,
        height: 50,
        borderRadius: 15,
        backgroundColor: colors.primary + '10',
        justifyContent: 'center',
        alignItems: 'center',
    },
    footerSpace: {
        height: 120,
    },
    bookingBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: colors.surface,
        padding: 24,
        paddingBottom: Platform.OS === 'ios' ? 40 : 24,
        flexDirection: 'row',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: colors.border,
        gap: 20,
    },
    priceSection: {
        flex: 0.6,
    },
    bookBtn: {
        flex: 1,
    },
});
