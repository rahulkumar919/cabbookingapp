import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Pressable,
} from 'react-native';
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import { Feather } from '@expo/vector-icons';
import customColors from '@/shared/theme/style.constant';

interface TermsAndDiscountSectionProps {
  onApplyCoupon?: (coupon: string) => void;
  onToggleBillingInfo?: () => void;
}

export default function TermsAndDiscountSection({
  onApplyCoupon,
}: TermsAndDiscountSectionProps) {
  const [selectedOption, setSelectedOption] = useState<'rewards' | 'coupon' | null>(null);
  const [showCouponInput, setShowCouponInput] = useState(false);
  const [showBillingInfo, setShowBillingInfo] = useState(false);
  const [coupon, setCoupon] = useState('');

  const [addOns, setAddOns] = useState<string[]>([]);

  const toggleAddOn = (item: string) => {
    setAddOns((prev) =>
      prev.includes(item) ? prev.filter((a) => a !== item) : [...prev, item]
    );
  };

  return (
    <View style={styles.container}>
      {/* Heading */}
      <Text style={styles.heading}>Other Terms</Text>

      {/* Coupon Section */}
      <TouchableOpacity
        onPress={() => setSelectedOption(selectedOption === null ? 'rewards' : null)}
      >
        <Text style={styles.yellowText}>Have coupon / rewards discount?</Text>
      </TouchableOpacity>

      {selectedOption !== null && (
        <View style={styles.optionContainer}>
          {/* Option 1 */}
          <TouchableOpacity
            style={styles.optionRow}
            onPress={() => {
              setSelectedOption('rewards');
              setShowCouponInput(false);
            }}
          >
            <Feather
              name={selectedOption === 'rewards' ? 'disc' : 'circle'}
              size={scaleFont(20)}
              color={customColors.main}
            />
            <Text style={styles.optionText}>Rewards Discount - ₹200</Text>
          </TouchableOpacity>

          {/* Option 2 */}
          <TouchableOpacity
            style={styles.optionRow}
            onPress={() => {
              setSelectedOption('coupon');
              setShowCouponInput(true);
            }}
          >
            <Feather
              name={selectedOption === 'coupon' ? 'disc' : 'circle'}
              size={scaleFont(20)}
              color={customColors.main}
            />
            <Text style={styles.optionText}>Apply Coupon</Text>
          </TouchableOpacity>

          {showCouponInput && (
            <View style={styles.couponRow}>
              <TextInput
                placeholder=""
                placeholderTextColor=''
                value={coupon}
                onChangeText={setCoupon}
                style={styles.couponInput}
              />
              <TouchableOpacity
                style={styles.applyButton}
                onPress={() => onApplyCoupon?.(coupon)}
              >
                <Text style={styles.applyText}>Apply</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      )}

      {/* Billing Info */}
      <TouchableOpacity onPress={() => setShowBillingInfo(!showBillingInfo)}>
        <Text style={[styles.heading2, styles.smallUnderline]}>
          Have below Info?
        </Text>
      </TouchableOpacity>

      {showBillingInfo && (
        <View style={styles.billingContainer}>
          <Text style={styles.label}>Billing Name (if any)</Text>
          <TextInput style={styles.input} placeholder="" />
          <Text style={[styles.label, { marginTop: scaleHeight(10) }]}>
            GST (if any)
          </Text>
          <TextInput style={styles.input} placeholder="" />
          <Text style={styles.note}>* GST cannot be modified later</Text>
        </View>
      )}

      {/* Add-on Service */}
      <Text style={[styles.heading3, styles.smallUnderline]}>
        Add on service (optional)
      </Text>

      <View style={styles.addOnContainer}>
        {['WiFi', 'Snacks', 'Extra Luggage', 'Music System', 'AC'].map((item) => (
          <Pressable
            key={item}
            style={styles.checkboxRow}
            onPress={() => toggleAddOn(item)}
          >
            <View style={styles.checkbox}>
              {addOns.includes(item) && (
                <Feather name="check" size={scaleFont(16)} color={customColors.main} />
              )}
            </View>
            <Text style={styles.checkboxText}>{item}</Text>
          </Pressable>
        ))}
      </View>

      {/* Agreement */}
      <Text style={styles.agreementText}>
        * I agree with the{' '}
        <Text style={styles.link}>Terms of Use</Text> and{' '}
        <Text style={styles.link}>Cancellation Policy</Text>.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // backgroundColor: '#fff',
    padding: scaleWidth(16),
    borderRadius: scaleWidth(8),
  },
  heading: {
    fontSize: scaleFont(22),
    fontWeight: '700',
    color: '#000',
    borderBottomWidth: 1,
    borderBottomColor: '#000',
    alignSelf: 'center',
    marginVertical: scaleHeight(15)
  },
  heading2: {
    fontSize: scaleFont(18),
    fontWeight: '400',
    color: '#000',
    borderBottomWidth: 1,
    borderBottomColor: '#000',
    alignSelf: 'center',
  },
  heading3: {
    fontSize: scaleFont(15),
    // fontWeight: '700',
    color: '#000',
    borderBottomWidth: 1,
    borderBottomColor: '#000',
    alignSelf: 'center',
    // paddingBottom: 2,
  },
  smallUnderline: {
    marginTop: scaleHeight(16),
  },
  yellowText: {
    alignSelf: 'center',
    color: customColors.main,
    fontWeight: '600',
    marginTop: scaleHeight(10),
    fontSize: scaleFont(18),
  },
  optionContainer: {
    marginTop: scaleHeight(10),
    gap: scaleHeight(8),
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scaleWidth(8),
  },
  optionText: {
    color: '#000',
    fontSize: scaleFont(15),
  },
  couponRow: {
    borderWidth: scaleWidth(2),
    borderColor: customColors.main,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: scaleHeight(8),
    borderRadius: scaleWidth(30)
  },
  couponInput: {
    flex: 1,
    borderRadius: scaleWidth(6),
    paddingHorizontal: scaleWidth(10),
    paddingVertical: scaleHeight(6),
    color: '#000',
  },
  applyButton: {
    backgroundColor: customColors.main,
    paddingVertical: scaleHeight(10),
    paddingHorizontal: scaleWidth(36),
    margin: scaleHeight(4),
    borderRadius: scaleWidth(30),
    marginLeft: scaleWidth(10),
  },
  applyText: {
    color: '#000',
    fontWeight: '600',
  },
  billingContainer: {
    marginTop: scaleHeight(10),
  },
  label: {
    color: '#000',
    fontSize: scaleFont(14),
    marginBottom: scaleHeight(4),
  },
  input: {
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: scaleWidth(6),
    paddingHorizontal: scaleWidth(10),
    paddingVertical: scaleHeight(8),
    color: '#000',
  },
  note: {
    color: '#555',
    fontSize: scaleFont(12),
    marginTop: scaleHeight(4),
  },
  addOnContainer: {
    marginTop: scaleHeight(10),
    gap: scaleHeight(6),
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scaleWidth(30),
  },
  checkbox: {
    width: scaleWidth(20),
    height: scaleHeight(20),
    borderWidth: 1,
    borderColor: customColors.main,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxText: {
    color: '#000',
    fontSize: scaleFont(15),
  },
  agreementText: {
    marginTop: scaleHeight(16),
    color: '#000',
    fontSize: scaleFont(13),
  },
  link: {
    color: '#007AFF',
    textDecorationLine: 'underline',
  },
});
