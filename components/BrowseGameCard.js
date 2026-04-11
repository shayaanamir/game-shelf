import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, Animated } from 'react-native';
import { Image } from 'expo-image';

/**
 * BrowseGameCard (Grid version)
 * Vertical portrait card: cover top, info bottom.
 * Designed for use in a 2-column FlatList grid.
 */
const BrowseGameCard = ({ game, onAdd, isInLibrary, index = 0 }) => {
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
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                style={styles.card}
            >
                {/* Cover */}
                <View style={styles.coverWrapper}>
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

                    {/* Rating badge on cover */}
                    {game.rating && (
                        <View style={styles.ratingBadge}>
                            <Text style={styles.ratingText}>⭐ {game.rating}</Text>
                        </View>
                    )}
                </View>

                {/* Info */}
                <View style={styles.info}>
                    <Text style={styles.title} numberOfLines={2}>{game.name}</Text>

                    {(game.releaseYear || game.genres?.length > 0) && (
                        <Text style={styles.meta} numberOfLines={1}>
                            {[game.releaseYear, game.genres?.slice(0, 1)[0]].filter(Boolean).join(' · ')}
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
                            {isInLibrary ? '✓ In Library' : '+ Add'}
                        </Text>
                    </Pressable>
                </View>
            </Pressable>
        </Animated.View>
    );
};

export default BrowseGameCard;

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
    ratingBadge: {
        position: 'absolute',
        top: 8,
        right: 8,
        backgroundColor: 'rgba(0,0,0,0.7)',
        borderRadius: 10,
        paddingHorizontal: 7,
        paddingVertical: 3,
    },
    ratingText: {
        color: '#ffffff',
        fontSize: 10,
        fontWeight: '700',
    },
    info: {
        padding: 10,
        paddingTop: 8,
        gap: 6,
    },
    title: {
        color: '#ffffff',
        fontSize: 13,
        fontWeight: '700',
        lineHeight: 18,
    },
    meta: {
        color: '#888888',
        fontSize: 11,
    },
    addBtn: {
        backgroundColor: '#b30000',
        borderRadius: 6,
        paddingVertical: 6,
        alignItems: 'center',
        marginTop: 2,
    },
    addBtnDisabled: {
        backgroundColor: '#1f3a1f',
    },
    addBtnPressed: {
        opacity: 0.8,
    },
    addBtnText: {
        color: '#ffffff',
        fontSize: 11,
        fontWeight: '700',
    },
    addBtnTextDisabled: {
        color: '#4caf50',
    },
});
