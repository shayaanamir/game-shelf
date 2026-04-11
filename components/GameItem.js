import React, { useContext } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { FavoritesContext } from '../store/context/favorites-context';

const STATUS_COLORS = {
    Backlog: { bg: '#333333', text: '#cccccc' },
    Playing: { bg: '#7a0000', text: '#ff6b6b' },
    Completed: { bg: '#0a3d1f', text: '#4caf50' },
};

const GameItem = ({ title, status, id, coverUrl, onDelete, onSelectGame }) => {
    const favoriteGamesCtx = useContext(FavoritesContext);
    const isFavorite = favoriteGamesCtx.ids.includes(title);
    const statusStyle = STATUS_COLORS[status] || STATUS_COLORS.Backlog;

    return (
        <Pressable
            onPress={() => onSelectGame(title, id)}
            onLongPress={() => onDelete(id)}
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}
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
    );
};

export default GameItem;

const styles = StyleSheet.create({
    card: {
        flex: 1,
        maxWidth: '50%',
        backgroundColor: '#1a1a1a',
        borderRadius: 12,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#2a2a2a',
        margin: 6,
    },
    pressed: {
        opacity: 0.75,
        transform: [{ scale: 0.97 }],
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
