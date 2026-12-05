"use client";

import { XIcon } from "@/components/svg/x-icon";
import { useRouter } from "next/navigation";

interface BackButtonProps {
  label: string;
}

const BackButton = ({ label }: BackButtonProps) => {
  const router = useRouter();

  const handleBackClick = (): void => {
    router.back();
  };

  return (
    <button
      type="button"
      aria-label={label}
      className="fixed right-6 top-4 inline-flex h-11 w-11 items-center justify-center fill-google-paper transition-colors hover:fill-white focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-google-paper"
      onClick={handleBackClick}
    >
      <XIcon />
    </button>
  );
};

export { BackButton };
