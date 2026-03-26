import React from 'react';
import { View, TextInput, StyleSheet, Pressable, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const GameSearchBar = ({ value, onChangeText, placeholder, onSubmit }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.icon}><Ionicons name="search" size={24} color="white" /></Text>
            <TextInput
                style={styles.input}
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder || 'Search games...'}
                placeholderTextColor="#888888"
                returnKeyType="search"
                onSubmitEditing={onSubmit}
                autoCorrect={false}
            />
            {value && value.length > 0 && (
                <Pressable onPress={() => onChangeText('')} style={styles.clearBtn}>
                    <Text style={styles.clearText}>✕</Text>
                </Pressable>
            )}
        </View>
    );
};

export default GameSearchBar;

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1a1a1a',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#333333',
        paddingHorizontal: 12,
        marginBottom: 16,
        height: 48,
    },
    icon: {
        fontSize: 16,
        marginRight: 8,
    },
    input: {
        flex: 1,
        color: '#ffffff',
        fontSize: 15,
    },
    clearBtn: {
        paddingHorizontal: 6,
    },
    clearText: {
        color: '#888888',
        fontSize: 15,
    },
});
