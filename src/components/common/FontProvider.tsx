import React from "react";

interface FontProviderProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * FontProvider component that ensures consistent font usage
 * You can wrap your app or specific sections with this component
 */
const FontProvider: React.FC<FontProviderProps> = ({
  children,
  className = "",
}) => {
  return <div className={`font-satoshi ${className}`}>{children}</div>;
};

export default FontProvider;
