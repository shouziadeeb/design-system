import type { Meta, StoryObj } from "@storybook/react";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarSection,
  SidebarNavItem,
  SidebarCollapseButton,
} from "@/components/design-system/navigation/sidebar";
import { ComponentDoc } from "@/components/storybook/component-doc";
import { Home, Settings, Users, Bell, Package, LayoutDashboard } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const meta: Meta<typeof Sidebar> = {
  title: "Design System/Navigation/Sidebar",
  component: Sidebar,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    defaultCollapsed: {
      control: 'boolean',
      description: 'Whether the sidebar is collapsed by default',
      defaultValue: false
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes'
    }
  },
  decorators: [
    (Story) => (
      <SidebarProvider>
        <Story />
      </SidebarProvider>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Sidebar>;

const ExampleSidebar = () => {
  return (
    <div className="h-screen relative">
      <SidebarProvider>
        <Sidebar>
          <SidebarHeader 
            logo={<LayoutDashboard className="h-6 w-6" />} 
            title="Design System" 
          />
          <SidebarContent>
            <SidebarSection title="Overview">
              <SidebarNavItem
                icon={<Home className="h-5 w-5" />}
                title="Dashboard"
                active
              />
              <SidebarNavItem
                icon={<Users className="h-5 w-5" />}
                title="Team"
              />
              <SidebarNavItem
                icon={<Settings className="h-5 w-5" />}
                title="Settings"
              />
            </SidebarSection>
            <SidebarSection title="Updates">
              <SidebarNavItem
                icon={<Bell className="h-5 w-5" />}
                title="Notifications"
                badge={<Badge variant="destructive">2</Badge>}
              />
              <SidebarNavItem
                icon={<Package className="h-5 w-5" />}
                title="Components"
              />
            </SidebarSection>
          </SidebarContent>
          <SidebarFooter>
            <SidebarCollapseButton />
          </SidebarFooter>
        </Sidebar>
        <main className="pl-64 p-8 transition-all duration-300">
          <div className="max-w-4xl mx-auto">
            <div className="rounded-lg border-2 border-dashed p-8 h-[calc(100vh-4rem)] flex items-center justify-center">
              <div className="text-center space-y-2">
                <h1 className="text-2xl font-semibold">Main Content Area</h1>
                <p className="text-muted-foreground">This area adjusts when the sidebar is collapsed or expanded</p>
              </div>
            </div>
          </div>
        </main>
      </SidebarProvider>
    </div>
  );
};

// Basic example with controls
export const Basic: Story = {
  args: {
    defaultCollapsed: false,
    children: (
      <>
        <SidebarHeader 
          logo={<LayoutDashboard className="h-6 w-6" />} 
          title="Design System"
        />
        <SidebarContent>
          <SidebarSection title="Overview">
            <SidebarNavItem icon={<Home />} href="#" active>
              Dashboard
            </SidebarNavItem>
            <SidebarNavItem icon={<Package />} href="#">
              Components
              <Badge variant="secondary" className="ml-auto">New</Badge>
            </SidebarNavItem>
          </SidebarSection>
          <SidebarSection title="Updates">
            <SidebarNavItem icon={<Bell />} href="#">
              Notifications
              <Badge className="ml-auto">5</Badge>
            </SidebarNavItem>
            <SidebarNavItem icon={<Settings />} href="#">
              Settings
            </SidebarNavItem>
          </SidebarSection>
        </SidebarContent>
        <SidebarFooter>
          <SidebarCollapseButton />
        </SidebarFooter>
      </>
    )
  }
};

// Collapsed variant
export const Collapsed: Story = {
  args: {
    ...Basic.args,
    defaultCollapsed: true
  }
};

// With custom width
export const CustomWidth: Story = {
  args: {
    ...Basic.args,
    className: 'w-80' // wider sidebar
  }
};

// Documentation story
export const Documentation: Story = {
  render: () => (
    <ComponentDoc
      title="Sidebar"
      description="A responsive sidebar navigation component with collapsible functionality."
    >
      <ExampleSidebar />
    </ComponentDoc>
  ),
}; 