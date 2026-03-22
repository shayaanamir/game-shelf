import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Modal,
    Pressable,
} from 'react-native';

export default function CustomDrawer({ visible, onClose, onNavigate, currentScreen }) {
    return (
        <Modal
            visible={visible}
            transparent={true}
            animationType="slide"
            onRequestClose={onClose}
        >
            <Pressable style={styles.overlay} onPress={onClose}>
                <Pressable style={styles.drawer} onPress={(e) => e.stopPropagation()}>
                    <View style={styles.drawerContent}>
                        <Text style={styles.drawerTitle}>Menu</Text>

                        <TouchableOpacity
                            style={[
                                styles.drawerItem,
                                currentScreen === 'Home' && styles.activeItem
                            ]}
                            onPress={() => {
                                onNavigate('Home');
                                onClose();
                            }}
                        >
                            <Text style={[
                                styles.drawerItemText,
                                currentScreen === 'Home' && styles.activeItemText
                            ]}>
                                🏠 Home
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.drawerItem,
                                currentScreen === 'Profile' && styles.activeItem
                            ]}
                            onPress={() => {
                                onNavigate('Profile');
                                onClose();
                            }}
                        >
                            <Text style={[
                                styles.drawerItemText,
                                currentScreen === 'Profile' && styles.activeItemText
                            ]}>
                                👤 Profile
                            </Text>
                        </TouchableOpacity>
                    </View>
                </Pressable>
            </Pressable>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-start',
    },
    drawer: {
        width: '70%',
        height: '100%',
        backgroundColor: '#b30000',
        paddingTop: 50,
    },
    drawerContent: {
        flex: 1,
    },
    drawerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white',
        paddingHorizontal: 20,
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.2)',
        marginBottom: 10,
    },
    drawerItem: {
        paddingVertical: 15,
        paddingHorizontal: 20,
        borderLeftWidth: 4,
        borderLeftColor: 'transparent',
    },
    activeItem: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderLeftColor: '#ffffff',
    },
    drawerItemText: {
        fontSize: 18,
        color: 'white',
    },
    activeItemText: {
        color: '#ffffff',
        fontWeight: 'bold',
    },
});
