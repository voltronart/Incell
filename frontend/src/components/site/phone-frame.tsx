import type { ReactNode, Ref } from "react";
import { cn } from "./cn";

type Face = "front" | "back-bar" | "back-square";

type PhoneFrameProps = {
  face?: Face;
  size?: "xs" | "sm" | "md" | "lg" | "intro" | "hero";
  className?: string;
  screenRef?: Ref<HTMLDivElement>;
  children?: ReactNode;
};

const sizeClass = {
  xs: "phone-xs",
  sm: "phone-sm",
  md: "",
  lg: "phone-lg",
  intro: "phone-intro",
  hero: "phone-hero",
} as const;

function Lenses({ count }: { count: number }) {
  return (
    <>
      {Array.from({ length: count }, (_, index) => (
        <span key={index} className="lens" />
      ))}
    </>
  );
}

export function PhoneFrame({
  face = "front",
  size = "md",
  className,
  screenRef,
  children,
}: PhoneFrameProps) {
  const back = face !== "front";

  return (
    <div className={cn("phone", sizeClass[size], className)}>
      <div className={cn("phone-body", back && "phone-back")}>
        <span className="key key-v1" />
        <span className="key key-v2" />
        <span className="key key-power" />
        <div ref={screenRef} className="phone-screen">
          {face === "front" && (
            <span className="island">
              <i />
            </span>
          )}
          {face === "back-bar" && (
            <span className="mod-bar">
              <Lenses count={3} />
            </span>
          )}
          {face === "back-square" && (
            <span className="mod-square">
              <Lenses count={3} />
              <span className="flash" />
            </span>
          )}
          {children}
          <span className="sheen" />
        </div>
      </div>
    </div>
  );
}

export function DeviceCluster() {
  return (
    <div className="cluster" aria-hidden="true">
      <PhoneFrame face="back-square" size="xs" />
      <PhoneFrame face="front" size="xs" />
      <PhoneFrame face="back-bar" size="xs" />
    </div>
  );
}
