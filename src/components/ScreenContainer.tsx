// components/ScreenContainer.tsx

import React from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface ScreenContainerProps {
  children: React.ReactNode;
  className?: string;
}

export default function ScreenContainer({
  children,
  className = "",
}: ScreenContainerProps) {
  return (
    <SafeAreaView className={`flex-1 bg-white ${className}`} edges={["top", "left", "right"]}>
      <View className="flex-1 px-5">{children}</View>
    </SafeAreaView>
  );
}