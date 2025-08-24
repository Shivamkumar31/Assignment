import { render, screen, fireEvent } from "@testing-library/react";
import { DataTable } from "./DataTable";

const data = [
  { id: 1, name: "Alice", age: 24 },
  { id: 2, name: "Bob", age: 30 },
];

const columns = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "age", title: "Age", dataIndex: "age", sortable: true },
];

describe("DataTable", () => {
  test("renders table with data", () => {
    render(<DataTable data={data} columns={columns} />);
    expect(screen.getByText("Alice")).toBeInTheDocument();
  });

  test("shows loading state", () => {
    render(<DataTable data={[]} columns={columns} loading />);
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  test("allows row selection", () => {
    const onRowSelect = jest.fn();
    render(<DataTable data={data} columns={columns} selectable onRowSelect={onRowSelect} />);
    fireEvent.click(screen.getAllByRole("checkbox")[0]);
    expect(onRowSelect).toHaveBeenCalled();
  });
});
