import React from 'react';
import { StyleSheet } from 'react-native';
import { ThemedView,} from '@/components/themed';
import { scaleHeight, } from '@/theme/scaling.constant';
import PickupDateTime from '../Pickupdatetime';


const OneWayForm = () => {
  return (
       <ThemedView style={styles.container}>
   <PickupDateTime/>
   {/* <ReturnDate/> */}
       </ThemedView>
  );
};
const styles = StyleSheet.create({
  container: {
    width: '100%',

    padding: scaleHeight(16),
    borderRadius: scaleHeight(12),
    gap: scaleHeight(40), // adds space between children
  },
});

export default OneWayForm;
