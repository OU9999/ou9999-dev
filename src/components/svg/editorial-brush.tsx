import { cn } from "@/utils/tailwind-util";

type EditorialBrushVariant = "selection" | "transition" | "signature";

interface EditorialBrushProps {
  variant: EditorialBrushVariant;
  className?: string;
}

const EditorialBrush = ({
  className,
  variant,
}: EditorialBrushProps) => {
  const brushShape =
    variant === "selection" ? (
      <g fill="currentColor">
        <path
          d="M2.2 6.5C10 5.6 16 6.7 24 6c8-.6 14 0 22-0.1 9-.2 17 .7 26-.1 8-.6 15.3.7 21.8 0-.7 1.5-2.1 2.8-4.7 3.1-7.7.8-15.7-.1-24 .6-9.3.8-17.2-.5-26 .3-8.9.6-17.5-.8-26 .1-5 .4-8.9-.3-10.9-1.8 1.8-.4 4-1 6-1.6Zm26.8.1c3-.4 6.5 0 8.5.7-3.4.7-6.3.7-9 .1Zm39.2-.4c3-.3 6.4.1 8.4.7-3.3.7-6.2.7-8.9.1Z"
          fillRule="evenodd"
        />
        <path
          d="M4.1 4.6c3.1-.8 7.4-.9 11.9-.4l-3.6 1.2-7.4.1Zm14.1 5.9c3.8-.3 8.1.2 13.6 0l-3.3 1.3-9.5-.2Zm29.8.8c4.1-.4 8.3-.1 12.1.1l-3.8 1.1-8.9-.3Zm30.5-6.9c3.9-.5 7.7-.5 11-.1l-3.8 1.2-7.6-.2Z"
          opacity=".52"
        />
        <path d="M1.5 7.7 5 4.9l1.4.3-2.5 4.6Z" opacity=".72" />
        <path d="M89.7 8.3 94 5.8l.5.6-2.3 4.4Z" opacity=".46" />
        <path d="M41.8 5.1 49 4.5l-3.2 1.3-4.1.2Z" opacity=".38" />
      </g>
    ) : variant === "transition" ? (
      <g fill="currentColor">
        <path
          d="M2.3 9.1c11.6-1.6 21.7.1 33.7-.7 12-.8 21 .3 33-.1 12-.4 22 .5 34-.1 12-.7 22.8.6 34.2-.1 12-.7 22 .5 36.5-.1-.9 1.6-2.5 3.3-5.2 3.6-11.1 1.1-22-.3-33 .5-12.1.8-22.5-.6-34.2.2-12.1.9-22.5-.5-34.1.2-12.3.8-23-.6-34.3.1-10.8.7-24.7-.4-29.7-2.2 1.8-.4 3.6-.8 5.1-1.3Zm42.2.3c4-.5 8.5-.1 12.5.5-4.4.8-8.3.7-12.8.1Zm78.4.4c3.5-.5 7.8-.1 12 .4-4.1.7-8.1.6-12.4.1Z"
          fillRule="evenodd"
        />
        <path
          d="M4.1 6.5c5.3-1 12.5-1.2 20.2-.4l-5.6 1.4-13.8.6Zm23.1 7.6c6-.5 12.3-.2 18.8.2l-4.8 1.3-14.7.2Zm45.8-8.5c6.4-.7 13.8-.5 19 .1l-6.5 1.5-13.1.1Zm37.9 8c5.7-.6 11.4-.4 17.9 0l-5.4 1.4-13.4.1Zm31.1-7.3c5.4-.6 11.8-.5 17.2 0l-6.1 1.4-11.6.1Z"
          opacity=".46"
        />
        <path
          d="M5.2 5.9c7.3-.8 14.9-.8 23.8-.3l-10.1 1.2-13.7.2Z"
          fill="none"
          opacity=".62"
          stroke="currentColor"
          strokeLinecap="butt"
          strokeWidth=".8"
        />
        <path
          d="M85.7 16.1c8.2-.9 16.7-.9 27.2-.3l-11.4 1.1-15.8.2Z"
          fill="none"
          opacity=".4"
          stroke="currentColor"
          strokeLinecap="butt"
          strokeWidth=".8"
        />
        <path d="M1.4 9.8 6 6.7l1.8.2-3.4 5Z" opacity=".7" />
        <path d="M168.3 11.7 173 8.7l.6.6-2.7 4.7Z" opacity=".42" />
      </g>
    ) : (
      <g fill="currentColor">
        <path
          d="M2.4 7.3c8-1.2 14.5.1 22.2-.5 7.8-.6 14.5.3 22-.2 7.8-.5 14.3.4 22.2-.2 7.8-.6 14.7.3 22.8-.2-.9 1.5-2.3 2.7-4.4 2.9-7.3.9-14.3-.2-21.9.5-7.8.7-14.4-.4-22 .3-7.9.7-14.6-.4-22.2.3-7.3.7-14.2-.4-17.2-1.9 1.8-.3 3.2-.7 4.5-1.2Zm25.1.4c2.8-.4 5.9-.2 8 .4-3.1.7-5.8.6-8.3.1Z"
          fillRule="evenodd"
        />
        <path
          d="M6.1 5c3.8-.7 8.1-.9 12.4-.4l-3.7 1.2-9 .2Zm12.2 6.6c4.2-.4 8.9-.2 12.9.2l-3.6 1.2-9.7.1Zm30.6-.2c3.8-.5 7.8-.3 11.4.1l-3.5 1.1-8.4.1Zm28.7-5.8c3.3-.5 7-.6 10.2-.1l-3.4 1.2-7.4.1Z"
          opacity=".46"
        />
        <path d="M1.6 7.8 5.4 5.1l1.4.3-2.6 4.4Z" opacity=".68" />
        <path d="M88.8 8.2 94 5.9l.4.6-2.6 4.1Z" opacity=".42" />
        <path d="M40.5 5.2 47 4.6l-3 1.2-3.8.2Z" opacity=".34" />
      </g>
    );

  return (
    <svg
      aria-hidden="true"
      className={cn("pointer-events-none block text-google-paper", className)}
      fill="none"
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
      viewBox={
        variant === "transition"
          ? "0 0 176 22"
          : variant === "signature"
            ? "0 0 96 18"
            : "0 0 96 16"
      }
      xmlns="http://www.w3.org/2000/svg"
    >
      {brushShape}
    </svg>
  );
};

export { EditorialBrush };
export type { EditorialBrushProps, EditorialBrushVariant };
