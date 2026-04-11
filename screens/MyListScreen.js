import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { deleteGame, setGames } from '../store/redux/games-slice';
import { deleteGameFromDB, getAllGames } from '../store/database';
import GameItem from '../components/GameItem';
import GameSearchBar from '../components/GameSearchBar';
import { Ionicons } from '@expo/vector-icons';

function MyListScreen({ navigation }) {
    const games = useSelector((state) => state.games.games);
    const dispatch = useDispatch();

    const [searchQuery, setSearchQuery] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    // ── Load from SQLite on mount ─────────────────────────────
    useEffect(() => {
        async function loadLibrary() {
            try {
                const rows = getAllGames();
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

    // ── Delete Game ───────────────────────────────────────────
    function deleteGameHandler(id) {
        deleteGameFromDB(id);
        dispatch(deleteGame({ id }));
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
                    <Ionicons name="game-controller" size={80} color="#333" style={{ marginBottom: 20 }} />
                    <Text style={styles.emptyTitle}>
                        {searchQuery ? 'No games match your search' : 'Your library is empty'}
                    </Text>
                    <Text style={styles.emptySubtitle}>
                        {searchQuery
                            ? 'Try a different title'
                            : 'Search IGDB on the Browse tab to add games'}
                    </Text>
                </View>
            ) : (
                <FlatList
                    data={filteredGames}
                    keyExtractor={(item) => item.id}
                    numColumns={2}
                    columnWrapperStyle={styles.columnWrapper}
                    renderItem={({ item, index }) => (
                        <GameItem
                            title={item.text}
                            status={item.status}
                            id={item.id}
                            coverUrl={item.coverUrl}
                            onDelete={deleteGameHandler}
                            onSelectGame={selectGameHandler}
                            index={index}
                        />
                    )}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.gridContent}
                />
            )}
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
        paddingBottom: 40,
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
    emptyTitle: { fontSize: 18, fontWeight: '700', color: '#ffffff', marginBottom: 6 },
    emptySubtitle: { fontSize: 14, color: '#888888', textAlign: 'center', lineHeight: 20 },
});
