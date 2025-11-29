import React from "react";
import "../global.css";
import { TouchableOpacity, Text } from "react-native";

interface ButtonProps {
    label: string;
    onPress: () => void;
    variant?: "solid" | "outline" | "facebook" | "google";
    disabled?: boolean;
    className?: string; // optional extra classes
}

export default function Button({
    label,
    onPress,
    variant = "solid",
    disabled = false,
    className = "",
}: ButtonProps) {
    const baseClasses = "px-5 py-3 rounded-lg items-center justify-center";
    let variantClasses = "";
    let labelClasses = "font-semibold";

    switch (variant) {
        case "solid":
            variantClasses = "bg-blue-600";
            labelClasses += " text-white";
            break;
        case "outline":
            variantClasses = "border-2 border-blue-600";
            labelClasses += " text-blue-600";
            break;
        case "facebook":
            variantClasses = "bg-blue-800";
            labelClasses += " text-white";
            break;
        case "google":
            variantClasses = "bg-red-600";
            labelClasses += " text-white";
            break;
    }

    if (disabled) {
        variantClasses += " opacity-50";
    }

    return (
        <TouchableOpacity
            style={{}}
            className={`${baseClasses} ${variantClasses} ${className}`}
            onPress={onPress}
            disabled={disabled}
        >
            <Text className={labelClasses}>{label}</Text>
        </TouchableOpacity>
    );
}
