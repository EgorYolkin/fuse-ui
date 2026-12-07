"use client"

import { Switch as SwitchPrimitive } from "@base-ui/react/switch"

import { mergeStateClassName } from "@/lib/utils"

const trackSizes = { sm: "h-4 w-7", default: "h-5 w-9", lg: "h-6 w-11" }

function Switch({ className, children, size = "default", ...props }: SwitchPrimitive.Root.Props & {
  size?: keyof typeof trackSizes
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "group/switch inline-grid shrink-0 cursor-pointer grid-cols-[0fr_auto_1fr] grid-rows-1 rounded-[2px] border border-border-strong bg-surface p-0.5 outline-none transition-[grid-template-columns,background-color] duration-150 data-checked:grid-cols-[1fr_auto_0fr] data-checked:bg-primary focus-visible:ring-2 focus-visible:ring-ring/30 data-disabled:cursor-not-allowed data-disabled:opacity-50 motion-reduce:transition-none [&>:only-child]:col-start-2",
        trackSizes[size],
        className,
        "group/switch inline-flex h-5 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[2px] border border-border-strong bg-surface p-0.5 outline-none transition-colors duration-150 data-checked:bg-primary focus-visible:ring-2 focus-visible:ring-ring/30 data-disabled:cursor-not-allowed data-disabled:opacity-50 motion-reduce:transition-none",
      )}
      {...props}
    >
      {children ?? <SwitchThumb />}
    </SwitchPrimitive.Root>
  )
}

function SwitchThumb({ className, ...props }: SwitchPrimitive.Thumb.Props) {
  return (
    <SwitchPrimitive.Thumb
      data-slot="switch-thumb"
      className={cn(
        "col-start-2 row-start-1 block aspect-square h-full rounded-[1px] bg-text-primary transition-colors duration-150 data-checked:bg-primary-foreground motion-reduce:transition-none",
        className,
        "block size-3.5 translate-x-0 rounded-[1px] bg-text-primary transition-[translate,background-color] duration-150 data-checked:translate-x-4 data-checked:bg-primary-foreground motion-reduce:transition-none",
      )}
      {...props}
    />
  )
}

export { Switch, SwitchThumb }
