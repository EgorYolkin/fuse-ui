import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, userEvent, within } from "storybook/test"

import { Switch } from "./switch"

const meta = {
  title: "Components/Switch",
  component: Switch,
  args: { size: "default" },
  argTypes: { size: { control: "radio", options: ["sm", "default", "lg"] } },
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  render: ({ size }) => (
    <label className="flex min-h-6 cursor-pointer items-center gap-3 text-sm text-text-primary">
      <Switch size={size} defaultChecked />
      Enable notifications
    </label>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const control = canvas.getByRole("switch", { name: "Enable notifications" })

    await expect(control).toBeChecked()
    await userEvent.click(control)
    await expect(control).not.toBeChecked()
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="grid gap-3">
      {(["sm", "default", "lg"] as const).map(size => (
        <div key={size} className="flex items-center gap-3">
          <Switch size={size} aria-label={`${size} off`} />
          <Switch size={size} aria-label={`${size} on`} defaultChecked />
          <span className="text-sm">{size}</span>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    for (const control of within(canvasElement).getAllByRole("switch")) {
      const thumb = control.querySelector('[data-slot="switch-thumb"]')
      if (!thumb) throw new Error("Missing switch thumb")
      const track = control.getBoundingClientRect()
      const knob = thumb.getBoundingClientRect()
      const rtl = getComputedStyle(control).direction === "rtl"
      const atRight = (control.getAttribute("aria-checked") === "true") !== rtl
      const inset = atRight ? track.right - knob.right : knob.left - track.left
      await expect(inset).toBeGreaterThan(0)
      await expect(inset).toBeCloseTo(knob.top - track.top, 0)
      await expect(inset).toBeCloseTo(track.bottom - knob.bottom, 0)
      await expect(knob.width).toBeCloseTo(knob.height, 0)
    }
  },
}

export const States: Story = {
  render: () => (
    <div className="grid gap-4">
      <label className="flex items-center gap-3 text-sm text-text-primary"><Switch /> Off</label>
      <label className="flex items-center gap-3 text-sm text-text-primary"><Switch defaultChecked /> On</label>
      <label className="flex items-center gap-3 text-sm text-text-muted"><Switch disabled /> Disabled</label>
      <label className="flex items-center gap-3 text-sm text-text-muted"><Switch defaultChecked disabled /> On and disabled</label>
    </div>
  ),
}
