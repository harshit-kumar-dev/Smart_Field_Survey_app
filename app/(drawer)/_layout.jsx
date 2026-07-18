import { Drawer } from 'expo-router/drawer';

export default function DrawerLayout() {
  return (
    <Drawer screenOptions={{ 
      headerShown: true,
      headerStyle: { backgroundColor: '#798777' },
      headerTintColor: '#F8EDE3',
      drawerActiveTintColor: '#798777',
      drawerActiveBackgroundColor: '#BDD2B6',
      drawerStyle: { backgroundColor: '#F8EDE3' },
    }}>
      <Drawer.Screen
        name="(tabs)"
        options={{
          drawerLabel: 'Dashboard',
          title: 'Smart Field Survey',
        }}
      />
      <Drawer.Screen
        name="camera"
        options={{
          drawerLabel: 'Camera',
          title: 'Camera',
        }}
      />
      <Drawer.Screen
        name="location"
        options={{
          drawerLabel: 'Location',
          title: 'Location',
        }}
      />
      <Drawer.Screen
        name="contacts"
        options={{
          drawerLabel: 'Contacts',
          title: 'Contacts',
        }}
      />
      <Drawer.Screen
        name="clipboard"
        options={{
          drawerLabel: 'Clipboard',
          title: 'Clipboard',
        }}
      />
    </Drawer>
  );
}
