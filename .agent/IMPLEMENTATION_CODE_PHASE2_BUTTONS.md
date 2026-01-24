# FaithConnect Mobile - Implementation Code
# Phase 2: Core Components - Buttons

---

## File: mobile/components/buttons/PrimaryButton.js

```javascript
import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import Colors from '../../constants/Colors';
import Typography from '../../constants/Typography';
import Spacing from '../../constants/Spacing';
import Shadows from '../../constants/Shadows';

const PrimaryButton = ({
  title,
  onPress,
  disabled = false,
  loading = false,
  variant = 'solid', // 'solid' | 'outline' | 'ghost'
  size = 'medium', // 'small' | 'medium' | 'large'
  fullWidth = false,
  icon = null,
  style,
  textStyle,
}) => {
  const getButtonStyle = () => {
    const baseStyle = [styles.button];
    
    // Size styles
    if (size === 'small') baseStyle.push(styles.buttonSmall);
    if (size === 'large') baseStyle.push(styles.buttonLarge);
    
    // Variant styles
    if (variant === 'solid') {
      baseStyle.push(styles.buttonSolid);
      if (disabled) baseStyle.push(styles.buttonSolidDisabled);
    } else if (variant === 'outline') {
      baseStyle.push(styles.buttonOutline);
      if (disabled) baseStyle.push(styles.buttonOutlineDisabled);
    } else if (variant === 'ghost') {
      baseStyle.push(styles.buttonGhost);
    }
    
    // Full width
    if (fullWidth) baseStyle.push(styles.buttonFullWidth);
    
    // Custom style
    if (style) baseStyle.push(style);
    
    return baseStyle;
  };
  
  const getTextStyle = () => {
    const baseStyle = [styles.buttonText];
    
    // Size styles
    if (size === 'small') baseStyle.push(styles.buttonTextSmall);
    if (size === 'large') baseStyle.push(styles.buttonTextLarge);
    
    // Variant styles
    if (variant === 'solid') {
      baseStyle.push(styles.buttonTextSolid);
      if (disabled) baseStyle.push(styles.buttonTextSolidDisabled);
    } else if (variant === 'outline') {
      baseStyle.push(styles.buttonTextOutline);
      if (disabled) baseStyle.push(styles.buttonTextOutlineDisabled);
    } else if (variant === 'ghost') {
      baseStyle.push(styles.buttonTextGhost);
    }
    
    // Custom style
    if (textStyle) baseStyle.push(textStyle);
    
    return baseStyle;
  };
  
  return (
    <TouchableOpacity
      style={getButtonStyle()}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'solid' ? Colors.white : Colors.primary}
          size="small"
        />
      ) : (
        <>
          {icon && <View style={styles.iconContainer}>{icon}</View>}
          <Text style={getTextStyle()}>{title}</Text>
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Spacing.borderRadius.small,
    paddingHorizontal: Spacing.md,
    height: Spacing.buttonHeight.medium,
    ...Shadows.button,
  },
  buttonSmall: {
    height: Spacing.buttonHeight.small,
    paddingHorizontal: Spacing.sm,
  },
  buttonLarge: {
    height: Spacing.buttonHeight.large,
    paddingHorizontal: Spacing.lg,
  },
  buttonFullWidth: {
    width: '100%',
  },
  
  // Solid variant
  buttonSolid: {
    backgroundColor: Colors.primary,
  },
  buttonSolidDisabled: {
    backgroundColor: Colors.gray,
    ...Shadows.none,
  },
  
  // Outline variant
  buttonOutline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: Colors.primary,
    ...Shadows.none,
  },
  buttonOutlineDisabled: {
    borderColor: Colors.gray,
  },
  
  // Ghost variant
  buttonGhost: {
    backgroundColor: 'transparent',
    ...Shadows.none,
  },
  
  // Text styles
  buttonText: {
    ...Typography.styles.button,
  },
  buttonTextSmall: {
    ...Typography.styles.buttonSmall,
  },
  buttonTextLarge: {
    fontSize: Typography.fontSize.lg,
  },
  
  buttonTextSolid: {
    color: Colors.white,
  },
  buttonTextSolidDisabled: {
    color: Colors.textTertiary,
  },
  
  buttonTextOutline: {
    color: Colors.primary,
  },
  buttonTextOutlineDisabled: {
    color: Colors.gray,
  },
  
  buttonTextGhost: {
    color: Colors.primary,
  },
  
  iconContainer: {
    marginRight: Spacing.sm,
  },
});

export default PrimaryButton;
```

---

## File: mobile/components/buttons/SecondaryButton.js

```javascript
import React from 'react';
import PrimaryButton from './PrimaryButton';

const SecondaryButton = (props) => {
  return <PrimaryButton {...props} variant="outline" />;
};

export default SecondaryButton;
```

---

## File: mobile/components/buttons/IconButton.js

```javascript
import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../constants/Colors';
import Spacing from '../../constants/Spacing';

const IconButton = ({
  name,
  size = 24,
  color = Colors.textPrimary,
  onPress,
  disabled = false,
  style,
  backgroundColor,
  badge = false,
  badgeCount = 0,
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        backgroundColor && { backgroundColor },
        style,
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.6}
    >
      <Ionicons name={name} size={size} color={disabled ? Colors.gray : color} />
      {badge && badgeCount > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {badgeCount > 99 ? '99+' : badgeCount}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: 40,
    height: 40,
    borderRadius: Spacing.borderRadius.circle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: Colors.error,
    borderRadius: Spacing.borderRadius.circle,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: Colors.white,
    fontSize: 10,
    fontWeight: '600',
  },
});

export default IconButton;
```

---

## File: mobile/components/buttons/PrayButton.js

```javascript
import React, { useState } from 'react';
import { TouchableOpacity, Text, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../constants/Colors';
import Typography from '../../constants/Typography';
import Spacing from '../../constants/Spacing';

const PrayButton = ({ isPraying = false, count = 0, onPress }) => {
  const [scaleAnim] = useState(new Animated.Value(1));
  
  const handlePress = () => {
    // Animate button press
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
    
    onPress && onPress();
  };
  
  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <TouchableOpacity
        style={[
          styles.button,
          isPraying && styles.buttonActive,
        ]}
        onPress={handlePress}
        activeOpacity={0.8}
      >
        <Ionicons
          name={isPraying ? 'hands-pray' : 'hand-right-outline'}
          size={20}
          color={isPraying ? Colors.white : Colors.gold}
        />
        <Text style={[styles.text, isPraying && styles.textActive]}>
          {isPraying ? 'Praying' : 'Pray'}
        </Text>
        {count > 0 && (
          <Text style={[styles.count, isPraying && styles.countActive]}>
            {count}
          </Text>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Spacing.borderRadius.large,
    borderWidth: 2,
    borderColor: Colors.gold,
    backgroundColor: 'transparent',
  },
  buttonActive: {
    backgroundColor: Colors.gold,
    borderColor: Colors.gold,
  },
  text: {
    ...Typography.styles.label,
    color: Colors.gold,
    marginLeft: Spacing.xs,
  },
  textActive: {
    color: Colors.white,
  },
  count: {
    ...Typography.styles.caption,
    color: Colors.gold,
    marginLeft: Spacing.xs,
  },
  countActive: {
    color: Colors.white,
  },
});

export default PrayButton;
```

---

## File: mobile/components/buttons/RSVPButton.js

```javascript
import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../constants/Colors';
import Typography from '../../constants/Typography';
import Spacing from '../../constants/Spacing';

const RSVPButton = ({ status = null, onStatusChange }) => {
  const options = [
    { value: 'going', label: 'Going', icon: 'checkmark-circle', color: Colors.success },
    { value: 'interested', label: 'Interested', icon: 'star', color: Colors.info },
    { value: 'not_going', label: "Can't Go", icon: 'close-circle', color: Colors.gray },
  ];
  
  return (
    <View style={styles.container}>
      {options.map((option) => {
        const isSelected = status === option.value;
        
        return (
          <TouchableOpacity
            key={option.value}
            style={[
              styles.button,
              isSelected && { backgroundColor: option.color, borderColor: option.color },
            ]}
            onPress={() => onStatusChange(option.value)}
            activeOpacity={0.7}
          >
            <Ionicons
              name={option.icon}
              size={20}
              color={isSelected ? Colors.white : option.color}
            />
            <Text
              style={[
                styles.buttonText,
                { color: isSelected ? Colors.white : option.color },
              ]}
            >
              {option.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: Spacing.borderRadius.small,
    borderWidth: 2,
    borderColor: Colors.border,
    backgroundColor: 'transparent',
  },
  buttonText: {
    ...Typography.styles.label,
    marginLeft: Spacing.xs,
  },
});

export default RSVPButton;
```

---

**Continue to next file batch?** This is getting quite large. I'll create a summary document with instructions on how to copy all files into your project systematically.

Let me create a master installation guide:
