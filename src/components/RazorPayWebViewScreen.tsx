import React from 'react';
import { WebView } from 'react-native-webview';
import { View, ActivityIndicator, Alert } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';

export default function RazorpayWebViewScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();

  const { orderId, amount, bookingId, currency, prefill, razorpayKey } = route.params;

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
            handler: function (response){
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
            console.log('✅ Payment Success:', data);
            Alert.alert('Payment Successful!', `Payment ID: ${data.razorpay_payment_id}`);
            // 🔹 You can call your backend verify endpoint here
            navigation.goBack();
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
