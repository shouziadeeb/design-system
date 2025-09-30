import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "@/components/design-system/badge/badge";
import {
  ComponentDoc,
  ComponentSection,
  ComponentExample,
  PropTable,
  DosDonts,
} from "@/components/storybook/component-doc";
import { Check, AlertCircle, Info, X } from "lucide-react";
import { useState } from "react";

const meta: Meta<typeof Badge> = {
  title: "Design System/Badge",
  component: Badge,
  parameters: {
    layout: "centered",
    docs: {
      disable: true,
    },
  },
  argTypes: {
    variant: {
      control: { type: "select" },
      options: [
        "default",
        "outline",
        "primary",
        "secondary",
        "tertiary",
        "success",
        "info",
        "warning",
        "error",
      ],
      defaultValue: "default",
    },
    size: {
      control: { type: "select" },
      options: ["sm", "md", "lg"],
      defaultValue: "md",
    },
    icon: {
      control: { type: "select" },
      options: ["none", "check", "info", "alert", "x"],
      defaultValue: "none",
      mapping: {
        none: undefined,
        check: <Check />,
        info: <Info />,
        alert: <AlertCircle />,
        x: <X />,
      },
    },
    removable: {
      control: "boolean",
      defaultValue: false,
    },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  args: {
    children: "Badge Text",
    variant: "default",
    size: "md",
  },
  render: (args) => {
    const [isVisible, setIsVisible] = useState(true);

    if (!isVisible) {
      return (
        <button
          className="text-sm text-primary hover:underline"
          onClick={() => setIsVisible(true)}
        >
          Reset
        </button>
      );
    }

    return (
      <div className="p-4">
        <Badge
          {...args}
          onRemove={args.removable ? () => setIsVisible(false) : undefined}
        >
          {`${args.variant} Badge`}
        </Badge>
      </div>
    );
  },
};

// Separate Documentation story with all examples
export const Documentation: Story = {
  render: () => {
    const [removed, setRemoved] = useState(false);

    return (
      <ComponentDoc
        title="Badge"
        description="A small component used to highlight or label content."
      >
        <ComponentSection title="Examples">
          <ComponentExample
            title="Basic Badges"
            description="Badges come in different variants to suit different use cases."
          >
            <div className="flex flex-wrap gap-2">
              <Badge variant="default">Default</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="primary">Primary</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="tertiary">Tertiary</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="info">Info</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="error">Error</Badge>
            </div>
          </ComponentExample>

          <ComponentExample
            title="Badge Sizes"
            description="Badges come in three different sizes."
          >
            <div className="flex flex-wrap gap-2">
              <Badge size="sm">Small</Badge>
              <Badge size="md">Medium</Badge>
              <Badge size="lg">Large</Badge>
            </div>
          </ComponentExample>

          <ComponentExample
            title="Badges with Icons"
            description="Badges can include icons for better visual communication."
          >
            <div className="flex flex-wrap gap-2">
              <Badge icon={<Check />} variant="success">
                Completed
              </Badge>
              <Badge icon={<AlertCircle />} variant="warning">
                Warning
              </Badge>
              <Badge icon={<Info />} variant="info">
                Information
              </Badge>
            </div>
          </ComponentExample>

          <ComponentExample
            title="Removable Badges"
            description="Badges can be made removable with a close button."
          >
            <div className="flex flex-wrap gap-2">
              {!removed && (
                <Badge
                  removable
                  onRemove={() => setRemoved(true)}
                  variant="primary"
                >
                  Click to remove
                </Badge>
              )}
              <button
                className="text-sm text-primary hover:underline"
                onClick={() => setRemoved(false)}
              >
                Reset
              </button>
            </div>
          </ComponentExample>
        </ComponentSection>

        <ComponentSection title="Props">
          <PropTable
            props={[
              {
                name: "variant",
                type: '"default" | "outline" | "primary" | "secondary" | "tertiary" | "success" | "info" | "warning" | "error"',
                defaultValue: '"default"',
                description: "The visual style of the badge",
              },
              {
                name: "size",
                type: '"sm" | "md" | "lg"',
                defaultValue: '"md"',
                description: "The size of the badge",
              },
              {
                name: "icon",
                type: "React.ReactElement",
                description: "Optional icon to display in the badge",
              },
              {
                name: "removable",
                type: "boolean",
                defaultValue: "false",
                description: "Whether the badge can be removed",
              },
              {
                name: "onRemove",
                type: "() => void",
                description: "Callback when the badge is removed",
              },
              {
                name: "className",
                type: "string",
                description: "Additional CSS classes to apply",
              },
            ]}
          />
        </ComponentSection>

        <ComponentSection title="Features">
          <ul className="list-disc pl-4 space-y-2">
            <li>Multiple visual variants for different contexts</li>
            <li>Three size options (small, medium, large)</li>
            <li>Support for icons</li>
            <li>Removable option with close button</li>
            <li>Dark mode support</li>
            <li>Accessible keyboard navigation</li>
          </ul>
        </ComponentSection>

        <ComponentSection title="Best Practices">
          <DosDonts
            dos={[
              "Use badges for short, concise labels",
              "Choose appropriate variants for different contexts",
              "Include icons when they add clarity",
              "Keep badge text short and clear",
            ]}
            donts={[
              "Don't use badges for long text",
              "Don't use too many badges in one area",
              "Don't use badges for critical information",
              "Don't mix different variants without clear purpose",
            ]}
          />
        </ComponentSection>
      </ComponentDoc>
    );
  },
};
