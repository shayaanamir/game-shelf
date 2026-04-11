import { useContext, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Modal } from 'react-native';
import { Image } from 'expo-image';
import { useSelector, useDispatch } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import { FavoritesContext } from '../store/context/favorites-context';
import { setStatus } from '../store/redux/games-slice';
import { updateGameStatus } from '../store/database';

const STATUS_OPTIONS = [
    { value: 'Backlog',   label: 'Backlog',    icon: 'time-outline',           bg: '#333333', text: '#cccccc' },
    { value: 'Playing',   label: 'Playing',    icon: 'game-controller-outline', bg: '#7a0000', text: '#ff6b6b' },
    { value: 'Completed', label: 'Completed',  icon: 'checkmark-circle-outline', bg: '#0a3d1f', text: '#4caf50' },
];

function statusForValue(val) {
    return STATUS_OPTIONS.find(s => s.value === val) || STATUS_OPTIONS[0];
}

function GameDetailsScreen({ route }) {
    const favoriteGamesCtx = useContext(FavoritesContext);
    const dispatch = useDispatch();

    const gameName = route.params?.gameName || 'Game Details';
    const gameId   = route.params?.gameId;

    const game = useSelector((state) => state.games.games.find(g => g.id === gameId));
    const currentStatus = game ? game.status : 'Backlog';
    const coverUrl      = game?.coverUrl ?? null;
    const summary       = game?.summary ?? null;
    const rating        = game?.rating ?? null;
    const statusOpt     = statusForValue(currentStatus);

    const isFavorite = favoriteGamesCtx.ids.includes(gameName);
    const [pickerVisible, setPickerVisible] = useState(false);

    function toggleFavoriteStatusHandler() {
        if (isFavorite) {
            favoriteGamesCtx.removeFavorite(gameName);
        } else {
            favoriteGamesCtx.addFavorite(gameName);
        }
    }

    function statusChangeHandler(itemValue) {
        if (gameId) {
            updateGameStatus(gameId, itemValue);
            dispatch(setStatus({ id: gameId, status: itemValue }));
        }
        setPickerVisible(false);
    }

    return (
        <ScrollView style={styles.screen} bounces={false} showsVerticalScrollIndicator={false}>
            {/* Cover Banner */}
            <View style={styles.coverContainer}>
                {coverUrl ? (
                    <Image
                        source={{ uri: coverUrl }}
                        style={styles.coverImage}
                        contentFit="cover"
                        transition={400}
                    />
                ) : (
                    <View style={[styles.coverImage, styles.coverPlaceholder]}>
                        <Text style={styles.coverPlaceholderIcon}>🎮</Text>
                    </View>
                )}
                <View style={styles.coverOverlay} />
                <View style={styles.coverMeta}>
                    <View style={[styles.statusChip, { backgroundColor: statusOpt.bg }]}>
                        <Text style={[styles.statusChipText, { color: statusOpt.text }]}>
                            {currentStatus}
                        </Text>
                    </View>
                    <Text style={styles.coverTitle}>{gameName}</Text>
                </View>
            </View>

            {/* Content */}
            <View style={styles.content}>

                {/* Rating */}
                {rating && (
                    <View style={styles.ratingRow}>
                        <Ionicons name="star" size={18} color="#FFD700" />
                        <Text style={styles.ratingText}>{rating}</Text>
                        <Text style={styles.ratingLabel}> / 100 IGDB Score</Text>
                    </View>
                )}

                {/* Summary */}
                {summary && (
                    <View style={styles.section}>
                        <Text style={styles.sectionLabel}>ABOUT</Text>
                        <Text style={styles.summaryText}>{summary}</Text>
                    </View>
                )}

                {/* Status Picker Trigger */}
                <View style={styles.section}>
                    <Text style={styles.sectionLabel}>STATUS</Text>
                    <Pressable
                        style={({ pressed }) => [styles.statusTrigger, pressed && styles.pressed]}
                        onPress={() => setPickerVisible(true)}
                    >
                        <View style={[styles.statusDot, { backgroundColor: statusOpt.text }]} />
                        <Text style={[styles.statusTriggerText, { color: statusOpt.text }]}>
                            {currentStatus}
                        </Text>
                        <Ionicons name="chevron-down" size={18} color="#888" style={styles.statusChevron} />
                    </Pressable>
                </View>

                {/* Favorite Button */}
                <Pressable
                    style={({ pressed }) => [
                        styles.favoriteBtn,
                        isFavorite && styles.favoriteBtnActive,
                        pressed && styles.pressed,
                    ]}
                    onPress={toggleFavoriteStatusHandler}
                >
                    <Ionicons
                        name={isFavorite ? 'star' : 'star-outline'}
                        size={18}
                        color="#ffffff"
                        style={{ marginRight: 8 }}
                    />
                    <Text style={styles.favoriteBtnText}>
                        {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
                    </Text>
                </Pressable>
            </View>

            {/* In-App Status Picker Modal */}
            <Modal
                visible={pickerVisible}
                transparent
                animationType="fade"
                onRequestClose={() => setPickerVisible(false)}
            >
                <Pressable style={styles.modalOverlay} onPress={() => setPickerVisible(false)}>
                    <Pressable style={styles.modalCard} onPress={(e) => e.stopPropagation()}>
                        <Text style={styles.modalTitle}>Set Status</Text>
                        {STATUS_OPTIONS.map((opt) => {
                            const isSelected = currentStatus === opt.value;
                            return (
                                <Pressable
                                    key={opt.value}
                                    style={({ pressed }) => [
                                        styles.statusOption,
                                        isSelected && styles.statusOptionSelected,
                                        pressed && styles.pressed,
                                    ]}
                                    onPress={() => statusChangeHandler(opt.value)}
                                >
                                    <View style={[styles.statusOptionDot, { backgroundColor: opt.text }]} />
                                    <Ionicons name={opt.icon} size={20} color={opt.text} style={{ marginRight: 10 }} />
                                    <Text style={[styles.statusOptionText, { color: opt.text }]}>{opt.label}</Text>
                                    {isSelected && (
                                        <Ionicons name="checkmark" size={18} color={opt.text} style={styles.statusOptionCheck} />
                                    )}
                                </Pressable>
                            );
                        })}
                    </Pressable>
                </Pressable>
            </Modal>
        </ScrollView>
    );
}

export default GameDetailsScreen;

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#121212',
    },
    // Cover
    coverContainer: {
        width: '100%',
        height: 280,
        position: 'relative',
    },
    coverImage: {
        width: '100%',
        height: '100%',
    },
    coverPlaceholder: {
        backgroundColor: '#1a1a1a',
        justifyContent: 'center',
        alignItems: 'center',
    },
    coverPlaceholderIcon: {
        fontSize: 64,
    },
    coverOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'transparent',
        borderBottomColor: '#121212',
        borderBottomWidth: 80,
    },
    coverMeta: {
        position: 'absolute',
        bottom: 16,
        left: 20,
        right: 20,
    },
    statusChip: {
        alignSelf: 'flex-start',
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 20,
        marginBottom: 6,
    },
    statusChipText: {
        fontSize: 11,
        fontWeight: '700',
        letterSpacing: 0.5,
        textTransform: 'uppercase',
    },
    coverTitle: {
        color: '#ffffff',
        fontSize: 26,
        fontWeight: '800',
        letterSpacing: 0.2,
        textShadowColor: 'rgba(0,0,0,0.8)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 6,
    },
    // Content
    content: {
        padding: 20,
        gap: 20,
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1a1a1a',
        borderRadius: 10,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderWidth: 1,
        borderColor: '#2a2a2a',
    },
    ratingText: {
        color: '#FFD700',
        fontSize: 20,
        fontWeight: '800',
        marginLeft: 8,
    },
    ratingLabel: {
        color: '#888888',
        fontSize: 13,
        marginTop: 2,
    },
    section: {
        gap: 8,
    },
    sectionLabel: {
        color: '#888888',
        fontSize: 11,
        fontWeight: '700',
        letterSpacing: 1.2,
    },
    summaryText: {
        color: '#cccccc',
        fontSize: 14,
        lineHeight: 22,
        backgroundColor: '#1a1a1a',
        borderRadius: 10,
        padding: 14,
        borderWidth: 1,
        borderColor: '#2a2a2a',
    },
    // Status trigger button
    statusTrigger: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1a1a1a',
        borderRadius: 10,
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderWidth: 1,
        borderColor: '#333333',
    },
    statusDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        marginRight: 10,
    },
    statusTriggerText: {
        flex: 1,
        fontSize: 15,
        fontWeight: '700',
    },
    statusChevron: {
        marginLeft: 4,
    },
    // Favorite Button
    favoriteBtn: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#b30000',
        borderRadius: 10,
        paddingVertical: 14,
    },
    favoriteBtnActive: {
        backgroundColor: '#b30000',
    },
    favoriteBtnText: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: '700',
    },
    pressed: {
        opacity: 0.75,
    },
    // Modal
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.75)',
        justifyContent: 'flex-end',
        paddingBottom: 32,
        paddingHorizontal: 16,
    },
    modalCard: {
        backgroundColor: '#1e1e1e',
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: '#333333',
        gap: 8,
    },
    modalTitle: {
        color: '#888888',
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 1.2,
        textTransform: 'uppercase',
        marginBottom: 8,
    },
    statusOption: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 10,
        paddingHorizontal: 16,
        paddingVertical: 14,
        backgroundColor: '#262626',
        borderWidth: 1,
        borderColor: 'transparent',
    },
    statusOptionSelected: {
        borderColor: '#444444',
        backgroundColor: '#2e2e2e',
    },
    statusOptionDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 8,
    },
    statusOptionText: {
        flex: 1,
        fontSize: 16,
        fontWeight: '600',
    },
    statusOptionCheck: {
        marginLeft: 'auto',
    },
});
