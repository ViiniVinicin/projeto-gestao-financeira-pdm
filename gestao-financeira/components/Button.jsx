import { StyleSheet, Text, TouchableHighlight } from "react-native";
import { colors } from "../constants/colors";

export default function Button({
  children,
  onPress,
  disabled = false,
  variant = "primary",
}) {
  return (
    <TouchableHighlight
      style={[
        styles.background,
        variant === "secondary" && styles.secondary,
        variant === "danger" && styles.danger,
        disabled && styles.disabled,
      ]}
      onPress={onPress}
      disabled={disabled}
      underlayColor={variant === "danger" ? "#B84756" : "#2FA66F"}
    >
      <Text
        style={[
          styles.text,
          variant === "secondary" && styles.secondaryText,
          disabled && styles.disabledText,
        ]}
      >
        {children}
      </Text>
    </TouchableHighlight>
  );
}

const styles = StyleSheet.create({
  background: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: 44,
    borderRadius: 8,
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
  },
  secondary: {
    backgroundColor: colors.surface,
    borderColor: colors.primary,
    borderWidth: 1,
  },
  danger: {
    backgroundColor: colors.negativesText,
  },
  disabled: {
    opacity: 0.55,
  },
  text: {
    color: colors.primaryContrast,
    fontSize: 18,
    fontWeight: "600",
  },
  secondaryText: {
    color: colors.primary,
  },
  disabledText: {
    color: colors.primaryContrast,
  },
});
