import React, { useState, useCallback } from 'react';
import { Ionicons } from '@expo/vector-icons';
import {
    View, Text, StyleSheet, FlatList,
    ActivityIndicator, Pressable
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addGame } from '../store/redux/games-slice';
import { addGameToDB } from '../store/database';
import { searchGames } from '../services/igdbService';
import GameSearchBar from '../components/GameSearchBar';
import BrowseGameCard from '../components/BrowseGameCard';

function BrowseScreen() {
    const dispatch = useDispatch();
    const libraryGames = useSelector((state) => state.games.games);

    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [hasSearched, setHasSearched] = useState(false);

    // Set of igdbIds already in the user's library
    const libraryIgdbIds = new Set(libraryGames.map((g) => g.igdbId).filter(Boolean));

    // ── Search Handler (Fetch API + async/await) ─────────────
    const handleSearch = useCallback(async () => {
        if (query.trim().length === 0) return;

        setIsLoading(true);
        setError(null);
        setHasSearched(true);

        try {
            const games = await searchGames(query.trim());
            setResults(games);
        } catch (err) {
            console.error('[BrowseScreen] Search error:', err);
            setError('Failed to search. Check your IGDB credentials or internet connection.');
            setResults([]);
        } finally {
            setIsLoading(false);
        }
    }, [query]);

    // ── Add to Library ────────────────────────────────────────
    function handleAddToLibrary(game) {
        const newId = Math.random().toString();

        const gameRecord = {
            id: newId,
            text: game.name,
            title: game.name,
            status: 'Backlog',
            coverUrl: game.coverUrl,
            igdbId: game.igdbId,
            summary: game.summary,
            rating: game.rating,
        };

        // 1. Persist to SQLite
        addGameToDB(gameRecord);

        // 2. Update Redux (in-memory state)
        dispatch(addGame(gameRecord));
    }

    // ── Render ────────────────────────────────────────────────
    return (
        <View style={styles.container}>
            <GameSearchBar
                value={query}
                onChangeText={setQuery}
                placeholder="Search IGDB for games..."
                onSubmit={handleSearch}
            />

            {isLoading && (
                <View style={styles.centered}>
                    <ActivityIndicator size="large" color="#b30000" />
                    <Text style={styles.loadingText}>Searching IGDB...</Text>
                </View>
            )}

            {error && !isLoading && (
                <View style={styles.centered}>
                    <Text style={styles.errorIcon}>⚠️</Text>
                    <Text style={styles.errorText}>{error}</Text>
                    <Pressable style={styles.retryBtn} onPress={handleSearch}>
                        <Text style={styles.retryText}>Retry</Text>
                    </Pressable>
                </View>
            )}

            {!isLoading && !error && hasSearched && results.length === 0 && (
                <View style={styles.centered}>
                    <Text style={styles.emptyIcon}><Ionicons name="search" size={32} color="white" /></Text>
                    <Text style={styles.emptyTitle}>No results found</Text>
                    <Text style={styles.emptySubtitle}>Try a different game title</Text>
                </View>
            )}

            {!isLoading && !error && !hasSearched && (
                <View style={styles.centered}>
                    <Text style={styles.emptyIcon}><Ionicons name="game-controller" size={128} color="white" /></Text>
                    <Text style={styles.emptyTitle}>Find Your Next Game</Text>
                    <Text style={styles.emptySubtitle}>
                        Search for any game to view details{'\n'}and add it to your library
                    </Text>
                    <View style={styles.divider} />
                    <Text style={styles.poweredBy}>Powered by IGDB</Text>
                </View>
            )}

            {/* FlatList of IGDB Results */}
            {!isLoading && !error && results.length > 0 && (
                <FlatList
                    data={results}
                    keyExtractor={(item) => String(item.igdbId)}
                    numColumns={2}
                    columnWrapperStyle={styles.columnWrapper}
                    renderItem={({ item }) => (
                        <BrowseGameCard
                            game={item}
                            isInLibrary={libraryIgdbIds.has(item.igdbId)}
                            onAdd={handleAddToLibrary}
                        />
                    )}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.gridContent}
                    ListHeaderComponent={
                        <Text style={styles.resultsCount}>
                            {results.length} result{results.length !== 1 ? 's' : ''}
                        </Text>
                    }
                />
            )}
        </View>
    );
}

export default BrowseScreen;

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
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: 60,
    },
    loadingText: {
        color: '#888888',
        marginTop: 12,
        fontSize: 14,
    },
    errorIcon: {
        fontSize: 48,
        marginBottom: 12,
    },
    errorText: {
        color: '#ff6b6b',
        textAlign: 'center',
        fontSize: 14,
        lineHeight: 20,
        marginBottom: 16,
        paddingHorizontal: 24,
    },
    retryBtn: {
        backgroundColor: '#b30000',
        paddingHorizontal: 24,
        paddingVertical: 10,
        borderRadius: 8,
    },
    retryText: {
        color: '#ffffff',
        fontWeight: '700',
    },
    emptyIcon: {
        fontSize: 64,
        marginBottom: 20,
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#ffffff',
        marginBottom: 8,
    },
    emptySubtitle: {
        fontSize: 14,
        color: '#888888',
        textAlign: 'center',
        lineHeight: 22,
    },
    divider: {
        width: 40,
        height: 2,
        backgroundColor: '#b30000',
        borderRadius: 1,
        marginVertical: 20,
    },
    poweredBy: {
        fontSize: 12,
        color: '#555555',
        fontStyle: 'italic',
    },
    resultsCount: {
        color: '#888888',
        fontSize: 12,
        marginBottom: 12,
    },
});
