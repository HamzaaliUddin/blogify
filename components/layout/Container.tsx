import type { HTMLAttributes } from "react";

type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  size?: "default" | "narrow";
};

const sizeClasses = {
  default: "max-w-6xl",
  narrow: "max-w-3xl",
} as const;

export function Container({
  className = "",
  size = "default",
  children,
  ...rest
}: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full px-6 sm:px-8 ${sizeClasses[size]} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
