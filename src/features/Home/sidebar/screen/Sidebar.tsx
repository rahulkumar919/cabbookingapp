import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import LogOutButton from '../../Maintab/utils/LogoutButton';


const menuItems = [
  { title: 'Home', route: 'Home' },
  { title: 'Profile', route: 'Profile' },
  { title: 'Your Trips', route: 'PaymentsScreen' },
  { title: 'Trip Planner', route: 'WalletScreen' },
  { title: 'FAQ', route: 'NotificationsScreen' },
  { title: 'Refer and Earn', route: 'OffersScreen' },
  { title: 'Privacy Policy', route: 'HelpScreen' },
  { title: 'Refund Policy', route: 'AboutScreen' },
  { title: 'Terms of Use', route: 'SettingsScreen' },
    { title: 'Contact Us', route: 'SettingsScreen' },
];

export default function DrawerMenu({ onClose }: { onClose: () => void }) {
  const navigation = useNavigation();

  const handleNavigate = (route: string) => {
    onClose();
    setTimeout(() => {
      navigation.navigate(route as never);
    }, 200);
  };

  return (
    <View style={styles.drawerContainer}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.userName}>Chetan Singh</Text>
        <Text style={styles.userEmail}>siradhanachetan14@gmail.com</Text>
      </View>

      {/* Menu Items + Logout */}
      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.title}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            onPress={() => handleNavigate(item.route)}
            activeOpacity={0.7}
          >
            <View style={{ marginTop: index === 0 ? scaleHeight(20) : 0 }}>
                 <View
              style={[
                styles.menuItem,
                { backgroundColor: index % 2 === 0 ? '#f0f0f0' : '#fff' },
              ]}
            >
              <Text style={styles.menuText}>{item.title}</Text>
            </View>
            </View>
           
          </TouchableOpacity>
        )}
        ListFooterComponent={() => (
          <View style={styles.logoutWrapper}>
            <LogOutButton />
          </View>
        )}
        contentContainerStyle={{ paddingTop: 0, paddingBottom: scaleHeight(20) }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#fdb813',
    paddingVertical: scaleHeight(30),
    paddingHorizontal: scaleWidth(20),
  },
  userName: {
    fontSize: scaleFont(22),
     flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userEmail: {
    fontSize: scaleFont(16),
    marginTop: scaleHeight(5),
  },
  menuItem: {
    
    paddingVertical: scaleHeight(12),
    paddingHorizontal: scaleWidth(20),
  },
  menuText: {
    fontSize: scaleFont(16),
  },
  logoutWrapper: {
    marginTop: scaleHeight(10), // slight gap above logout button
    paddingHorizontal: scaleWidth(20),
  },
});
