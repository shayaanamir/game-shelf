import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useSelector } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
    const games = useSelector((state) => state.games.games);
    const recentGames = games.slice(-3).reverse();

    return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
            {/* Hero */}
            <View style={styles.hero}>
                <Text style={styles.heroLabel}>WELCOME TO</Text>
                <Text style={styles.heroTitle}>Game Shelf</Text>
                <Text style={styles.heroSubtitle}>Your personal video game library</Text>
                <View style={styles.heroDivider} />
            </View>

            {/* Quick Actions */}
            <Text style={styles.sectionTitle}>QUICK ACTIONS</Text>
            <View style={styles.actionRow}>
                <Pressable
                    style={({ pressed }) => [styles.actionCard, pressed && styles.pressed]}
                    onPress={() => navigation.navigate('Browse')}
                >
                    <Text style={styles.actionIcon}><Ionicons name="search" size={32} color="white" /></Text>
                    <Text style={styles.actionTitle}>Browse</Text>
                    <Text style={styles.actionDesc}>Find new games</Text>
                </Pressable>

                <Pressable
                    style={({ pressed }) => [styles.actionCard, pressed && styles.pressed]}
                    onPress={() => navigation.navigate('MyList')}
                >
                    <Text style={styles.actionIcon}><Ionicons name="list" size={32} color="white" /></Text>
                    <Text style={styles.actionTitle}>My List</Text>
                    <Text style={styles.actionDesc}>Manage your library</Text>
                </Pressable>
            </View>

            {/* Recent Games */}
            {recentGames.length > 0 && (
                <>
                    <Text style={styles.sectionTitle}>RECENTLY ADDED</Text>
                    <View style={styles.recentContainer}>
                        {recentGames.map((game) => (
                            <View key={game.id} style={styles.recentItem}>
                                <View style={styles.recentDot} />
                                <Text style={styles.recentTitle} numberOfLines={1}>{game.text}</Text>
                                <Text style={styles.recentStatus}>{game.status}</Text>
                            </View>
                        ))}
                    </View>
                </>
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#121212',
    },
    content: {
        padding: 20,
        paddingBottom: 40,
    },
    hero: {
        marginBottom: 36,
        paddingTop: 16,
    },
    heroLabel: {
        color: '#b30000',
        fontSize: 11,
        fontWeight: '700',
        letterSpacing: 2,
        marginBottom: 4,
    },
    heroTitle: {
        color: '#ffffff',
        fontSize: 42,
        fontWeight: '900',
        letterSpacing: -1,
        lineHeight: 48,
    },
    heroSubtitle: {
        color: '#888888',
        fontSize: 15,
        marginTop: 6,
    },
    heroDivider: {
        width: 48,
        height: 3,
        backgroundColor: '#b30000',
        borderRadius: 2,
        marginTop: 16,
    },
    sectionTitle: {
        color: '#888888',
        fontSize: 11,
        fontWeight: '700',
        letterSpacing: 1.5,
        marginBottom: 12,
    },
    actionRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 32,
    },
    actionCard: {
        flex: 1,
        backgroundColor: '#1a1a1a',
        borderRadius: 14,
        padding: 20,
        borderWidth: 1,
        borderColor: '#2a2a2a',
        alignItems: 'center',
    },
    pressed: {
        opacity: 0.75,
    },
    actionIcon: {
        fontSize: 32,
        marginBottom: 10,
    },
    actionTitle: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '700',
        marginBottom: 4,
    },
    actionDesc: {
        color: '#888888',
        fontSize: 12,
    },
    recentContainer: {
        backgroundColor: '#1a1a1a',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#2a2a2a',
        overflow: 'hidden',
    },
    recentItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: '#262626',
    },
    recentDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#b30000',
        marginRight: 12,
    },
    recentTitle: {
        flex: 1,
        color: '#ffffff',
        fontSize: 14,
        fontWeight: '600',
    },
    recentStatus: {
        color: '#888888',
        fontSize: 12,
    },
});
