import type { ButtonHTMLAttributes, HTMLAttributes, InputHTMLAttributes, ReactNode } from "react";

export type Size = "xs" | "sm" | "md" | "lg" | "xl";

export type AccentColor = "cyan" | "blue" | "neutral";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

export interface BaseProps {
  className?: string;
  children?: ReactNode;
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: Size;
  loading?: boolean;
  fullWidth?: boolean;
}

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: Size;
  hoverable?: boolean;
}

export interface GlassCardProps extends CardProps {
  glow?: AccentColor;
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "cyan" | "blue" | "outline";
  size?: Size;
}

export interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  name?: string;
  size?: Size;
}

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  className?: string;
}

export interface LoadingSpinnerProps {
  size?: Size;
  className?: string;
}

export interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  accent?: AccentColor;
  className?: string;
}

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg" | "xl" | "full";
}

export interface FeatureCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  glow?: AccentColor;
  className?: string;
}

export interface HeroProps {
  badge?: string;
  title: string;
  subtitle: string;
  description: string;
  primaryAction?: { label: string; onClick?: () => void };
  secondaryAction?: { label: string; onClick?: () => void };
  className?: string;
}

export interface NavbarProps {
  logo?: ReactNode;
  links?: { label: string; href: string }[];
  actions?: ReactNode;
  className?: string;
}

export interface FooterProps {
  copyright?: string;
  tagline?: string;
  className?: string;
}
