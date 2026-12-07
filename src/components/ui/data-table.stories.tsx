import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, userEvent, within } from "storybook/test"
import { DataTable, type DataTableColumn } from "./data-table"
type Row = { id: string; name: string; status: string }
const data: Row[] = [{ id: "1", name: "Core components", status: "Stable" }, { id: "2", name: "Calendar package", status: "Preview" }, { id: "3", name: "Theme tokens", status: "Stable" }]
const columns: DataTableColumn<Row>[] = [{ id: "name", header: "Package", cell: row => row.name }, { id: "status", header: "Status", cell: row => row.status }]
const meta = { title: "Data/DataTable", component: DataTable, args: { data: [], columns: [], getRowId: (_row, index) => String(index) } } satisfies Meta<typeof DataTable>
export default meta
type Story = StoryObj<typeof meta>

export const Filterable: Story = {
  render: () => <DataTable data={data} columns={columns} getRowId={row => row.id} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole("searchbox", { name: "Filter table" })

    await userEvent.type(input, " CALENDAR ")
    await expect(canvas.getByText("1/3")).toBeVisible()
    await expect(canvas.getAllByRole("row")).toHaveLength(2)
    await expect(canvas.getByRole("cell", { name: "Calendar package" })).toBeVisible()

    const clear = canvas.getByRole("button", { name: "Clear filter" })
    await userEvent.tab()
    await expect(clear).toHaveFocus()
    await userEvent.keyboard("{Enter}")
    await expect(input).toHaveValue("")
    await expect(input).toHaveFocus()
    await expect(canvas.getByText("3/3")).toBeVisible()
    await expect(canvas.getAllByRole("row")).toHaveLength(4)
  },
}

const primitiveData = [null, 12, 21, 112, undefined, "Daily report"]
const primitiveColumns: DataTableColumn<(typeof primitiveData)[number]>[] = [
  { id: "value", header: "Value", cell: row => String(row) },
]

export const NullableRows: Story = {
  render: () => <DataTable data={primitiveData} columns={primitiveColumns} getRowId={row => String(row)} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole("searchbox", { name: "Filter table" })

    await expect(canvas.getAllByRole("row")).toHaveLength(7)
    await expect(canvas.getByRole("cell", { name: "null" })).toBeVisible()
    await expect(canvas.getByRole("cell", { name: "undefined" })).toBeVisible()

    await userEvent.type(input, "12")
    await expect(canvas.getByText("2/6")).toBeVisible()
    await expect(canvas.getAllByRole("row")).toHaveLength(3)
    await expect(canvas.getByRole("cell", { name: "12" })).toBeVisible()
    await expect(canvas.getByRole("cell", { name: "112" })).toBeVisible()

    await userEvent.clear(input)
    await userEvent.type(input, "report")
    await expect(canvas.getAllByRole("row")).toHaveLength(2)
    await expect(canvas.getByRole("cell", { name: "Daily report" })).toBeVisible()
  },
}
