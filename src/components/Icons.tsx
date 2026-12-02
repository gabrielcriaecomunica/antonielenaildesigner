import React from "react";

interface IconProps {
  className?: string;
}

export function ArrowRightIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 10H16.5M16.5 10L11.5 5M16.5 10L11.5 15"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function ArrowLeftIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M17 10H3.5M3.5 10L8.5 5M3.5 10L8.5 15"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function MenuIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 8.5H21M3 15.5H21"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function CloseIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M5 5L19 19M19 5L5 19"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function PlusMinusIcon({
  open,
  className = "w-4 h-4",
}: IconProps & { open: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M2.5 8H13.5"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="square"
      />
      <path
        d="M8 2.5V13.5"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="square"
        className={`origin-center transition-transform duration-300 ${
          open ? "scale-y-0" : "scale-y-100"
        }`}
      />
    </svg>
  );
}

export function StarIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 1.5L9.8 5.6L14.2 6.1L10.9 9.1L11.8 13.5L8 11.2L4.2 13.5L5.1 9.1L1.8 6.1L6.2 5.6L8 1.5Z"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WhatsAppIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M10 2.5C5.86 2.5 2.5 5.86 2.5 10C2.5 11.42 2.9 12.75 3.6 13.88L2.65 17.35L6.22 16.42C7.31 17.05 8.61 17.5 10 17.5C14.14 17.5 17.5 14.14 17.5 10C17.5 5.86 14.14 2.5 10 2.5Z"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M7.6 7.3C7.45 7.3 7.15 7.5 6.95 7.95C6.75 8.4 6.95 9.25 7.65 10.2C8.35 11.15 9.25 12.1 10.55 12.65C11.4 13.02 12.1 12.95 12.55 12.65C12.95 12.38 13.15 11.95 13.15 11.7C13.15 11.45 12.95 11.35 12.45 11.1C11.95 10.85 11.7 10.75 11.45 11.05C11.2 11.35 11.05 11.45 10.8 11.35C10.55 11.25 9.85 10.95 9.2 10.3C8.7 9.8 8.45 9.2 8.35 8.95C8.25 8.7 8.4 8.55 8.65 8.3C8.85 8.1 8.85 7.85 8.7 7.55C8.55 7.25 8.2 7.3 7.6 7.3Z"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LockIcon({ className = "w-3.5 h-3.5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="3"
        y="7"
        width="10"
        height="7"
        rx="1"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M5 7V5C5 3.34 6.34 2 8 2C9.66 2 11 3.34 11 5V7"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
}
