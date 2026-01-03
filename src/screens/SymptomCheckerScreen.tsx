import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { Text } from '../components/Text';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { colors } from '../theme/colors';
import { ChevronLeft, Brain, Send, Activity, Info } from 'lucide-react-native';
import { matchSymptomsToSpecialty } from '../utils/matching';
import { fetchDoctors } from '../services/api';

interface SymptomCheckerScreenProps {
    navigation: any;
}

export const SymptomCheckerScreen: React.FC<SymptomCheckerScreenProps> = ({ navigation }) => {
    const onBack = () => navigation.goBack();
    const onDoctorSelect = (doctor: any) => navigation.navigate('DoctorDetail', { doctor });
    const [input, setInput] = useState('');
    const [results, setResults] = useState<any[]>([]);
    const [specialty, setSpecialty] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleCheck = async () => {
        if (!input.trim()) return;

        setLoading(true);
        try {
            const matchedSpecialty = matchSymptomsToSpecialty(input);
            setSpecialty(matchedSpecialty);

            const doctors = await fetchDoctors(matchedSpecialty);
            setResults(doctors);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.headerBaground} />

            <SafeAreaView style={styles.safeArea}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={onBack} style={styles.backButton}>
                        <ChevronLeft size={24} color={colors.text.primary} />
                    </TouchableOpacity>
                    <Text variant="h2" style={styles.headerTitle}>Symptom Checker</Text>
                </View>

                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    <Card style={styles.inputCard}>
                        <View style={styles.aiBadge}>
                            <Brain size={16} color={colors.primary} />
                            <Text variant="caption" color={colors.primary} style={styles.aiText}>AI MATCHING ENGINE</Text>
                        </View>

                        <Text variant="h3" style={styles.prompt}>Describe your symptoms</Text>
                        <Text variant="caption" color={colors.text.muted} style={styles.helper}>
                            For example: "I have a sharp pain in my chest and feel dizzy"
                        </Text>

                        <TextInput
                            style={styles.textInput}
                            placeholder="Start typing here..."
                            placeholderTextColor={colors.text.muted}
                            multiline
                            numberOfLines={4}
                            value={input}
                            onChangeText={setInput}
                        />

                        <Button
                            title="Analyze Symptoms"
                            onPress={handleCheck}
                            style={styles.checkBtn}
                        />
                    </Card>

                    <View style={styles.privacyNote}>
                        <Info size={14} color={colors.text.muted} />
                        <Text variant="caption" color={colors.text.muted}>
                            Your input is processed anonymizedly for specialty matching.
                        </Text>
                    </View>

                    {specialty && (
                        <View style={styles.resultsContainer}>
                            <View style={styles.specialtyMatch}>
                                <Text variant="body" color={colors.text.secondary}>Matched Specialty:</Text>
                                <View style={styles.specialtyBadge}>
                                    <Activity size={16} color={colors.primary} />
                                    <Text variant="body" style={styles.specialtyName}>{specialty}</Text>
                                </View>
                            </View>

                            <Text variant="h3" style={styles.resultsTitle}>Nearby Specialists</Text>

                            {results.length > 0 ? (
                                results.map((doc) => (
                                    <Card key={doc.id} onPress={() => onDoctorSelect(doc)} style={styles.doctorCard}>
                                        <View style={styles.doctorRow}>
                                            <View style={styles.avatar} />
                                            <View style={styles.details}>
                                                <Text variant="h3">{doc.name}</Text>
                                                <Text variant="caption" color={colors.text.muted}>{doc.specialty} • {doc.experience} Yrs Exp</Text>
                                                <View style={styles.stars}>
                                                    <Text variant="caption" style={{ fontWeight: '700' }}>★ {doc.rating}</Text>
                                                </View>
                                            </View>
                                            <View style={styles.goBtn}>
                                                <ChevronLeft size={20} color={colors.primary} style={{ transform: [{ rotate: '180deg' }] }} />
                                            </View>
                                        </View>
                                    </Card>
                                ))
                            ) : (
                                <Text variant="body" align="center" style={{ marginTop: 20 }}>
                                    No doctors found for this specialty in your area.
                                </Text>
                            )}
                        </View>
                    )}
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
        height: 180,
        backgroundColor: colors.primary + '08',
    },
    safeArea: {
        flex: 1,
    },
    header: {
        padding: 24,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    backButton: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: '800',
    },
    scrollContent: {
        padding: 24,
        paddingTop: 10,
    },
    inputCard: {
        padding: 24,
        borderRadius: 28,
    },
    aiBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginBottom: 20,
        backgroundColor: colors.primary + '10',
        alignSelf: 'flex-start',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    aiText: {
        fontWeight: '800',
        letterSpacing: 1,
    },
    prompt: {
        marginBottom: 4,
    },
    helper: {
        marginBottom: 20,
        lineHeight: 18,
    },
    textInput: {
        backgroundColor: colors.background,
        borderRadius: 16,
        padding: 16,
        height: 120,
        textAlignVertical: 'top',
        fontSize: 16,
        color: colors.text.primary,
        borderWidth: 1.5,
        borderColor: colors.border,
        marginBottom: 24,
    },
    checkBtn: {
        height: 56,
    },
    privacyNote: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        marginTop: 16,
    },
    resultsContainer: {
        marginTop: 40,
    },
    specialtyMatch: {
        alignItems: 'center',
        marginBottom: 32,
    },
    specialtyBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginTop: 12,
        backgroundColor: colors.surface,
        paddingHorizontal: 24,
        paddingVertical: 14,
        borderRadius: 20,
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 4,
    },
    specialtyName: {
        fontSize: 18,
        fontWeight: '800',
        color: colors.primary,
    },
    resultsTitle: {
        marginBottom: 20,
        paddingLeft: 4,
    },
    doctorCard: {
        marginBottom: 16,
        padding: 12,
    },
    doctorRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatar: {
        width: 54,
        height: 54,
        borderRadius: 16,
        backgroundColor: colors.primary + '15',
        marginRight: 16,
    },
    details: {
        flex: 1,
    },
    stars: {
        backgroundColor: colors.warning + '15',
        alignSelf: 'flex-start',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 6,
        marginTop: 4,
    },
    goBtn: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: colors.background,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
