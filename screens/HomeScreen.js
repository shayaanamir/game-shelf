import React, { useState, useEffect, useRef } from 'react';
import {
    View, Text, StyleSheet, Pressable,
    ScrollView, FlatList, ActivityIndicator, Animated
} from 'react-native';
import { Image } from 'expo-image';
import { useSelector } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import { fetchPopularGames } from '../services/igdbService';

const STATUS_COLORS = {
    Backlog: '#cccccc',
    Playing: '#ff6b6b',
    Completed: '#4caf50',
};

export default function HomeScreen({ navigation }) {
    const games = useSelector((state) => state.games.games);
    const recentGames = games.slice(-3).reverse();

    const [popularGames, setPopularGames] = useState([]);
    const [loadingPopular, setLoadingPopular] = useState(true);

    const fadeHero = useRef(new Animated.Value(0)).current;
    const fadeActions = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.stagger(150, [
            Animated.timing(fadeHero, {
                toValue: 1,
                duration: 600,
                useNativeDriver: true,
            }),
            Animated.timing(fadeActions, {
                toValue: 1,
                duration: 600,
                useNativeDriver: true,
            })
        ]).start();

        fetchPopularGames(10)
            .then(setPopularGames)
            .catch(() => setPopularGames([]))
            .finally(() => setLoadingPopular(false));
    }, []);

    return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
            {/* Hero */}
            <Animated.View style={[styles.hero, { opacity: fadeHero }]}>
                <Text style={styles.heroLabel}>WELCOME TO</Text>
                <Text style={styles.heroTitle}>Game Shelf</Text>
                <Text style={styles.heroSubtitle}>Your personal video game library</Text>
                <View style={styles.heroDivider} />
            </Animated.View>

            {/* Quick Actions */}
            <Animated.View style={{ opacity: fadeActions }}>
                <Text style={styles.sectionTitle}>QUICK ACTIONS</Text>
                <View style={styles.actionRow}>
                    <Pressable
                        style={({ pressed }) => [styles.actionCard, pressed && styles.pressed]}
                        onPress={() => navigation.navigate('Browse')}
                    >
                        <Ionicons name="search" size={28} color="#b30000" />
                        <Text style={styles.actionTitle}>Browse</Text>
                        <Text style={styles.actionDesc}>Find new games</Text>
                    </Pressable>

                    <Pressable
                        style={({ pressed }) => [styles.actionCard, pressed && styles.pressed]}
                        onPress={() => navigation.navigate('MyList')}
                    >
                        <Ionicons name="library" size={28} color="#b30000" />
                        <Text style={styles.actionTitle}>My Library</Text>
                        <Text style={styles.actionDesc}>Manage your games</Text>
                    </Pressable>
                </View>
            </Animated.View>

            {/* Popular Games */}
            <Text style={styles.sectionTitle}>POPULAR RIGHT NOW</Text>
            {loadingPopular ? (
                <View style={styles.loadingRow}>
                    <ActivityIndicator size="small" color="#b30000" />
                    <Text style={styles.loadingText}>Loading popular games...</Text>
                </View>
            ) : popularGames.length > 0 ? (
                <FlatList
                    data={popularGames}
                    keyExtractor={(item) => String(item.igdbId)}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.popularList}
                    renderItem={({ item }) => (
                        <View style={styles.popularCard}>
                            {item.coverUrl ? (
                                <Image
                                    source={{ uri: item.coverUrl }}
                                    style={styles.popularCover}
                                    contentFit="cover"
                                    transition={300}
                                />
                            ) : (
                                <View style={[styles.popularCover, styles.popularCoverPlaceholder]}>
                                    <Text style={styles.popularCoverIcon}>🎮</Text>
                                </View>
                            )}
                            {item.rating && (
                                <View style={styles.popularRatingBadge}>
                                    <Text style={styles.popularRatingText}>⭐ {item.rating}</Text>
                                </View>
                            )}
                            <View style={styles.popularInfo}>
                                <Text style={styles.popularTitle} numberOfLines={2}>{item.name}</Text>
                                {item.releaseYear && (
                                    <Text style={styles.popularYear}>{item.releaseYear}</Text>
                                )}
                            </View>
                        </View>
                    )}
                />
            ) : null}

            {/* Recently Added */}
            {recentGames.length > 0 && (
                <>
                    <Text style={[styles.sectionTitle, { marginTop: 28 }]}>RECENTLY ADDED</Text>
                    <View style={styles.recentContainer}>
                        {recentGames.map((game) => (
                            <Pressable
                                key={game.id}
                                style={({ pressed }) => [styles.recentItem, pressed && styles.pressed]}
                                onPress={() => navigation.navigate('GameDetails', { gameName: game.text, gameId: game.id })}
                            >
                                <View style={styles.recentDot} />
                                <Text style={styles.recentTitle} numberOfLines={1}>{game.text}</Text>
                                <Text style={[styles.recentStatus, { color: STATUS_COLORS[game.status] || '#888' }]}>
                                    {game.status}
                                </Text>
                                <Ionicons name="chevron-forward" size={14} color="#555" />
                            </Pressable>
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
        paddingBottom: 48,
    },
    hero: {
        marginBottom: 32,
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
    // Quick Actions
    actionRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 32,
    },
    actionCard: {
        flex: 1,
        backgroundColor: '#1a1a1a',
        borderRadius: 14,
        padding: 18,
        borderWidth: 1,
        borderColor: '#2a2a2a',
        alignItems: 'center',
        gap: 8,
    },
    pressed: {
        opacity: 0.75,
    },
    actionTitle: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: '700',
    },
    actionDesc: {
        color: '#888888',
        fontSize: 12,
    },
    // Popular Games
    loadingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingVertical: 16,
    },
    loadingText: {
        color: '#888888',
        fontSize: 13,
    },
    popularList: {
        paddingRight: 4,
        gap: 12,
    },
    popularCard: {
        width: 130,
        backgroundColor: '#1a1a1a',
        borderRadius: 12,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#2a2a2a',
    },
    popularCover: {
        width: '100%',
        aspectRatio: 3 / 4,
        backgroundColor: '#2a2a2a',
    },
    popularCoverPlaceholder: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    popularCoverIcon: {
        fontSize: 32,
    },
    popularRatingBadge: {
        position: 'absolute',
        top: 8,
        right: 8,
        backgroundColor: 'rgba(0,0,0,0.7)',
        borderRadius: 10,
        paddingHorizontal: 6,
        paddingVertical: 2,
    },
    popularRatingText: {
        color: '#ffffff',
        fontSize: 10,
        fontWeight: '700',
    },
    popularInfo: {
        padding: 8,
    },
    popularTitle: {
        color: '#ffffff',
        fontSize: 12,
        fontWeight: '700',
        lineHeight: 17,
    },
    popularYear: {
        color: '#888888',
        fontSize: 11,
        marginTop: 3,
    },
    // Recently Added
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
        gap: 10,
    },
    recentDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#b30000',
        flexShrink: 0,
    },
    recentTitle: {
        flex: 1,
        color: '#ffffff',
        fontSize: 14,
        fontWeight: '600',
    },
    recentStatus: {
        fontSize: 12,
        fontWeight: '600',
    },
});
