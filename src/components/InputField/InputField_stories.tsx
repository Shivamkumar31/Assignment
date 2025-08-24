import type { Meta, StoryObj } from "@storybook/react";
import { InputField } from "./InputField";

const meta: Meta<typeof InputField> = {
  title: "Components/InputField",
  component: InputField,
  args: {
    label: "Username",
    placeholder: "Enter username",
    helperText: "This is helper text",
  },
};
export default meta;

type Story = StoryObj<typeof InputField>;

export const Default: Story = {};
export const Invalid: Story = {
  args: { invalid: true, errorMessage: "Invalid username" },
};
export const Disabled: Story = {
  args: { disabled: true },
};
export const WithClearButton: Story = {
  args: { clearable: true },
};
