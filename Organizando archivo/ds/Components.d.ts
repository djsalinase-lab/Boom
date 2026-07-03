// Components.d.ts — the complete catalog of the 3 component(s) in
// Components.bundle.js. READ THIS FILE BEFORE USING THE BUNDLE: component
// names are derived from Figma layer names (sanitized to PascalCase,
// deduplicated) and may differ from what the design calls them — the
// "figma layer" comment above each interface maps them back.
// After the bundle <script> loads, every component is a window global
// (e.g. window.Button) and usable directly in JSX.
import * as React from 'react';

// figma layer: "Button" (node 3:27)
export interface ButtonProps {
  className?: string;
  style?: React.CSSProperties;
  label?: string;
  variant?: "primary" | "outline" | "white";
  hasIconStart?: boolean;
  iconStart?: React.ReactNode;
  hasIconEnd?: boolean;
  iconEnd?: React.ReactNode;
  state?: "default" | "disabled" | "hover";
  size?: "md" | "sm";
}

// figma layer: "Star" (node 3:227)
export interface StarProps {
  className?: string;
  style?: React.CSSProperties;
  size?: "20" | "24" | "32" | "40" | "48" | "16";
}

// figma layer: "X" (node 3:175)
export interface XProps {
  className?: string;
  style?: React.CSSProperties;
  size?: "20" | "24" | "32" | "40" | "48" | "16";
}

declare const Button: React.FC<ButtonProps>;
declare const Star: React.FC<StarProps>;
declare const X: React.FC<XProps>;
declare global {
  interface Window {
    Button: React.FC<ButtonProps>;
    Star: React.FC<StarProps>;
    X: React.FC<XProps>;
  }
}
