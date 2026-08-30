import Image from "next/image"

import type { ContextImage } from "@/content/types"
import { cn } from "@/lib/utils"

type EditorialImageProps = {
  image: ContextImage
  className?: string
  priority?: boolean
  /** compact = career snapshot thumbnail; feature = experience/work hero; pair = matched gallery cell */
  layout?: "compact" | "feature" | "pair"
}

const aspectClasses: Record<NonNullable<ContextImage["aspect"]>, string> = {
  video: "aspect-video",
  square: "aspect-square",
  wide: "aspect-[16/9] sm:aspect-[21/9]",
}

export function EditorialImage({
  image,
  className,
  priority,
  layout = "feature",
}: EditorialImageProps) {
  const aspect = image.aspect ?? "video"
  const variant = image.variant ?? (image.fit === "contain" ? "product" : "photo")
  const isProduct = variant === "product"
  const isCompact = layout === "compact"
  const isPair = layout === "pair"

  return (
    <figure
      className={cn(
        "flex flex-col gap-2",
        isCompact ? "max-w-full" : "w-full",
        isPair && "h-full",
        className,
      )}
    >
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-xl border border-border",
          isProduct ? "bg-card" : "bg-muted/20",
          isCompact && "aspect-video max-h-44",
          isPair && "aspect-[4/3]",
          !isCompact && !isPair && aspectClasses[aspect],
        )}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={
            isCompact
              ? "(min-width: 1024px) 24rem, 100vw"
              : "(min-width: 1024px) 40rem, 100vw"
          }
          className={cn(
            isProduct || (isPair && image.fit === "contain")
              ? "object-contain object-center p-2 sm:p-3"
              : "object-cover object-center",
          )}
          priority={priority}
        />
      </div>
      {!isCompact && image.caption ? (
        <figcaption
          className={cn(
            "max-w-prose font-mono text-xs leading-5 text-muted-foreground",
            isPair && "mt-auto",
          )}
        >
          {image.caption}
        </figcaption>
      ) : null}
    </figure>
  )
}
