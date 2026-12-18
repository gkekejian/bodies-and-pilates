import { MediaPhoto } from "@/components/ui/media";
import type { PhotoMedia } from "@/lib/media";

const wrap = "mx-auto w-full max-w-[1240px] px-5 sm:px-8";

/**
 * Text on one side, a photograph running to the edge of the screen on the
 * other. Stacks on phones, picture first.
 */
export function BleedSplit({
  side,
  media,
  imgClassName,
  className,
  children,
}: {
  side: "left" | "right";
  media: PhotoMedia | null;
  imgClassName?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`relative lg:min-h-[44rem] ${className ?? ""}`}>
      <MediaPhoto
        media={media}
        aspectClassName="aspect-[4/3] lg:aspect-auto"
        className={`lg:absolute lg:inset-y-0 lg:w-1/2 ${side === "left" ? "lg:left-0" : "lg:right-0"}`}
        imgClassName={imgClassName}
        sizes="(max-width: 1024px) 100vw, 50vw"
      />
      <div className={`${wrap} flex py-20 sm:py-24 lg:min-h-[44rem] lg:items-center lg:py-28 ${side === "left" ? "lg:justify-end" : ""}`}>
        <div className="lg:w-[calc(50%-4rem)]">{children}</div>
      </div>
    </div>
  );
}

