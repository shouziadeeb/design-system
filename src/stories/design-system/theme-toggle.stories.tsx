import type { Meta, StoryObj } from "@storybook/react";
import ThemeToggle from "@/components/design-system/theme-toggle";
import { ComponentDoc, ComponentSection, ComponentExample, PropTable, DosDonts } from "@/components/storybook/component-doc";

const meta: Meta<typeof ThemeToggle> = {
  title: "Design System/Theme Toggle",
  component: ThemeToggle,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof ThemeToggle>;

export const Default: Story = {
  render: () => (
    <ComponentDoc
      title="Theme Toggle"
      description="A component that allows users to switch between light and dark themes."
    >
      <ComponentSection title="Examples">
        <ComponentExample
          title="Basic Theme Toggle"
          description="A simple theme toggle button."
        >
          <div className="p-4">
            <ThemeToggle />
          </div>
        </ComponentExample>
      </ComponentSection>

      <ComponentSection title="Features">
        <ul className="list-disc pl-4 space-y-2">
          <li>Switches between light and dark themes</li>
          <li>Persists theme preference</li>
          <li>Accessible keyboard navigation</li>
          <li>Responsive design</li>
        </ul>
      </ComponentSection>

      <ComponentSection title="Best Practices">
        <DosDonts
          dos={[
            "Place the theme toggle in a consistent location",
            "Use appropriate contrast for both themes",
            "Provide clear visual feedback",
            "Test in both light and dark modes",
          ]}
          donts={[
            "Don't hide the theme toggle in hard-to-find locations",
            "Don't use colors that don't work in both themes",
            "Don't forget to test accessibility",
            "Don't make the toggle too small to click",
          ]}
        />
      </ComponentSection>
    </ComponentDoc>
  ),
}; 