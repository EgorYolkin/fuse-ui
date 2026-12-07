import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cva, type VariantProps } from "class-variance-authority"

import { mergeStateClassName } from "@/lib/utils"

function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      className={mergeStateClassName(
        className,
        "group/tabs flex gap-4 data-horizontal:flex-col data-vertical:flex-row"
      )}
      {...props}
    />
  )
}

const tabsListVariants = cva(
  "group/tabs-list relative inline-flex w-fit shrink-0 items-center gap-1 border border-border-subtle bg-surface p-1 text-text-muted group-data-horizontal/tabs:h-10 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col group-data-vertical/tabs:items-stretch data-[variant=line]:gap-2 data-[variant=line]:bg-transparent data-[variant=line]:p-0 group-data-horizontal/tabs:data-[variant=line]:border-x-0 group-data-horizontal/tabs:data-[variant=line]:border-t-0 group-data-vertical/tabs:data-[variant=line]:border-y-0 group-data-vertical/tabs:data-[variant=line]:border-l-0",
  {
    variants: {
      variant: {
        default: "rounded-[2px]",
        line: "rounded-none border-border-subtle",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function TabsList({
  className,
  variant = "default",
  ...props
}: TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={mergeStateClassName(className, tabsListVariants({ variant }))}
      {...props}
    />
  )
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={mergeStateClassName(
        className,
        "relative inline-flex h-8 flex-1 cursor-pointer items-center justify-center gap-2 rounded-[1px] border border-transparent px-3 font-mono text-xs font-semibold whitespace-nowrap text-text-muted transition-[color,background-color,border-color] outline-none select-none hover:bg-background-muted hover:text-text-primary focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "group-data-[variant=default]/tabs-list:data-active:border-primary group-data-[variant=default]/tabs-list:data-active:bg-primary group-data-[variant=default]/tabs-list:data-active:text-primary-foreground",
        "after:absolute after:bg-border-strong after:opacity-0 group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:hover:bg-transparent group-data-[variant=line]/tabs-list:data-active:text-text-primary group-data-[variant=line]/tabs-list:data-active:after:opacity-100 group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:-bottom-px group-data-horizontal/tabs:after:h-px group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-right-px group-data-vertical/tabs:after:w-px"
      )}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={mergeStateClassName(
        className,
        "min-w-0 flex-1 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
      )}
      {...props}
    />
  )
}

export { Tabs, TabsContent, TabsList, TabsTrigger, tabsListVariants }
