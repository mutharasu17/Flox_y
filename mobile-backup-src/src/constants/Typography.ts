import { Platform } from 'react-native';

const isIOS = Platform.OS === 'ios';

export default {
    fontFamily: {
        regular: isIOS ? 'System' : 'Roboto',
        medium: isIOS ? 'System' : 'Roboto-Medium',
        bold: isIOS ? 'System' : 'Roboto-Bold',
    },

    fontSize: {
        xs: 10,
        sm: 12,
        base: 14,
        md: 16,
        lg: 18,
        xl: 20,
        xxl: 24,
        xxxl: 28,
    },

    fontWeight: {
        regular: '400' as const,
        medium: '500' as const,
        semibold: '600' as const,
        bold: '700' as const,
    },

    lineHeight: {
        tight: 1.2,
        normal: 1.5,
        relaxed: 1.6,
        loose: 1.8,
    },
};
