import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, userEvent, within } from "storybook/test"
import { Button } from "./button"
import { ToastProvider, useToast } from "./toast"
function Demo() { const toast = useToast(); return <Button onClick={() => toast.add({ title: "Component published", description: "Version 0.4.0 is available." })}>Show notification</Button> }
const meta = { title: "Feedback/Toast", component: ToastProvider } satisfies Meta<typeof ToastProvider>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { render: () => <ToastProvider timeout={0}><Demo /></ToastProvider> }

export const Limited: Story = {
  render: () => <ToastProvider limit={1} timeout={0}><Demo /></ToastProvider>,
  play: async ({ canvasElement }) => {
    const show = within(canvasElement).getByRole("button", { name: "Show notification" })
    const page = within(canvasElement.ownerDocument.body)
    await userEvent.click(show)
    const first = await page.findByRole("dialog")
    await expect(first).toBeVisible()
    await userEvent.click(show)
    await expect(first).not.toBeVisible()
    await expect(page.getByRole("dialog")).toBeVisible()
  },
}
