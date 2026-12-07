"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { CheckIcon, MinusIcon } from "lucide-react"

import { mergeStateClassName } from "@/lib/utils"

const checkboxSizes = { sm: "size-3.5", default: "size-4", lg: "size-5" }

function Checkbox({ className, children, size = "default", ...props }: CheckboxPrimitive.Root.Props & {
  size?: keyof typeof checkboxSizes
}) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      data-size={size}
      className={mergeStateClassName(className, "group/checkbox inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[1px] border border-border-strong bg-surface text-primary-foreground outline-none transition-colors data-checked:bg-primary data-indeterminate:bg-primary focus-visible:ring-2 focus-visible:ring-ring/30 data-disabled:cursor-not-allowed data-disabled:opacity-50", checkboxSizes[size])}
      {...props}
    >
      {children ?? (
        <CheckboxPrimitive.Indicator className="flex size-full items-center justify-center data-unchecked:hidden">
          <CheckIcon className="size-[80%] group-data-indeterminate/checkbox:hidden" aria-hidden="true" />
          <MinusIcon className="hidden size-[80%] group-data-indeterminate/checkbox:block" aria-hidden="true" />
        </CheckboxPrimitive.Indicator>
      )}
    </CheckboxPrimitive.Root>
  )
}

const CheckboxIndicator = CheckboxPrimitive.Indicator

export { Checkbox, CheckboxIndicator }
