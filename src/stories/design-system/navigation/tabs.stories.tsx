import type { Meta, StoryObj } from "@storybook/react";
import { Tabs, Tab } from "@/components/design-system/navigation/tabs";
import { ComponentDoc, ComponentSection, ComponentExample, PropTable, DosDonts } from "@/components/storybook/component-doc";
import { Home, Settings, Users } from "lucide-react";
import { useState } from "react";

const meta: Meta<typeof Tabs> = {
  title: "Design System/Navigation/Tabs",
  component: Tabs,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    orientation: {
      control: 'radio',
      options: ['horizontal', 'vertical'],
      description: 'The orientation of the tabs',
      defaultValue: 'horizontal'
    },
    defaultValue: {
      control: 'text',
      description: 'The default selected tab value'
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes'
    },
    panelClassName: {
      control: 'text',
      description: 'Additional CSS classes for the panel'
    }
  }
};

export default meta;
type Story = StoryObj<typeof Tabs>;

// Basic example with controls
export const Basic: Story = {
  args: {
    defaultValue: 'home',
    orientation: 'horizontal',
    children: [
      <Tab key="home" value="home" label="Home" icon={<Home className="h-4 w-4" />}>
        <div className="p-4 rounded-lg border">
          <h4 className="font-medium mb-2">Home Content</h4>
          <p className="text-neutral-600 dark:text-neutral-400">
            This is the home tab content. You can put any content here.
          </p>
        </div>
      </Tab>,
      <Tab key="profile" value="profile" label="Profile" icon={<Users className="h-4 w-4" />}>
        <div className="p-4 rounded-lg border">
          <h4 className="font-medium mb-2">Profile Content</h4>
          <p className="text-neutral-600 dark:text-neutral-400">
            This is the profile tab content. You can put any content here.
          </p>
        </div>
      </Tab>,
      <Tab key="settings" value="settings" label="Settings" icon={<Settings className="h-4 w-4" />}>
        <div className="p-4 rounded-lg border">
          <h4 className="font-medium mb-2">Settings Content</h4>
          <p className="text-neutral-600 dark:text-neutral-400">
            This is the settings tab content. You can put any content here.
          </p>
        </div>
      </Tab>
    ]
  }
};

// Vertical variant
export const Vertical: Story = {
  args: {
    ...Basic.args,
    orientation: 'vertical'
  }
};

// With disabled tab
export const WithDisabledTab: Story = {
  args: {
    ...Basic.args,
    children: [
      ...(Basic.args?.children as React.ReactElement[]).slice(0, 2),
      <Tab key="settings" value="settings" label="Settings" icon={<Settings className="h-4 w-4" />} disabled>
        <div className="p-4 rounded-lg border">
          <h4 className="font-medium mb-2">Settings Content</h4>
          <p className="text-neutral-600 dark:text-neutral-400">
            This tab is disabled and cannot be selected.
          </p>
        </div>
      </Tab>
    ]
  }
};

// Documentation story
export const Documentation: Story = {
  render: () => (
    <ComponentDoc
      title="Tabs"
      description="A component for organizing content into multiple panels that can be switched between."
    >
      <TabsExample />

      <ComponentSection title="Props">
        <PropTable
          props={[
            {
              name: "defaultValue",
              type: "string",
              description: "The default selected tab value",
            },
            {
              name: "value",
              type: "string",
              description: "The controlled selected tab value",
            },
            {
              name: "onChange",
              type: "(value: string) => void",
              description: "Callback when tab changes",
            },
            {
              name: "orientation",
              type: '"horizontal" | "vertical"',
              defaultValue: '"horizontal"',
              description: "Tab orientation",
            },
            {
              name: "className",
              type: "string",
              description: "Additional classes for tabs container",
            },
            {
              name: "panelClassName",
              type: "string",
              description: "Additional classes for tab panel container",
            },
          ]}
        />
      </ComponentSection>

      <ComponentSection title="Subcomponents">
        <PropTable
          props={[
            {
              name: "Tab",
              type: "React.ComponentType",
              description: "Individual tab component",
              props: [
                {
                  name: "label",
                  type: "string",
                  description: "The label for the tab",
                },
                {
                  name: "value",
                  type: "string",
                  description: "The value/id of the tab",
                },
                {
                  name: "icon",
                  type: "React.ReactElement",
                  description: "Optional icon for the tab",
                },
                {
                  name: "disabled",
                  type: "boolean",
                  description: "Whether the tab is disabled",
                },
                {
                  name: "children",
                  type: "React.ReactNode",
                  description: "Content of the tab",
                },
              ],
            },
          ]}
        />
      </ComponentSection>

      <ComponentSection title="Features">
        <ul className="list-disc pl-4 space-y-2">
          <li>Horizontal and vertical orientations</li>
          <li>Support for icons</li>
          <li>Disabled state for tabs</li>
          <li>Controlled and uncontrolled modes</li>
          <li>Accessible keyboard navigation</li>
          <li>Dark mode support</li>
        </ul>
      </ComponentSection>

      <ComponentSection title="Best Practices">
        <DosDonts
          dos={[
            "Use clear and concise labels for tabs",
            "Group related content into logical tab sections",
            "Use icons that are easily recognizable",
            "Provide visual feedback for active tabs",
          ]}
          donts={[
            "Don't use too many tabs in one interface",
            "Don't use ambiguous icons without labels",
            "Don't make tabs too small to click",
            "Don't forget to test keyboard navigation",
          ]}
        />
      </ComponentSection>
    </ComponentDoc>
  ),
}; 