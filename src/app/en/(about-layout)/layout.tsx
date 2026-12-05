import { ReactNode } from "react";

interface AboutLayoutProps {
  children: ReactNode;
}

const AboutLayout = ({ children }: AboutLayoutProps) => {
  return (
    <div className="relative w-full">
      {children}
    </div>
  );
};

export default AboutLayout;
