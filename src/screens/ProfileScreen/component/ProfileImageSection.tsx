import React, { useState } from 'react';
import { StyleSheet, View, TouchableOpacity, Modal } from 'react-native';
import { ThemedText } from '@/components/themed';
import { scaleFont, scaleHeight, scaleWidth } from '@/theme/scaling.constant';
import { Feather } from '@expo/vector-icons';
import profile from'@/assets/images/profile.png';
import { MaterialCommunityIcons } from '@expo/vector-icons';


export default function ProfileImageSection() {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={styles.profileImageContainer}>
      {/* Profile Icon */}
      <View style={styles.profileIconWrapper}>
        <Feather name="user" size={scaleFont(80)} color="#333333" />
      </View>
      {/* Pencil Icon */}
      <TouchableOpacity
        style={styles.pencilButton}
        onPress={() => setModalVisible(true)}
      >
        <MaterialCommunityIcons name="pencil" size={scaleFont(20)} color="#000000" />
      </TouchableOpacity>

      {/* Upload Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <ThemedText style={styles.modalTitle}>Select file to upload</ThemedText>
            <TouchableOpacity
              style={styles.modalOption}
              onPress={() => {
                // Handle take photo
                setModalVisible(false);
              }}
            >
              <ThemedText style={styles.modalOptionText}>Take Photo</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.modalOption}
              onPress={() => {
                // Handle select photo from library
                setModalVisible(false);
              }}
            >
              <ThemedText style={styles.modalOptionText}>Select Photo from Library</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.modalCancel}
              onPress={() => setModalVisible(false)}
            >
              <ThemedText style={styles.modalCancelText}>Cancel</ThemedText>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  profileImageContainer: {
  
    alignItems: 'center',
    // marginTop: -scaleHeight(20), // Half of profile icon overlaps header
    zIndex: 2, // Ensure profile image is above header
  },
  profileIconWrapper: {
      borderWidth: 2,
    borderColor: '#FFFFFF',

    width: scaleWidth(100),
    height: scaleWidth(100),
    borderRadius: scaleWidth(60),
    backgroundColor:'#ffb300',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pencilButton: {
    position: 'absolute',
    bottom: 0,
    right: scaleWidth(130),
    width: scaleWidth(35),
    height: scaleWidth(35),
    borderRadius: scaleWidth(20),
    backgroundColor: '#ff0015df',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    width: scaleWidth(300),
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: scaleWidth(20),
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: scaleFont(18),
    fontWeight: '600',
    marginBottom: scaleHeight(20),
  },
  modalOption: {
    paddingVertical: scaleHeight(15),
    width: '100%',
    alignItems: 'center',
  },
  modalOptionText: {
    fontSize: scaleFont(16),
    color: '#333333',
  },
  modalCancel: {
    marginTop: scaleHeight(20),
  },
  modalCancelText: {
    fontSize: scaleFont(16),
    color: '#FF0000',
  },
});