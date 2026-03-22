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
            {/* Cover Image or Placeholder */}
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

            {/* Info */}
            <View style={styles.info}>
                <View style={styles.titleRow}>
                    <Text style={styles.title} numberOfLines={2}>{title}</Text>
                    {isFavorite && <Text style={styles.star}>★</Text>}
                </View>
                <View style={[styles.badge, { backgroundColor: statusStyle.bg }]}>
                    <Text style={[styles.badgeText, { color: statusStyle.text }]}>{status}</Text>
                </View>
            </View>

            {/* Red left accent bar */}
            <View style={styles.accentBar} />
        </Pressable>
    );
};

export default GameItem;

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        backgroundColor: '#1a1a1a',
        borderRadius: 10,
        marginBottom: 12,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#2a2a2a',
        position: 'relative',
        minHeight: 90,
    },
    pressed: {
        opacity: 0.75,
    },
    accentBar: {
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: 4,
        backgroundColor: '#b30000',
    },
    cover: {
        width: 65,
        height: 90,
        backgroundColor: '#2a2a2a',
    },
    coverPlaceholder: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    coverIcon: {
        fontSize: 24,
    },
    info: {
        flex: 1,
        padding: 12,
        justifyContent: 'space-between',
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 6,
    },
    title: {
        flex: 1,
        fontSize: 15,
        fontWeight: '600',
        color: '#ffffff',
        lineHeight: 20,
    },
    star: {
        color: '#ffffff',
        fontSize: 16,
        marginTop: 1,
    },
    badge: {
        alignSelf: 'flex-start',
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 20,
        marginTop: 8,
    },
    badgeText: {
        fontSize: 11,
        fontWeight: '700',
        letterSpacing: 0.5,
        textTransform: 'uppercase',
    },
});
