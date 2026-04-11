import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';
import { useSelector } from 'react-redux';
import { useContext, useState, useEffect } from 'react';
import { FavoritesContext } from '../store/context/favorites-context';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen({ navigation }) {
    const games = useSelector((state) => state.games.games);
    const favoriteGamesCtx = useContext(FavoritesContext);

    const [profilePic, setProfilePic] = useState(null);

    // Load profile pic on mount
    useEffect(() => {
        async function loadProfilePic() {
            try {
                const storedPic = await AsyncStorage.getItem('profilePicURI');
                if (storedPic) {
                    setProfilePic(storedPic);
                }
            } catch (err) {
                console.error('Failed to load profile picture', err);
            }
        }
        loadProfilePic();
    }, []);

    // Save profile pic
    const saveProfilePic = async (uri) => {
        setProfilePic(uri);
        try {
            await AsyncStorage.setItem('profilePicURI', uri);
        } catch (err) {
            console.error('Failed to save profile picture', err);
        }
    };

    const handleAvatarPress = () => {
        Alert.alert(
            'Change Profile Picture',
            'Choose an option',
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Take Photo', onPress: takePhoto },
                { text: 'Choose from Gallery', onPress: pickImage }
            ]
        );
    };

    const takePhoto = async () => {
        const permissionResult = await ImagePicker.requestCameraPermissionsAsync();

        if (permissionResult.granted === false) {
            Alert.alert('Permission Required', 'You need to grant camera access to take a photo.');
            return;
        }

        const result = await ImagePicker.launchCameraAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
        });

        if (!result.canceled) {
            saveProfilePic(result.assets[0].uri);
        }
    };

    const pickImage = async () => {
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (permissionResult.granted === false) {
            Alert.alert('Permission Required', 'You need to grant files access to choose a photo.');
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
        });

        if (!result.canceled) {
            saveProfilePic(result.assets[0].uri);
        }
    };

    const totalGames = games.length;
    const completedGames = games.filter((g) => g.status === 'Completed').length;
    const playingGames = games.filter((g) => g.status === 'Playing').length;
    const totalFavorites = favoriteGamesCtx.ids.length;

    return (
        <View style={styles.container}>
            {/* Avatar */}
            <Pressable 
                style={styles.avatarContainer} 
                onPress={handleAvatarPress}
            >
                <View style={styles.avatar}>
                    {profilePic ? (
                        <Image
                            source={{ uri: profilePic }}
                            style={styles.avatarImage}
                            contentFit="cover"
                        />
                    ) : (
                        <Text style={styles.avatarText}>🎮</Text>
                    )}
                </View>
                <View style={styles.editBadge}>
                    <Ionicons name="camera" size={14} color="#ffffff" />
                </View>
            </Pressable>
            
            <Text style={styles.username}>Shayaan</Text>
            <Text style={styles.subtitle}>Game Shelf Member</Text>

            {/* Stats Row */}
            <View style={styles.statsRow}>
                <View style={styles.statCard}>
                    <Text style={styles.statValue}>{totalGames}</Text>
                    <Text style={styles.statLabel}>Library</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statCard}>
                    <Text style={styles.statValue}>{playingGames}</Text>
                    <Text style={styles.statLabel}>Playing</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statCard}>
                    <Text style={styles.statValue}>{completedGames}</Text>
                    <Text style={styles.statLabel}>Completed</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statCard}>
                    <Text style={styles.statValue}>{totalFavorites}</Text>
                    <Text style={styles.statLabel}>Favorites</Text>
                </View>
            </View>

            {/* Favorites Button */}
            <Pressable
                style={({ pressed }) => [styles.favBtn, pressed && styles.pressed]}
                onPress={() => navigation.navigate('Favorites')}
            >
                <Text style={styles.favBtnText}>★  View Favorites</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#121212',
        alignItems: 'center',
        padding: 28,
        paddingTop: 60,
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: 16,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#1a1a1a',
        borderWidth: 3,
        borderColor: '#b30000',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    avatarImage: {
        width: '100%',
        height: '100%',
    },
    avatarText: {
        fontSize: 44,
    },
    editBadge: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: '#b30000',
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: '#121212',
    },
    username: {
        fontSize: 24,
        fontWeight: '800',
        color: '#ffffff',
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 13,
        color: '#888888',
        marginBottom: 36,
    },
    statsRow: {
        flexDirection: 'row',
        backgroundColor: '#1a1a1a',
        borderRadius: 14,
        borderWidth: 1,
        borderColor: '#2a2a2a',
        paddingVertical: 18,
        width: '100%',
        marginBottom: 28,
    },
    statCard: {
        flex: 1,
        alignItems: 'center',
    },
    statValue: {
        fontSize: 22,
        fontWeight: '800',
        color: '#ffffff',
    },
    statLabel: {
        fontSize: 11,
        color: '#888888',
        marginTop: 2,
        fontWeight: '600',
    },
    statDivider: {
        width: 1,
        backgroundColor: '#2a2a2a',
    },
    favBtn: {
        width: '100%',
        backgroundColor: '#b30000',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    favBtnText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '700',
    },
    pressed: {
        opacity: 0.8,
    },
});
