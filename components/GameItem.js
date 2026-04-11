import React, { useContext, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, Animated } from 'react-native';
import { Image } from 'expo-image';
import { FavoritesContext } from '../store/context/favorites-context';

const STATUS_COLORS = {
    Backlog: { bg: '#333333', text: '#cccccc' },
    Playing: { bg: '#7a0000', text: '#ff6b6b' },
    Completed: { bg: '#0a3d1f', text: '#4caf50' },
};

const GameItem = ({ title, status, id, coverUrl, onDelete, onSelectGame, index = 0 }) => {
    const favoriteGamesCtx = useContext(FavoritesContext);
    const isFavorite = favoriteGamesCtx.ids.includes(title);
    const statusStyle = STATUS_COLORS[status] || STATUS_COLORS.Backlog;

    const scaleAnim = useRef(new Animated.Value(1)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const translateY = useRef(new Animated.Value(20)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 400,
                delay: index * 50,
                useNativeDriver: true,
            }),
            Animated.timing(translateY, {
                toValue: 0,
                duration: 400,
                delay: index * 50,
                useNativeDriver: true,
            })
        ]).start();
    }, [index]);

    const handlePressIn = () => {
        Animated.spring(scaleAnim, {
            toValue: 0.95,
            useNativeDriver: true,
        }).start();
    };

    const handlePressOut = () => {
        Animated.spring(scaleAnim, {
            toValue: 1,
            useNativeDriver: true,
        }).start();
    };

    return (
        <Animated.View style={[styles.cardContainer, { opacity: fadeAnim, transform: [{ scale: scaleAnim }, { translateY }] }]}>
            <Pressable
                onPress={() => onSelectGame(title, id)}
                onLongPress={() => onDelete(id)}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                style={styles.card}
            >
                {/* Cover Image */}
                <View style={styles.coverWrapper}>
                    {coverUrl ? (
                        <Image
                            source={{ uri: coverUrl }}
                            style={styles.cover}
                            contentFit="cover"
                            transition={300}
                        />
                    ) : (
                        <View style={[styles.cover, styles.coverPlaceholder]}>
                            <Text style={styles.coverIcon}>🎮</Text>
                        </View>
                    )}

                    {/* Favorite star badge */}
                    {isFavorite && (
                        <View style={styles.starBadge}>
                            <Text style={styles.starText}>★</Text>
                        </View>
                    )}

                    {/* Status chip overlaid on bottom of cover */}
                    <View style={[styles.statusChip, { backgroundColor: statusStyle.bg }]}>
                        <Text style={[styles.statusChipText, { color: statusStyle.text }]}>{status}</Text>
                    </View>
                </View>

                {/* Title */}
                <View style={styles.info}>
                    <Text style={styles.title} numberOfLines={2}>{title}</Text>
                </View>
            </Pressable>
        </Animated.View>
    );
};

export default GameItem;

const styles = StyleSheet.create({
    cardContainer: {
        flex: 1,
        maxWidth: '50%',
        margin: 6,
    },
    card: {
        backgroundColor: '#1a1a1a',
        borderRadius: 12,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#2a2a2a',
    },
    coverWrapper: {
        position: 'relative',
        width: '100%',
        aspectRatio: 3 / 4,
    },
    cover: {
        width: '100%',
        height: '100%',
        backgroundColor: '#2a2a2a',
    },
    coverPlaceholder: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    coverIcon: {
        fontSize: 36,
    },
    starBadge: {
        position: 'absolute',
        top: 8,
        right: 8,
        backgroundColor: 'rgba(0,0,0,0.6)',
        borderRadius: 12,
        width: 24,
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    starText: {
        color: '#FFD700',
        fontSize: 13,
    },
    statusChip: {
        position: 'absolute',
        bottom: 8,
        left: 8,
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 20,
    },
    statusChipText: {
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 0.5,
        textTransform: 'uppercase',
    },
    info: {
        padding: 10,
        paddingTop: 8,
    },
    title: {
        fontSize: 13,
        fontWeight: '600',
        color: '#ffffff',
        lineHeight: 18,
    },
});
