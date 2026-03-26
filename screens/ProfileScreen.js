import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useSelector } from 'react-redux';
import { useContext } from 'react';
import { FavoritesContext } from '../store/context/favorites-context';

export default function ProfileScreen({ navigation }) {
    const games = useSelector((state) => state.games.games);
    const favoriteGamesCtx = useContext(FavoritesContext);

    const totalGames = games.length;
    const completedGames = games.filter((g) => g.status === 'Completed').length;
    const playingGames = games.filter((g) => g.status === 'Playing').length;
    const totalFavorites = favoriteGamesCtx.ids.length;

    return (
        <View style={styles.container}>
            {/* Avatar */}
            <View style={styles.avatar}>
                <Text style={styles.avatarText}>🎮</Text>
            </View>
            <Text style={styles.username}>Shayaan</Text>
            <Text style={styles.subtitle}>Game Shelf Member</Text>

            {/* Stats Row */}
            <View style={styles.statsRow}>
                <View style={styles.statCard}>
                    <Text style={styles.statValue}>{totalGames}</Text>
                    <Text style={styles.statLabel}>Library</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statCard}>
                    <Text style={styles.statValue}>{playingGames}</Text>
                    <Text style={styles.statLabel}>Playing</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statCard}>
                    <Text style={styles.statValue}>{completedGames}</Text>
                    <Text style={styles.statLabel}>Completed</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statCard}>
                    <Text style={styles.statValue}>{totalFavorites}</Text>
                    <Text style={styles.statLabel}>Favorites</Text>
                </View>
            </View>

            {/* Favorites Button */}
            <Pressable
                style={({ pressed }) => [styles.favBtn, pressed && styles.pressed]}
                onPress={() => navigation.navigate('Favorites')}
            >
                <Text style={styles.favBtnText}>★  View Favorites</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#121212',
        alignItems: 'center',
        padding: 28,
        paddingTop: 60,
    },
    avatar: {
        width: 90,
        height: 90,
        borderRadius: 45,
        backgroundColor: '#1a1a1a',
        borderWidth: 3,
        borderColor: '#b30000',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    avatarText: {
        fontSize: 40,
    },
    username: {
        fontSize: 24,
        fontWeight: '800',
        color: '#ffffff',
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 13,
        color: '#888888',
        marginBottom: 36,
    },
    statsRow: {
        flexDirection: 'row',
        backgroundColor: '#1a1a1a',
        borderRadius: 14,
        borderWidth: 1,
        borderColor: '#2a2a2a',
        paddingVertical: 18,
        width: '100%',
        marginBottom: 28,
    },
    statCard: {
        flex: 1,
        alignItems: 'center',
    },
    statValue: {
        fontSize: 22,
        fontWeight: '800',
        color: '#ffffff',
    },
    statLabel: {
        fontSize: 11,
        color: '#888888',
        marginTop: 2,
        fontWeight: '600',
    },
    statDivider: {
        width: 1,
        backgroundColor: '#2a2a2a',
    },
    favBtn: {
        width: '100%',
        backgroundColor: '#b30000',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    favBtnText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '700',
    },
    pressed: {
        opacity: 0.8,
    },
});
