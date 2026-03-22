import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Pressable, Text } from 'react-native';

const GameInput = ({ onAddGame }) => {
    const [enteredGame, setEnteredGame] = useState('');

    const addGameHandler = () => {
        if (enteredGame.trim().length === 0) return;
        onAddGame(enteredGame.trim());
        setEnteredGame('');
    };

    return (
        <View style={styles.container}>
            <TextInput
                placeholder="Game title..."
                placeholderTextColor="#888888"
                style={styles.input}
                onChangeText={setEnteredGame}
                value={enteredGame}
                returnKeyType="done"
                onSubmitEditing={addGameHandler}
            />
            <Pressable
                style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
                onPress={addGameHandler}
            >
                <Text style={styles.buttonText}>ADD</Text>
            </Pressable>
        </View>
    );
};

export default GameInput;

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 20,
    },
    input: {
        flex: 1,
        backgroundColor: '#1a1a1a',
        color: '#ffffff',
        borderRadius: 8,
        paddingHorizontal: 14,
        paddingVertical: 10,
        fontSize: 15,
        borderWidth: 1,
        borderColor: '#333333',
    },
    button: {
        backgroundColor: '#b30000',
        borderRadius: 8,
        paddingHorizontal: 18,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonPressed: {
        opacity: 0.8,
    },
    buttonText: {
        color: '#ffffff',
        fontWeight: '700',
        fontSize: 13,
        letterSpacing: 0.5,
    },
});
