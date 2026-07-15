import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { colors, fonts } from '../styles/style';

export default function TabsLayout() {
    return (
        <Tabs
            screenOptions={{
                headerStyle: { backgroundColor: colors.bg },
                headerTitleStyle: { color: colors.text, fontFamily: fonts.bold },
                headerShadowVisible: false,
                sceneStyle: { backgroundColor: colors.bg },
                tabBarStyle: {
                    backgroundColor: colors.bg,
                    borderTopColor: colors.border,
                },
                tabBarActiveTintColor: colors.accent,
                tabBarInactiveTintColor: colors.textMuted,
                tabBarLabelStyle: { fontFamily: fonts.medium },
            }}
        >
            <Tabs.Screen name='index'
                options={{
                    title: 'Home',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name='home' size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen name='hobbies'
                options={{
                    title: 'My Hobbies',
                    tabBarLabel: "Hobbies",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name='heart' size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen name='education'
                options={{
                    title: 'My Education',
                    tabBarLabel: "Education",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name='school' size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen name='mywork'
                options={{
                    title: 'My Work',
                    tabBarLabel: "My Work",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name='briefcase' size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen name='contact'
                options={{
                    title: 'Contact Us',
                    tabBarLabel: "Contact",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name='person' size={size} color={color} />
                    ),
                }}
            />
        </Tabs>
    );
}
