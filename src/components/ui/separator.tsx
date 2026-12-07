import { Separator as SeparatorPrimitive } from "@base-ui/react/separator"
import { mergeStateClassName } from "@/lib/utils"
function Separator({ className, orientation = "horizontal", ...props }: SeparatorPrimitive.Props) { return <SeparatorPrimitive data-slot="separator" orientation={orientation} className={mergeStateClassName(className, "shrink-0 bg-border-subtle data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px")} {...props} /> }
export { Separator }
