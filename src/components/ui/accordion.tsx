"use client"

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion"
import { LockKeyholeIcon, PlusIcon } from "lucide-react"

import { mergeStateClassName } from "@/lib/utils"

function Accordion<Value>({ className, ...props }: AccordionPrimitive.Root.Props<Value>) {
  return <AccordionPrimitive.Root<Value> className={mergeStateClassName(className, "w-full min-w-0 border border-border bg-surface")} {...props} />
}

function AccordionItem({ className, ...props }: AccordionPrimitive.Item.Props) {
  return <AccordionPrimitive.Item className={mergeStateClassName(className, "min-w-0 border-b border-border last:border-b-0")} {...props} />
}

function AccordionHeader({ className, ...props }: AccordionPrimitive.Header.Props) {
  return <AccordionPrimitive.Header className={mergeStateClassName(className, "m-0")} {...props} />
}

function AccordionTrigger({ className, children, ...props }: AccordionPrimitive.Trigger.Props) {
  return (
    <AccordionPrimitive.Trigger
      className={mergeStateClassName(className, "group flex min-h-12 w-full cursor-pointer items-center justify-between gap-4 bg-transparent px-4 py-3 text-start text-sm font-semibold text-text-primary transition-colors outline-none not-aria-disabled:hover:bg-background-muted focus-visible:relative focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring aria-disabled:cursor-not-allowed aria-disabled:text-text-muted")}
      {...props}
    >
      {children}
      <PlusIcon className="size-4 shrink-0 transition-transform duration-150 motion-reduce:transition-none group-data-panel-open:rotate-45 group-aria-disabled:hidden" aria-hidden="true" />
      <LockKeyholeIcon className="hidden size-4 shrink-0 group-aria-disabled:block" aria-hidden="true" />
    </AccordionPrimitive.Trigger>
  )
}

function AccordionPanel({ className, children, ...props }: AccordionPrimitive.Panel.Props) {
  return (
    <AccordionPrimitive.Panel
      className={mergeStateClassName(className, "w-full min-w-0 h-(--accordion-panel-height) overflow-hidden text-sm text-text-secondary transition-[height] duration-150 motion-reduce:transition-none data-ending-style:h-0 data-starting-style:h-0")}
      {...props}
    >
      <div className="border-t border-border-subtle px-4 py-4 leading-relaxed">{children}</div>
    </AccordionPrimitive.Panel>
  )
}

export { Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger }
