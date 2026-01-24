# FaithConnect Mobile - Complete Implementation Code
# Phase 1: Foundation - Constants & Design System

This document contains all the code for implementing the FaithConnect mobile app.
Copy each file to the specified location in your mobile/ directory.

---

## File: mobile/constants/Colors.js

```javascript
/**
 * FaithConnect Color Palette
 * Based on UX Blueprint - Peaceful, Spiritual, Premium
 */

export default {
  // Primary Colors
  primary: '#1A365D',        // Deep Blue
  primaryLight: '#2D4A7C',
  primaryDark: '#0F2744',
  
  // Accent Colors
  gold: '#D4AF37',           // Warm Gold
  goldLight: '#E5C158',
  goldDark: '#B8941F',
  
  // Neutral Colors
  white: '#F7FAFC',
  offWhite: '#EDF2F7',
  lightGray: '#E2E8F0',
  gray: '#CBD5E0',
  darkGray: '#4A5568',
  charcoal: '#2D3748',
  black: '#1A202C',
  
  // Semantic Colors
  success: '#38A169',        // Green
  successLight: '#48BB78',
  error: '#E53E3E',          // Red
  errorLight: '#FC8181',
  warning: '#DD6B20',        // Orange
  warningLight: '#ED8936',
  info: '#3182CE',           // Blue
  infoLight: '#4299E1',
  
  // Background Colors
  background: '#F7FAFC',
  backgroundDark: '#EDF2F7',
  surface: '#FFFFFF',
  overlay: 'rgba(26, 32, 44, 0.5)',
  
  // Text Colors
  textPrimary: '#1A202C',
  textSecondary: '#4A5568',
  textTertiary: '#A0AEC0',
  textInverse: '#FFFFFF',
  
  // Border Colors
  border: '#E2E8F0',
  borderDark: '#CBD5E0',
  
  // Tab Colors
  tabActive: '#D4AF37',
  tabInactive: '#A0AEC0',
  
  // Category Colors (for events, prayers)
  worship: '#D4AF37',        // Gold
  youth: '#3182CE',          // Blue
  community: '#38A169',      // Green
  healing: '#9F7AEA',        // Purple
  family: '#ED8936',         // Orange
  guidance: '#4299E1',       // Light Blue
  thanksgiving: '#F6AD55',   // Light Orange
  financial: '#48BB78',      // Light Green
  
  // Gradient Colors
  gradientStart: '#1A365D',
  gradientEnd: '#2D4A7C',
  gradientGoldStart: '#D4AF37',
  gradientGoldEnd: '#B8941F',
  
  // Shadow Colors
  shadowLight: 'rgba(0, 0, 0, 0.1)',
  shadowMedium: 'rgba(0, 0, 0, 0.15)',
  shadowDark: 'rgba(0, 0, 0, 0.2)',
  
  // Status Colors
  online: '#38A169',
  offline: '#A0AEC0',
  away: '#DD6B20',
  
  // Badge Colors
  badgeRed: '#E53E3E',
  badgeGreen: '#38A169',
  badgeBlue: '#3182CE',
  badgeGold: '#D4AF37',
};
```

---

## File: mobile/constants/Typography.js

```javascript
/**
 * FaithConnect Typography System
 * Platform-specific fonts with fallbacks
 */

import { Platform } from 'react-native';

const isIOS = Platform.OS === 'ios';

export default {
  // Font Families
  fontFamily: {
    regular: isIOS ? 'System' : 'Roboto',
    medium: isIOS ? 'System' : 'Roboto-Medium',
    bold: isIOS ? 'System' : 'Roboto-Bold',
    light: isIOS ? 'System' : 'Roboto-Light',
  },
  
  // Font Sizes
  fontSize: {
    xs: 10,
    sm: 12,
    base: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 28,
    huge: 32,
    massive: 40,
  },
  
  // Font Weights
  fontWeight: {
    light: '300',
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },
  
  // Line Heights
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.6,
    loose: 1.8,
    extraLoose: 2.0,
  },
  
  // Letter Spacing
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
    wider: 1,
    widest: 1.5,
  },
  
  // Text Styles (Predefined combinations)
  styles: {
    // Headings
    h1: {
      fontFamily: isIOS ? 'System' : 'Roboto-Bold',
      fontSize: 32,
      fontWeight: '700',
      lineHeight: 40,
      letterSpacing: -0.5,
    },
    h2: {
      fontFamily: isIOS ? 'System' : 'Roboto-Bold',
      fontSize: 28,
      fontWeight: '700',
      lineHeight: 36,
      letterSpacing: -0.5,
    },
    h3: {
      fontFamily: isIOS ? 'System' : 'Roboto-Bold',
      fontSize: 24,
      fontWeight: '700',
      lineHeight: 32,
    },
    h4: {
      fontFamily: isIOS ? 'System' : 'Roboto-Bold',
      fontSize: 20,
      fontWeight: '600',
      lineHeight: 28,
    },
    h5: {
      fontFamily: isIOS ? 'System' : 'Roboto-Medium',
      fontSize: 18,
      fontWeight: '600',
      lineHeight: 24,
    },
    h6: {
      fontFamily: isIOS ? 'System' : 'Roboto-Medium',
      fontSize: 16,
      fontWeight: '600',
      lineHeight: 22,
    },
    
    // Body Text
    bodyLarge: {
      fontFamily: isIOS ? 'System' : 'Roboto',
      fontSize: 18,
      fontWeight: '400',
      lineHeight: 28,
    },
    body: {
      fontFamily: isIOS ? 'System' : 'Roboto',
      fontSize: 16,
      fontWeight: '400',
      lineHeight: 24,
    },
    bodySmall: {
      fontFamily: isIOS ? 'System' : 'Roboto',
      fontSize: 14,
      fontWeight: '400',
      lineHeight: 20,
    },
    
    // Labels & Captions
    label: {
      fontFamily: isIOS ? 'System' : 'Roboto-Medium',
      fontSize: 14,
      fontWeight: '500',
      lineHeight: 20,
    },
    caption: {
      fontFamily: isIOS ? 'System' : 'Roboto',
      fontSize: 12,
      fontWeight: '400',
      lineHeight: 16,
    },
    captionBold: {
      fontFamily: isIOS ? 'System' : 'Roboto-Medium',
      fontSize: 12,
      fontWeight: '600',
      lineHeight: 16,
    },
    
    // Buttons
    button: {
      fontFamily: isIOS ? 'System' : 'Roboto-Medium',
      fontSize: 16,
      fontWeight: '600',
      lineHeight: 24,
      letterSpacing: 0.5,
    },
    buttonSmall: {
      fontFamily: isIOS ? 'System' : 'Roboto-Medium',
      fontSize: 14,
      fontWeight: '600',
      lineHeight: 20,
      letterSpacing: 0.5,
    },
    
    // Special
    overline: {
      fontFamily: isIOS ? 'System' : 'Roboto-Medium',
      fontSize: 10,
      fontWeight: '600',
      lineHeight: 16,
      letterSpacing: 1.5,
      textTransform: 'uppercase',
    },
  },
};
```

---

## File: mobile/constants/Spacing.js

```javascript
/**
 * FaithConnect Spacing System
 * Consistent spacing tokens for layouts
 */

export default {
  // Base spacing unit (4px)
  unit: 4,
  
  // Spacing Scale
  xs: 4,      // Extra small
  sm: 8,      // Small
  md: 16,     // Medium (base)
  lg: 24,     // Large
  xl: 32,     // Extra large
  xxl: 40,    // 2X large
  xxxl: 48,   // 3X large
  huge: 64,   // Huge
  massive: 80, // Massive
  
  // Padding Presets
  padding: {
    screen: 16,           // Standard screen padding
    card: 16,             // Card internal padding
    section: 24,          // Section spacing
    component: 12,        // Component spacing
    tight: 8,             // Tight spacing
    comfortable: 20,      // Comfortable spacing
  },
  
  // Margin Presets
  margin: {
    small: 8,
    medium: 16,
    large: 24,
    section: 32,
  },
  
  // Gap Presets (for flexbox/grid)
  gap: {
    tiny: 4,
    small: 8,
    medium: 12,
    large: 16,
    xlarge: 24,
  },
  
  // Border Radius
  borderRadius: {
    none: 0,
    small: 8,
    medium: 12,
    large: 16,
    xlarge: 20,
    round: 50,
    circle: 9999,
  },
  
  // Icon Sizes
  iconSize: {
    tiny: 16,
    small: 20,
    medium: 24,
    large: 32,
    xlarge: 40,
    huge: 48,
  },
  
  // Avatar Sizes
  avatarSize: {
    tiny: 24,
    small: 32,
    medium: 48,
    large: 64,
    xlarge: 80,
    huge: 120,
  },
  
  // Button Heights
  buttonHeight: {
    small: 36,
    medium: 44,
    large: 52,
  },
  
  // Input Heights
  inputHeight: {
    small: 36,
    medium: 44,
    large: 52,
  },
  
  // Tab Bar
  tabBar: {
    height: 60,
    iconSize: 24,
  },
  
  // Header
  header: {
    height: 56,
  },
  
  // Mini Player
  miniPlayer: {
    height: 60,
  },
  
  // Card Dimensions
  card: {
    minHeight: 120,
    imageAspectRatio: 16 / 9,
  },
};
```

---

## File: mobile/constants/Shadows.js

```javascript
/**
 * FaithConnect Shadow System
 * Platform-specific shadow definitions
 */

import { Platform } from 'react-native';

const isIOS = Platform.OS === 'ios';

export default {
  // Card Shadows
  card: isIOS
    ? {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      }
    : {
        elevation: 3,
      },
  
  // Modal Shadows
  modal: isIOS
    ? {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 16,
      }
    : {
        elevation: 8,
      },
  
  // Button Shadows
  button: isIOS
    ? {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
      }
    : {
        elevation: 2,
      },
  
  // Small Shadow
  small: isIOS
    ? {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 2,
      }
    : {
        elevation: 1,
      },
  
  // Medium Shadow
  medium: isIOS
    ? {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.12,
        shadowRadius: 6,
      }
    : {
        elevation: 4,
      },
  
  // Large Shadow
  large: isIOS
    ? {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.16,
        shadowRadius: 12,
      }
    : {
        elevation: 6,
      },
  
  // Extra Large Shadow
  xlarge: isIOS
    ? {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 20,
      }
    : {
        elevation: 10,
      },
  
  // No Shadow
  none: isIOS
    ? {
        shadowColor: 'transparent',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0,
        shadowRadius: 0,
      }
    : {
        elevation: 0,
      },
  
  // Floating Action Button
  fab: isIOS
    ? {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      }
    : {
        elevation: 6,
      },
  
  // Tab Bar Shadow
  tabBar: isIOS
    ? {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      }
    : {
        elevation: 8,
      },
  
  // Header Shadow
  header: isIOS
    ? {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
      }
    : {
        elevation: 4,
      },
};
```

---

## File: mobile/constants/Icons.js

```javascript
/**
 * FaithConnect Icon Mappings
 * Using Expo Vector Icons
 */

export default {
  // Tab Bar Icons
  tabs: {
    sermons: 'book-open-outline',
    sermonsActive: 'book-open',
    events: 'calendar-outline',
    eventsActive: 'calendar',
    music: 'musical-notes-outline',
    musicActive: 'musical-notes',
    prayer: 'hands-pray',
    prayerActive: 'hands-pray',
    profile: 'person-outline',
    profileActive: 'person',
  },
  
  // Navigation Icons
  navigation: {
    back: 'arrow-back',
    close: 'close',
    menu: 'menu',
    more: 'ellipsis-vertical',
    search: 'search',
    filter: 'filter',
    settings: 'settings-outline',
  },
  
  // Action Icons
  actions: {
    like: 'heart-outline',
    liked: 'heart',
    comment: 'chatbubble-outline',
    share: 'share-social-outline',
    download: 'download-outline',
    downloaded: 'checkmark-circle',
    bookmark: 'bookmark-outline',
    bookmarked: 'bookmark',
    add: 'add',
    edit: 'create-outline',
    delete: 'trash-outline',
    send: 'send',
    report: 'flag-outline',
    block: 'ban-outline',
  },
  
  // Media Icons
  media: {
    play: 'play',
    pause: 'pause',
    stop: 'stop',
    forward: 'play-forward',
    backward: 'play-back',
    skipForward: 'play-skip-forward',
    skipBackward: 'play-skip-back',
    shuffle: 'shuffle',
    repeat: 'repeat',
    repeatOne: 'repeat-outline',
    volume: 'volume-high',
    volumeMute: 'volume-mute',
    lyrics: 'document-text-outline',
  },
  
  // Social Icons
  social: {
    follow: 'person-add-outline',
    following: 'person-add',
    message: 'chatbubbles-outline',
    notification: 'notifications-outline',
    notificationActive: 'notifications',
  },
  
  // Content Icons
  content: {
    sermon: 'book-outline',
    event: 'calendar-outline',
    music: 'musical-note-outline',
    prayer: 'hand-right-outline',
    video: 'videocam-outline',
    audio: 'mic-outline',
    image: 'image-outline',
    document: 'document-outline',
  },
  
  // Status Icons
  status: {
    success: 'checkmark-circle',
    error: 'close-circle',
    warning: 'warning',
    info: 'information-circle',
    loading: 'hourglass-outline',
    offline: 'cloud-offline-outline',
    online: 'cloud-done-outline',
  },
  
  // Category Icons
  categories: {
    worship: 'musical-notes',
    youth: 'people',
    community: 'heart',
    healing: 'medkit',
    family: 'home',
    guidance: 'compass',
    thanksgiving: 'gift',
    financial: 'cash',
  },
  
  // Utility Icons
  utility: {
    calendar: 'calendar',
    clock: 'time-outline',
    location: 'location-outline',
    phone: 'call-outline',
    email: 'mail-outline',
    link: 'link-outline',
    camera: 'camera-outline',
    gallery: 'images-outline',
    lock: 'lock-closed-outline',
    unlock: 'lock-open-outline',
    eye: 'eye-outline',
    eyeOff: 'eye-off-outline',
    checkmark: 'checkmark',
    chevronRight: 'chevron-forward',
    chevronLeft: 'chevron-back',
    chevronDown: 'chevron-down',
    chevronUp: 'chevron-up',
  },
};
```

---

**Phase 1 Complete!** ✅

Next, I'll continue with Phase 2: Core Components in the next document section.

Would you like me to continue with the remaining phases?
