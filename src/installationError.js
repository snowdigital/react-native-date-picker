import { Platform } from 'react-native'

/** @param {string[]} message */
const getMessage = (message) => {
  return [
    '@snowdigital/react-native-date-picker is not installed correctly. Make sure you: ',
    '',
    ...message,
    '',
    'Please check or report issues here: ',
    'https://github.com/snowdigital/react-native-date-picker/issues',
    '',
    "To ignore this warning, add 'global.ignoreDatePickerWarning = true' to the top of your index file.",
  ].join('\n')
}

/** @type {Partial<Record<import('react-native').PlatformOSType, string>>} */
const messages = {
  ios: getMessage([
    "1. Installed pods if not using Expo (e.g. 'cd ios && pod install')",
    "2. Rebuilt the app (e.g. 'npx react-native run-ios' or 'npx expo run:ios')",
    '3. Are not using Expo Go (Expo Go is unsupported). See README for more info: https://github.com/snowdigital/react-native-date-picker',
  ]),
  android: getMessage([
    "1. Rebuilt the app (e.g. 'npx react-native run-android' or 'npx expo run:android')",
    '2. Are not using Expo Go (Expo Go is unsupported). See README for more info: https://github.com/snowdigital/react-native-date-picker',
  ]),
}

export const getInstallationErrorMessage = () =>
  messages[Platform.OS] ?? getMessage([])
