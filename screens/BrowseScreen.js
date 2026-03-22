import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import GameSearchBar from '../components/GameSearchBar';

function BrowseScreen() {
    const [query, setQuery] = useState('');

    return (
        <View style={styles.container}>
            <GameSearchBar
                value={query}
                onChangeText={setQuery}
                placeholder="Search IGDB for games..."
                onSubmit={() => {
                    // TODO: Trigger IGDB API search
                }}
            />

            {/* Placeholder state — will become search results */}
            <View style={styles.emptyState}>
                <Text style={styles.emptyIcon}>🕹️</Text>
                <Text style={styles.emptyTitle}>Find Your Next Game</Text>
                <Text style={styles.emptySubtitle}>
                    Search for any game to view details{'\n'}and add it to your library
                </Text>
                <View style={styles.divider} />
                <Text style={styles.poweredBy}>Powered by IGDB</Text>
            </View>
        </View>
    );
}

export default BrowseScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#121212',
        paddingHorizontal: 16,
        paddingTop: 16,
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: 60,
    },
    emptyIcon: {
        fontSize: 64,
        marginBottom: 20,
    },
    emptyTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: '#ffffff',
        marginBottom: 10,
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
});
