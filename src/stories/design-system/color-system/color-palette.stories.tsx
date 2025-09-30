import type { Meta, StoryObj } from "@storybook/react";
import ColorPalette from "@/components/design-system/color-system/color-palette";
import { ComponentDoc, ComponentSection, ComponentExample, PropTable, DosDonts } from "@/components/storybook/component-doc";

const meta: Meta<typeof ColorPalette> = {
  title: "Design System/Color System/Color Palette",
  component: ColorPalette,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof ColorPalette>;

export const Default: Story = {
  render: () => (
    <ComponentDoc
      title="Color Palette"
      description="A comprehensive color system that provides a consistent visual language across the application."
    >
      <ComponentSection title="Examples">
        <ComponentExample
          title="Full Color Palette"
          description="The complete color palette showing all available colors and their shades."
        >
          <div className="w-full max-w-6xl">
            <ColorPalette />
          </div>
        </ComponentExample>

        <ComponentExample
          title="Custom Color Group"
          description="Individual color groups can be used independently."
        >
          <div className="w-full max-w-6xl">
            <ColorPalette className="space-y-4" />
          </div>
        </ComponentExample>
      </ComponentSection>

      <ComponentSection title="Color Groups">
        <div className="space-y-6">
          <div>
            <h4 className="font-semibold mb-2">Primary Colors</h4>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              The primary color palette is used for main actions, links, and important elements.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Secondary Colors</h4>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Secondary colors complement the primary palette and are used for supporting elements.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Tertiary Colors</h4>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Tertiary colors provide additional options for UI elements and accents.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Neutral Colors</h4>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Neutral colors are used for backgrounds, borders, and text in various contexts.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Semantic Colors</h4>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Semantic colors convey specific meanings like success, warning, and error states.
            </p>
          </div>
        </div>
      </ComponentSection>

      <ComponentSection title="Props">
        <PropTable
          props={[
            {
              name: "className",
              type: "string",
              description: "Additional CSS classes to apply to the container",
            },
          ]}
        />
      </ComponentSection>

      <ComponentSection title="Features">
        <ul className="list-disc pl-4 space-y-2">
          <li>Comprehensive color system with multiple color groups</li>
          <li>Consistent color scales with 10 shades per color</li>
          <li>Semantic color definitions for different states</li>
          <li>Dark mode support</li>
          <li>Accessible color contrast ratios</li>
          <li>Flexible layout that adapts to different screen sizes</li>
        </ul>
      </ComponentSection>

      <ComponentSection title="Best Practices">
        <DosDonts
          dos={[
            "Use primary colors for main actions and important elements",
            "Maintain consistent color usage across the application",
            "Use semantic colors for their intended purposes",
            "Consider color contrast for accessibility",
          ]}
          donts={[
            "Don't create new colors outside the defined palette",
            "Don't use colors inconsistently across the application",
            "Don't use semantic colors for decorative purposes",
            "Don't ignore color contrast requirements",
          ]}
        />
      </ComponentSection>
    </ComponentDoc>
  ),
}; 