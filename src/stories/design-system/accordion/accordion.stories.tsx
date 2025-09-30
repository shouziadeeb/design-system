import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, AccordionItem } from "@/components/design-system/accordion/accordion";
import { ComponentDoc, ComponentSection, ComponentExample, PropTable, DosDonts } from "@/components/storybook/component-doc";

const meta: Meta<typeof Accordion> = {
  title: "Design System/Accordion",
  component: Accordion,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Accordion>;

export const Default: Story = {
  render: () => (
    <ComponentDoc
      title="Accordion"
      description="A vertically stacked set of interactive headings that each reveal an associated section of content."
    >
      <ComponentSection title="Examples">
        <ComponentExample
          title="Basic Accordion"
          description="A simple accordion with multiple items."
        >
          <div className="w-[600px]">
            <Accordion>
              <AccordionItem title="What is an accordion?">
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  An accordion is a vertically stacked set of interactive headings that each reveal an associated section of content.
                </p>
              </AccordionItem>
              <AccordionItem title="How do I use it?">
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  Click on the accordion headers to expand or collapse the content sections.
                </p>
              </AccordionItem>
              <AccordionItem title="Can I have multiple items open?">
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  Yes, each accordion item can be opened and closed independently.
                </p>
              </AccordionItem>
            </Accordion>
          </div>
        </ComponentExample>

        <ComponentExample
          title="Accordion with Default Open Item"
          description="An accordion with a default open item."
        >
          <div className="w-[600px]">
            <Accordion>
              <AccordionItem title="Default Open Item" defaultOpen>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  This item is open by default when the accordion loads.
                </p>
              </AccordionItem>
              <AccordionItem title="Closed Item">
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  This item is closed by default.
                </p>
              </AccordionItem>
            </Accordion>
          </div>
        </ComponentExample>

        <ComponentExample
          title="Disabled Accordion Item"
          description="An accordion with a disabled item."
        >
          <div className="w-[600px]">
            <Accordion>
              <AccordionItem title="Enabled Item">
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  This item can be opened and closed.
                </p>
              </AccordionItem>
              <AccordionItem title="Disabled Item" disabled>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  This item is disabled and cannot be opened.
                </p>
              </AccordionItem>
            </Accordion>
          </div>
        </ComponentExample>
      </ComponentSection>

      <ComponentSection title="Props">
        <PropTable
          props={[
            {
              name: "className",
              type: "string",
              description: "Additional CSS classes to apply to the accordion container",
            },
          ]}
        />
      </ComponentSection>

      <ComponentSection title="Subcomponents">
        <PropTable
          props={[
            {
              name: "AccordionItem",
              type: "React.ComponentType",
              description: "Individual accordion item component",
              props: [
                {
                  name: "title",
                  type: "string",
                  description: "The title of the accordion item",
                },
                {
                  name: "defaultOpen",
                  type: "boolean",
                  defaultValue: "false",
                  description: "Whether the item is open by default",
                },
                {
                  name: "disabled",
                  type: "boolean",
                  defaultValue: "false",
                  description: "Whether the item is disabled",
                },
                {
                  name: "id",
                  type: "string",
                  description: "Optional ID for the accordion item",
                },
                {
                  name: "children",
                  type: "React.ReactNode",
                  description: "Content of the accordion item",
                },
              ],
            },
          ]}
        />
      </ComponentSection>

      <ComponentSection title="Features">
        <ul className="list-disc pl-4 space-y-2">
          <li>Keyboard navigation support</li>
          <li>Animated expand/collapse transitions</li>
          <li>Disabled state for items</li>
          <li>Default open state for items</li>
          <li>Accessible ARIA attributes</li>
          <li>Dark mode support</li>
        </ul>
      </ComponentSection>

      <ComponentSection title="Best Practices">
        <DosDonts
          dos={[
            "Use clear and concise titles for accordion items",
            "Group related content into logical sections",
            "Keep content within each section focused and relevant",
            "Consider mobile responsiveness",
          ]}
          donts={[
            "Don't nest accordions within accordions",
            "Don't use accordions for simple content that could be shown directly",
            "Don't make accordion titles too long",
            "Don't forget to test keyboard navigation",
          ]}
        />
      </ComponentSection>
    </ComponentDoc>
  ),
}; 