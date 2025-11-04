// src/shared/utils/toast.utils.ts
import Toast from 'react-native-toast-message';


type ToastType =
  | 'success'
  | 'error'
  | 'info'
  | 'bigSuccess'
  | 'bigError'
  | 'bigInfo';

interface ShowToastParams {
  type?: ToastType;
  text1: string;
  text2?: string;
  position?: 'top' | 'bottom';
  visibilityTime?: number;
  replaceExisting?: boolean;
}

const showToast = ({
  type = 'info',
  text1,
  text2 = '',
  position = 'top',
  visibilityTime = 1500,
  replaceExisting = true,
}: ShowToastParams) => {
  if (replaceExisting) Toast.hide();

  const isBig = type.startsWith('big');

  Toast.show({
    type,
    text1,
    text2,
    position: isBig ? 'top' : position,
    autoHide: !isBig,
    visibilityTime: isBig ? undefined : visibilityTime,
    swipeable: isBig,
  });
};

export const showSuccess = (text1: string, text2 = '', visibilityTime?: number) =>
  showToast({ type: 'success', text1, text2, visibilityTime });

export const showError = (text1: string, text2 = '', visibilityTime?: number) =>
  showToast({ type: 'error', text1, text2, visibilityTime });

export const showInfo = (text1: string, text2 = '', visibilityTime?: number) =>
  showToast({ type: 'info', text1, text2, visibilityTime });

export const showBigSuccess = (text1: string, text2 = '', visibilityTime?: number) =>
  showToast({ type: 'bigSuccess', text1, text2, visibilityTime });

export const showBigError = (text1: string, text2 = '', visibilityTime?: number) =>
  showToast({ type: 'bigError', text1, text2, visibilityTime });

export const showBigInfo = (text1: string, text2 = '', visibilityTime?: number) =>
  showToast({ type: 'bigInfo', text1, text2, visibilityTime });