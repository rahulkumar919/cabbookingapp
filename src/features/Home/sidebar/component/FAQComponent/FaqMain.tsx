
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import FaqList from './FaqList';
import ThemedView from '@/components/themed/ThemedView';




export default function FAQMain() {


  return (
    <ThemedView style={styles.container}>
  <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

<FaqList
  data={[
    {
      heading: 'Is Local?',
      subItems: [
        { text: 'Verified by GPS location.' },
        { text: 'Confirmed via address proof.' },
        { text: 'Might be accessing via VPN.' },
        { text: 'Could be traveling temporarily.' },
      ],
    },
    {
      heading: 'No, the user is not local.',
    },
  ]}
/>

      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 70,
    borderTopRightRadius: 70,
    marginTop: scaleHeight(30),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,


  },
  scrollContent: {
    paddingHorizontal: scaleWidth(24),
    paddingVertical: scaleHeight(30),
  },
  inputWrapper: {
    marginBottom: scaleHeight(40),

  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scaleHeight(8),
  },
  label: {
    fontSize: scaleFont(18),
    fontWeight: '600',
  color: '#000000',
    // color: '#333',/
  },
  required: {
    fontSize: scaleFont(16),
    color: '#000',
    marginLeft: 4,
    marginTop: -5,
  },
  input: {
    fontSize: scaleFont(13),
    paddingVertical: scaleHeight(10),
    color: '#000',
    borderBottomWidth: 0.4,
    borderBottomColor:'#000000',
  },
  underline: {
    height: 0.4,
    backgroundColor: '#000000',
  },
  contactWrapper: {
    marginTop: scaleHeight(30),
    marginBottom: scaleHeight(10),
  },
 contactRow: {
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: scaleHeight(18),
  paddingVertical: scaleHeight(6),
},
 contactWrapper1: {

    marginBottom: scaleHeight(20),
  },
 contactRow1: {
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: scaleHeight(12),
  // paddingVertical: scaleHeight(6),
},
contactRowUnderline: {
  borderBottomWidth: 0.4,
  borderBottomColor: '#000000',
  paddingBottom: scaleHeight(16),
  
},
contactTextLabel: {
  fontSize: scaleFont(18),
  color: '#000000',
  marginLeft: scaleWidth(8),
  fontWeight: '600',
},

  contactBold: {
    fontWeight: '700',
    color: '#000',
  },
});
