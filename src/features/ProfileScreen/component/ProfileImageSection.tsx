
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import React, { useState } from 'react';
import { Image, Modal, StyleSheet, TouchableOpacity, View, TouchableWithoutFeedback } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import profileimage from "@/assets/images/profileimageupload.png";
import { AntDesign, MaterialCommunityIcons } from '@expo/vector-icons';
import customColors from '@/shared/theme/style.constant';
import ThemedText from '@/components/themed/ThemedText';

export default function ProfileImageSection() {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // 📸 Take photo from camera
  const handleTakePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      alert('Camera permission is required!');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
    setModalVisible(false);
  };

  // 🖼️ Select photo from gallery
  const handleSelectFromLibrary = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      alert('Gallery permission is required!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
    setModalVisible(false);
  };

  return (
    <View style={styles.profileImageContainer}>
      {/* Profile Icon */}
      <View style={styles.profileIconWrapper}>
        <Image
          source={selectedImage ? { uri: selectedImage } : profileimage}
          style={styles.image}
          resizeMode="cover"
        />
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
        animationType="fade"
        transparent
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={styles.modalContainer}>
                <ThemedText style={styles.modalTitle}>Select file to upload</ThemedText>

                <TouchableOpacity style={styles.modalOption} onPress={handleTakePhoto}>
                  <View>
                    <AntDesign name="camera" size={24} color="#f12a2a" />
                  </View>
                  <ThemedText style={styles.modalOptionText}>Take Photo</ThemedText>
                </TouchableOpacity>

                <TouchableOpacity style={styles.modalOption} onPress={handleSelectFromLibrary}>
                  <ThemedText style={styles.modalOptionText}>Select Photo from Library</ThemedText>
                </TouchableOpacity>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  profileImageContainer: {
    alignItems: 'center',
    marginBottom: scaleHeight(10),
    zIndex: 2,
  },
  profileIconWrapper: {
    borderWidth: 2,
    borderColor: '#FFFFFF',
    width: scaleWidth(100),
    height: scaleHeight(100),
    borderRadius: scaleWidth(60),
    backgroundColor: customColors.main,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pencilButton: {
    position: 'absolute',
    bottom: 0,
    right: scaleWidth(130),
    width: scaleWidth(35),
    height: scaleHeight(35),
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
    borderRadius: scaleWidth(10),
    padding: scaleWidth(20),
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: scaleFont(18),
    fontWeight: '700',
    marginBottom: scaleHeight(20),
  },
  modalOption: {
    display: 'flex',
    flexDirection: 'row',
    paddingVertical: scaleHeight(15),
    width: '100%',
    alignItems: 'center',
  },
  modalOptionText: {
    fontSize: scaleFont(16),
    color: '#333333',
  },
  image: {
    marginTop: scaleHeight(10),
    width: scaleWidth(90),
    height: scaleHeight(90),
    borderRadius: scaleWidth(45),
  },
});
