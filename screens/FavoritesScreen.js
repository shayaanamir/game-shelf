import { useContext } from 'react';
import { StyleSheet, View, FlatList, Text } from 'react-native';
import { useSelector } from 'react-redux';
import { FavoritesContext } from '../store/context/favorites-context';
import GameItem from '../components/GameItem';
import { Ionicons } from '@expo/vector-icons';

function FavoritesScreen({ navigation }) {
    const favoriteGamesCtx = useContext(FavoritesContext);
    const allGames = useSelector((state) => state.games.games);

    const favoriteGames = allGames.filter((game) =>
        favoriteGamesCtx.ids.includes(game.text)
    );

    function selectGameHandler(gameName, gameId) {
        navigation.navigate('GameDetails', { gameName, gameId });
    }

    if (favoriteGames.length === 0) {
        return (
            <View style={styles.emptyContainer}>
                <Text style={styles.emptyIcon}><Ionicons name="star" size={128} color="white" /></Text>
                <Text style={styles.emptyTitle}>No Favorites Yet</Text>
                <Text style={styles.emptySubtitle}>
                    Open any game and tap "Add to Favorites"
                </Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={favoriteGames}
                keyExtractor={(item) => item.id}
                numColumns={2}
                columnWrapperStyle={styles.columnWrapper}
                contentContainerStyle={styles.gridContent}
                renderItem={({ item, index }) => (
                    <GameItem
                        title={item.text}
                        status={item.status}
                        id={item.id}
                        coverUrl={item.coverUrl}
                        onDelete={() => { }}
                        onSelectGame={selectGameHandler}
                        index={index}
                    />
                )}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}

export default FavoritesScreen;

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
    emptyContainer: {
        flex: 1,
        backgroundColor: '#121212',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    emptyIcon: {
        fontSize: 56,
        color: '#b30000',
        marginBottom: 16,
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
    },
});
