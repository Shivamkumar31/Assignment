import React, { useState } from "react";
import { InputField } from "./components/InputField";
import { DataTable } from "./components/DataTable";

function App() {
  const [inputValue, setInputValue] = useState("");
  const [selectedRows, setSelectedRows] = useState<any[]>([]);

  const data = [
    { id: 1, name: "Alice", age: 24 },
    { id: 2, name: "Bob", age: 30 },
    { id: 3, name: "Charlie", age: 28 },
  ];

  const columns = [
    { key: "name", title: "Name", dataIndex: "name", sortable: true },
    { key: "age", title: "Age", dataIndex: "age", sortable: true },
  ];

  return (
    <div className="p-6 flex flex-col gap-6">
      <h1 className="text-2xl font-bold">UI Components Demo</h1>

      <InputField
        label="Username"
        placeholder="Enter your name"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        helperText="This is a helper text"
        errorMessage="Too long"
        invalid={inputValue.length > 10}
        clearable
        variant="outlined"
        size="md"
      />

      <DataTable
        data={data}
        columns={columns}
        loading={false}
        selectable
        onRowSelect={setSelectedRows}
      />

      <div>
        <h2 className="font-medium">Selected Rows:</h2>
        <pre>{JSON.stringify(selectedRows, null, 2)}</pre>
      </div>
    </div>
  );
}

export default App;
