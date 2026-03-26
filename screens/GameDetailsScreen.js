import { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { useSelector, useDispatch } from 'react-redux';
import { Picker } from '@react-native-picker/picker';
import { FavoritesContext } from '../store/context/favorites-context';
import { setStatus } from '../store/redux/games-slice';
import { updateGameStatus } from '../store/database';

const STATUS_COLORS = {
    Backlog: { bg: '#333333', text: '#cccccc' },
    Playing: { bg: '#7a0000', text: '#ff6b6b' },
    Completed: { bg: '#0a3d1f', text: '#4caf50' },
};

function GameDetailsScreen({ route }) {
    const favoriteGamesCtx = useContext(FavoritesContext);
    const dispatch = useDispatch();

    const gameName = route.params?.gameName || 'Game Details';
    const gameId = route.params?.gameId;

    const game = useSelector((state) => state.games.games.find(g => g.id === gameId));
    const currentStatus = game ? game.status : 'Backlog';
    const coverUrl = game?.coverUrl ?? null;
    const statusStyle = STATUS_COLORS[currentStatus] || STATUS_COLORS.Backlog;

    const isFavorite = favoriteGamesCtx.ids.includes(gameName);

    function toggleFavoriteStatusHandler() {
        if (isFavorite) {
            favoriteGamesCtx.removeFavorite(gameName);
        } else {
            favoriteGamesCtx.addFavorite(gameName);
        }
    }

    function statusChangeHandler(itemValue) {
        if (gameId) {
            updateGameStatus(gameId, itemValue); // Persist to SQLite
            dispatch(setStatus({ id: gameId, status: itemValue })); // Update Redux
        }
    }

    return (
        <ScrollView style={styles.screen} bounces={false}>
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
                    <View style={[styles.statusChip, { backgroundColor: statusStyle.bg }]}>
                        <Text style={[styles.statusChipText, { color: statusStyle.text }]}>
                            {currentStatus}
                        </Text>
                    </View>
                    <Text style={styles.coverTitle}>{gameName}</Text>
                </View>
            </View>

            {/* Content */}
            <View style={styles.content}>

                {/* Status Picker */}
                <View style={styles.section}>
                    <Text style={styles.sectionLabel}>STATUS</Text>
                    <View style={styles.pickerContainer}>
                        <Picker
                            selectedValue={currentStatus}
                            onValueChange={statusChangeHandler}
                            style={styles.picker}
                            dropdownIconColor="#b30000"
                        >
                            <Picker.Item label="Backlog" value="Backlog" />
                            <Picker.Item label="Playing" value="Playing" />
                            <Picker.Item label="Completed" value="Completed" />
                        </Picker>
                    </View>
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
                    <Text style={styles.favoriteBtnText}>
                        {isFavorite ? '  Remove from Favorites' : '  Add to Favorites'}
                    </Text>
                </Pressable>
            </View>
        </ScrollView>
    );
}

export default GameDetailsScreen;

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#121212',
    },
    coverContainer: {
        width: '100%',
        height: 260,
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
        fontSize: 56,
    },
    coverOverlay: {
        ...StyleSheet.absoluteFillObject,
        background: 'transparent',
        backgroundImage: 'linear-gradient(transparent, #121212)',
        // React Native gradient via a simple semi-opaque bottom layer
        backgroundColor: 'transparent',
        borderBottomColor: '#121212',
        borderBottomWidth: 60,
    },
    coverMeta: {
        position: 'absolute',
        bottom: 16,
        left: 16,
        right: 16,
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
        fontSize: 24,
        fontWeight: '800',
        letterSpacing: 0.3,
        textShadowColor: 'rgba(0,0,0,0.8)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 4,
    },
    content: {
        padding: 20,
    },
    section: {
        marginBottom: 24,
    },
    sectionLabel: {
        color: '#888888',
        fontSize: 11,
        fontWeight: '700',
        letterSpacing: 1.2,
        marginBottom: 8,
    },
    pickerContainer: {
        backgroundColor: '#1a1a1a',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#333333',
        overflow: 'hidden',
    },
    picker: {
        color: '#ffffff',
    },
    favoriteBtn: {
        borderWidth: 2,
        borderColor: '#b30000',
        borderRadius: 10,
        paddingVertical: 14,
        alignItems: 'center',
    },
    favoriteBtnActive: {
        backgroundColor: '#b30000',
    },
    favoriteBtnText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '700',
    },
    pressed: {
        opacity: 0.75,
    },
});
