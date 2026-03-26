import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';

/**
 * BrowseGameCard
 * Displays a single IGDB search result with cover, title, rating,
 * release year, and an "Add to Library" button.
 */
const BrowseGameCard = ({ game, onAdd, isInLibrary }) => {
    return (
        <View style={styles.card}>
            {/* Cover */}
            {game.coverUrl ? (
                <Image
                    source={{ uri: game.coverUrl }}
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
                <Text style={styles.title} numberOfLines={2}>{game.name}</Text>

                <View style={styles.metaRow}>
                    {game.releaseYear && (
                        <Text style={styles.metaText}>{game.releaseYear}</Text>
                    )}
                    {game.rating && (
                        <View style={styles.ratingBadge}>
                            <Text style={styles.ratingText}>⭐ {game.rating}</Text>
                        </View>
                    )}
                </View>

                {game.genres?.length > 0 && (
                    <Text style={styles.genres} numberOfLines={1}>
                        {game.genres.slice(0, 2).join(' · ')}
                    </Text>
                )}

                <Pressable
                    style={({ pressed }) => [
                        styles.addBtn,
                        isInLibrary && styles.addBtnDisabled,
                        pressed && !isInLibrary && styles.addBtnPressed,
                    ]}
                    onPress={() => !isInLibrary && onAdd(game)}
                    disabled={isInLibrary}
                >
                    <Text style={[styles.addBtnText, isInLibrary && styles.addBtnTextDisabled]}>
                        {isInLibrary ? '✓ In Library' : '+ Add to Library'}
                    </Text>
                </Pressable>
            </View>
        </View>
    );
};

export default BrowseGameCard;

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        backgroundColor: '#1a1a1a',
        borderRadius: 10,
        marginBottom: 12,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#2a2a2a',
    },
    cover: {
        width: 90,
        height: 120,
        backgroundColor: '#2a2a2a',
    },
    coverPlaceholder: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    coverIcon: {
        fontSize: 30,
    },
    info: {
        flex: 1,
        padding: 12,
        justifyContent: 'space-between',
    },
    title: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: '700',
        lineHeight: 20,
        marginBottom: 4,
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 4,
    },
    metaText: {
        color: '#888888',
        fontSize: 12,
    },
    ratingBadge: {
        backgroundColor: '#2a2a2a',
        borderRadius: 4,
        paddingHorizontal: 6,
        paddingVertical: 2,
    },
    ratingText: {
        color: '#cccccc',
        fontSize: 11,
    },
    genres: {
        color: '#666666',
        fontSize: 11,
        marginBottom: 8,
    },
    addBtn: {
        backgroundColor: '#b30000',
        borderRadius: 6,
        paddingVertical: 7,
        alignItems: 'center',
    },
    addBtnDisabled: {
        backgroundColor: '#1f3a1f',
    },
    addBtnPressed: {
        opacity: 0.8,
    },
    addBtnText: {
        color: '#ffffff',
        fontSize: 12,
        fontWeight: '700',
    },
    addBtnTextDisabled: {
        color: '#4caf50',
    },
});
