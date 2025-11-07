import React from 'react';
import { WebView } from 'react-native-webview';
import { View, ActivityIndicator, Alert } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { verifyBookingPayment } from '@/services/verifyrazorpay';


export default function RazorpayWebViewScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();

  const { orderId, amount, bookingId, currency, prefill, razorpayKey, bookingDbId } = route.params;
  console.log('🎯 Route params →', route.params);


  const htmlContent = `
    <html>
      <body>
        <script src="https://checkout.razorpay.com/v1/checkout.js"></script>
        <script>
          var options = {
            key: "${razorpayKey}",
            amount: "${parseInt(amount)}",
            currency: "${currency}",
            name: "Join Cab",
            description: "Booking ID: ${bookingId}",
            order_id: "${orderId}",
            prefill: ${JSON.stringify(prefill)},
            theme: { color: "#1976d2" },
            handler: function (response) {
              // Send complete Razorpay response back to React Native
              window.ReactNativeWebView.postMessage(JSON.stringify(response));
            },
            modal: {
              ondismiss: function(){
                window.ReactNativeWebView.postMessage(JSON.stringify({ cancelled: true }));
              }
            }
          };
          var rzp1 = new Razorpay(options);
          rzp1.open();
        </script>
      </body>
    </html>
  `;

  const handlePaymentVerification = async (data: any) => {
    try {
      console.log('🧾 Verifying payment with backend →', data);

      const response = await verifyBookingPayment({
        razorpay_payment_id: data.razorpay_payment_id,
        razorpay_order_id: data.razorpay_order_id,
        razorpay_signature: data.razorpay_signature,
        bookingDbId, // must be passed from route params
      });

      console.log('✅ Payment verification success →', response);

      Alert.alert('Payment Verified ✅', response.message || 'Your booking is confirmed!');
      navigation.goBack();
    } catch (error: any) {
      console.error('❌ Payment verification failed →', error);
      Alert.alert('Verification Failed', error.message || 'Unable to verify payment.');
    }
  };

  return (
    <WebView
      originWhitelist={['*']}
      source={{ html: htmlContent }}
      javaScriptEnabled
      startInLoadingState
      renderLoading={() => (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#1976d2" />
        </View>
      )}
      onMessage={(event) => {
        try {
          const data = JSON.parse(event.nativeEvent.data);

          if (data.cancelled) {
            Alert.alert('Payment Cancelled', 'You cancelled the payment.');
            navigation.goBack();
            return;
          }

          if (data.razorpay_payment_id) {
            console.log('✅ Payment Success →', data);
            console.log('🧾 Signature →', data.razorpay_signature);

            // 🔹 Call backend verification API
            handlePaymentVerification(data);
          } else {
            Alert.alert('Payment Failed', 'Oops, something went wrong.');
          }
        } catch (err) {
          console.error('Payment Error:', err);
          Alert.alert('Payment Error', 'Unexpected issue occurred.');
        }
      }}
    />
  );
}
