import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, Modal, TextInput, ActivityIndicator } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { addGame, deleteGame, setGames } from '../store/redux/games-slice';
import { addGameToDB, deleteGameFromDB, getAllGames } from '../store/database';
import GameItem from '../components/GameItem';
import GameSearchBar from '../components/GameSearchBar';
import { Ionicons } from '@expo/vector-icons';

function MyListScreen({ navigation }) {
    const games = useSelector((state) => state.games.games);
    const dispatch = useDispatch();

    const [searchQuery, setSearchQuery] = useState('');
    const [addModalVisible, setAddModalVisible] = useState(false);
    const [newGameTitle, setNewGameTitle] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    // ── Load from SQLite on mount ─────────────────────────────
    useEffect(() => {
        async function loadLibrary() {
            try {
                const rows = getAllGames();
                // Map SQLite rows to Redux game shape
                const mapped = rows.map((row) => ({
                    id: row.id,
                    text: row.title,
                    status: row.status,
                    coverUrl: row.coverUrl ?? null,
                    igdbId: row.igdbId ?? null,
                    summary: row.summary ?? null,
                    rating: row.rating ?? null,
                }));
                dispatch(setGames(mapped));
            } catch (err) {
                console.error('[MyListScreen] Failed to load from SQLite:', err);
            } finally {
                setIsLoading(false);
            }
        }
        loadLibrary();
    }, []);

    const filteredGames = games.filter((g) =>
        g.text.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // ── Add Game (manual) ─────────────────────────────────────
    function addGameHandler() {
        if (newGameTitle.trim().length === 0) return;

        const newId = Math.random().toString();
        const gameRecord = {
            id: newId,
            text: newGameTitle.trim(),
            title: newGameTitle.trim(),
            status: 'Backlog',
            coverUrl: null,
            igdbId: null,
        };

        addGameToDB(gameRecord);           // Persist to SQLite
        dispatch(addGame(gameRecord));     // Update Redux

        setNewGameTitle('');
        setAddModalVisible(false);
    }

    // ── Delete Game ───────────────────────────────────────────
    function deleteGameHandler(id) {
        deleteGameFromDB(id);              // Remove from SQLite
        dispatch(deleteGame({ id }));      // Update Redux
    }

    function selectGameHandler(gameName, gameId) {
        navigation.navigate('GameDetails', { gameName, gameId });
    }

    if (isLoading) {
        return (
            <View style={[styles.container, styles.centered]}>
                <ActivityIndicator size="large" color="#b30000" />
                <Text style={styles.loadingText}>Loading library...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <GameSearchBar
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Filter your library..."
            />

            {filteredGames.length === 0 ? (
                <View style={styles.emptyState}>
                    <Text style={styles.emptyIcon}><Ionicons name="game-controller" size={128} color="white" /></Text>
                    <Text style={styles.emptyTitle}>
                        {searchQuery ? 'No games match your search' : 'Your library is empty'}
                    </Text>
                    <Text style={styles.emptySubtitle}>
                        {searchQuery ? 'Try a different title' : 'Tap + to add your first game, or search IGDB on the Browse tab'}
                    </Text>
                </View>
            ) : (
                <FlatList
                    data={filteredGames}
                    keyExtractor={(item) => item.id}
                    numColumns={2}
                    columnWrapperStyle={styles.columnWrapper}
                    renderItem={({ item }) => (
                        <GameItem
                            title={item.text}
                            status={item.status}
                            id={item.id}
                            coverUrl={item.coverUrl}
                            onDelete={deleteGameHandler}
                            onSelectGame={selectGameHandler}
                        />
                    )}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.gridContent}
                />
            )}

            {/* FAB */}
            <Pressable
                style={({ pressed }) => [styles.fab, pressed && styles.fabPressed]}
                onPress={() => setAddModalVisible(true)}
            >
                <Text style={styles.fabText}>＋</Text>
            </Pressable>

            {/* Add Game Modal */}
            <Modal
                visible={addModalVisible}
                transparent
                animationType="fade"
                onRequestClose={() => setAddModalVisible(false)}
            >
                <Pressable style={styles.modalOverlay} onPress={() => setAddModalVisible(false)}>
                    <Pressable style={styles.modalCard} onPress={(e) => e.stopPropagation()}>
                        <Text style={styles.modalTitle}>Add Game</Text>
                        <TextInput
                            style={styles.modalInput}
                            placeholder="Game title..."
                            placeholderTextColor="#888"
                            value={newGameTitle}
                            onChangeText={setNewGameTitle}
                            autoFocus
                            onSubmitEditing={addGameHandler}
                        />
                        <View style={styles.modalActions}>
                            <Pressable
                                style={styles.cancelBtn}
                                onPress={() => { setAddModalVisible(false); setNewGameTitle(''); }}
                            >
                                <Text style={styles.cancelBtnText}>Cancel</Text>
                            </Pressable>
                            <Pressable style={styles.addBtn} onPress={addGameHandler}>
                                <Text style={styles.addBtnText}>Add</Text>
                            </Pressable>
                        </View>
                    </Pressable>
                </Pressable>
            </Modal>
        </View>
    );
}

export default MyListScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#121212',
        paddingHorizontal: 10,
        paddingTop: 16,
    },
    columnWrapper: {
        justifyContent: 'flex-start',
    },
    gridContent: {
        paddingBottom: 100,
    },
    centered: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        color: '#888888',
        marginTop: 12,
        fontSize: 14,
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: 80,
        paddingHorizontal: 24,
    },
    emptyIcon: { fontSize: 56, marginBottom: 16 },
    emptyTitle: { fontSize: 18, fontWeight: '700', color: '#ffffff', marginBottom: 6 },
    emptySubtitle: { fontSize: 14, color: '#888888', textAlign: 'center', lineHeight: 20 },
    fab: {
        position: 'absolute',
        bottom: 28,
        right: 24,
        width: 58,
        height: 58,
        borderRadius: 29,
        backgroundColor: '#b30000',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 6,
        shadowColor: '#b30000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.5,
        shadowRadius: 6,
    },
    fabPressed: { opacity: 0.8, transform: [{ scale: 0.95 }] },
    fabText: { color: '#ffffff', fontSize: 30, lineHeight: 34, fontWeight: '300' },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.7)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalCard: {
        backgroundColor: '#1a1a1a',
        borderRadius: 14,
        padding: 24,
        width: '85%',
        borderWidth: 1,
        borderColor: '#333333',
    },
    modalTitle: { color: '#ffffff', fontSize: 20, fontWeight: '700', marginBottom: 16 },
    modalInput: {
        backgroundColor: '#262626',
        color: '#ffffff',
        borderRadius: 8,
        paddingHorizontal: 14,
        paddingVertical: 10,
        fontSize: 15,
        borderWidth: 1,
        borderColor: '#444444',
        marginBottom: 20,
    },
    modalActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 12 },
    cancelBtn: { paddingHorizontal: 16, paddingVertical: 10 },
    cancelBtnText: { color: '#888888', fontSize: 15, fontWeight: '600' },
    addBtn: { backgroundColor: '#b30000', paddingHorizontal: 24, paddingVertical: 10, borderRadius: 8 },
    addBtnText: { color: '#ffffff', fontSize: 15, fontWeight: '700' },
});
