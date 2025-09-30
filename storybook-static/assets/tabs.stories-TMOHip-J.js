import{j as e}from"./jsx-runtime-DR9Q75dM.js";import{R as i,r as k}from"./index-DRjF_FHU.js";import{c,C as K,a as d,P as R,D as L}from"./component-doc-BDu3q6yY.js";import{H as M,U as Q,S as _}from"./users-PH-AzTQp.js";import"./createLucideIcon-CL9dHywW.js";const s=i.forwardRef(({children:b},a)=>e.jsx("div",{ref:a,role:"tabpanel",children:b}));s.displayName="Tab";const N=i.forwardRef(({children:b,defaultValue:a,value:h,onChange:f,orientation:r="horizontal",className:W,panelClassName:O},$)=>{var C;const g=i.Children.toArray(b).filter(t=>i.isValidElement(t)&&t.type===s),F=a||((C=g[0])==null?void 0:C.props.value),[v,j]=k.useState(F),l=h!==void 0?h:v;k.useEffect(()=>{a&&a!==v&&j(a)},[a,v]);const G=t=>{h||j(t),f==null||f(t)},x=g.find(t=>t.props.value===l);return e.jsxs("div",{ref:$,className:c("flex",r==="vertical"?"flex-row":"flex-col",W),children:[e.jsx("div",{role:"tablist","aria-orientation":r,className:c("flex",r==="vertical"?"flex-col border-r border-neutral-200 dark:border-neutral-700 min-w-[200px]":"flex-row border-b border-neutral-200 dark:border-neutral-700"),children:g.map(t=>{const{label:J,value:o,icon:S,disabled:y}=t.props,T=l===o;return e.jsxs("button",{role:"tab",id:`tab-${o}`,"aria-selected":T,"aria-controls":`tabpanel-${o}`,tabIndex:T?0:-1,disabled:y,className:c("flex items-center gap-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",r==="vertical"?"py-3 px-4 justify-start border-l-2":"py-3 px-4 justify-center border-b-2",T?"border-primary text-primary":"border-transparent text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100",y&&"opacity-50 cursor-not-allowed"),onClick:()=>!y&&G(o),children:[S&&i.cloneElement(S,{className:"h-4 w-4"}),J]},o)})}),e.jsx("div",{role:"tabpanel",id:`tabpanel-${l}`,"aria-labelledby":`tab-${l}`,className:c("p-6 focus:outline-none",r==="vertical"?"flex-1":"",O),tabIndex:0,children:x==null?void 0:x.props.children})]})});N.displayName="Tabs";s.__docgenInfo={description:"",methods:[],displayName:"Tab",props:{label:{required:!0,tsType:{name:"string"},description:"The label for the tab"},value:{required:!0,tsType:{name:"string"},description:"The value/id of the tab (must be unique)"},icon:{required:!1,tsType:{name:"ReactReactElement",raw:"React.ReactElement"},description:"Optional icon for the tab"},disabled:{required:!1,tsType:{name:"boolean"},description:"Whether the tab is disabled"},children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"Content of the tab"}}};N.__docgenInfo={description:"",methods:[],displayName:"Tabs",props:{children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"Array of Tab components"},defaultValue:{required:!1,tsType:{name:"string"},description:"Default selected tab value"},value:{required:!1,tsType:{name:"string"},description:"Currently selected tab value (controlled)"},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:"Callback when tab changes"},orientation:{required:!1,tsType:{name:"union",raw:'"horizontal" | "vertical"',elements:[{name:"literal",value:'"horizontal"'},{name:"literal",value:'"vertical"'}]},description:"Tab orientation",defaultValue:{value:'"horizontal"',computed:!1}},className:{required:!1,tsType:{name:"string"},description:"Additional classes for tabs container"},panelClassName:{required:!1,tsType:{name:"string"},description:"Additional classes for tab panel container"}}};const ne={title:"Design System/Navigation/Tabs",component:N,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{orientation:{control:"radio",options:["horizontal","vertical"],description:"The orientation of the tabs",defaultValue:"horizontal"},defaultValue:{control:"text",description:"The default selected tab value"},className:{control:"text",description:"Additional CSS classes"},panelClassName:{control:"text",description:"Additional CSS classes for the panel"}}},n={args:{defaultValue:"home",orientation:"horizontal",children:[e.jsx(s,{value:"home",label:"Home",icon:e.jsx(M,{className:"h-4 w-4"}),children:e.jsxs("div",{className:"p-4 rounded-lg border",children:[e.jsx("h4",{className:"font-medium mb-2",children:"Home Content"}),e.jsx("p",{className:"text-neutral-600 dark:text-neutral-400",children:"This is the home tab content. You can put any content here."})]})},"home"),e.jsx(s,{value:"profile",label:"Profile",icon:e.jsx(Q,{className:"h-4 w-4"}),children:e.jsxs("div",{className:"p-4 rounded-lg border",children:[e.jsx("h4",{className:"font-medium mb-2",children:"Profile Content"}),e.jsx("p",{className:"text-neutral-600 dark:text-neutral-400",children:"This is the profile tab content. You can put any content here."})]})},"profile"),e.jsx(s,{value:"settings",label:"Settings",icon:e.jsx(_,{className:"h-4 w-4"}),children:e.jsxs("div",{className:"p-4 rounded-lg border",children:[e.jsx("h4",{className:"font-medium mb-2",children:"Settings Content"}),e.jsx("p",{className:"text-neutral-600 dark:text-neutral-400",children:"This is the settings tab content. You can put any content here."})]})},"settings")]}},p={args:{...n.args,orientation:"vertical"}};var w;const m={args:{...n.args,children:[...((w=n.args)==null?void 0:w.children).slice(0,2),e.jsx(s,{value:"settings",label:"Settings",icon:e.jsx(_,{className:"h-4 w-4"}),disabled:!0,children:e.jsxs("div",{className:"p-4 rounded-lg border",children:[e.jsx("h4",{className:"font-medium mb-2",children:"Settings Content"}),e.jsx("p",{className:"text-neutral-600 dark:text-neutral-400",children:"This tab is disabled and cannot be selected."})]})},"settings")]}},u={render:()=>e.jsxs(K,{title:"Tabs",description:"A component for organizing content into multiple panels that can be switched between.",children:[e.jsx(TabsExample,{}),e.jsx(d,{title:"Props",children:e.jsx(R,{props:[{name:"defaultValue",type:"string",description:"The default selected tab value"},{name:"value",type:"string",description:"The controlled selected tab value"},{name:"onChange",type:"(value: string) => void",description:"Callback when tab changes"},{name:"orientation",type:'"horizontal" | "vertical"',defaultValue:'"horizontal"',description:"Tab orientation"},{name:"className",type:"string",description:"Additional classes for tabs container"},{name:"panelClassName",type:"string",description:"Additional classes for tab panel container"}]})}),e.jsx(d,{title:"Subcomponents",children:e.jsx(R,{props:[{name:"Tab",type:"React.ComponentType",description:"Individual tab component",props:[{name:"label",type:"string",description:"The label for the tab"},{name:"value",type:"string",description:"The value/id of the tab"},{name:"icon",type:"React.ReactElement",description:"Optional icon for the tab"},{name:"disabled",type:"boolean",description:"Whether the tab is disabled"},{name:"children",type:"React.ReactNode",description:"Content of the tab"}]}]})}),e.jsx(d,{title:"Features",children:e.jsxs("ul",{className:"list-disc pl-4 space-y-2",children:[e.jsx("li",{children:"Horizontal and vertical orientations"}),e.jsx("li",{children:"Support for icons"}),e.jsx("li",{children:"Disabled state for tabs"}),e.jsx("li",{children:"Controlled and uncontrolled modes"}),e.jsx("li",{children:"Accessible keyboard navigation"}),e.jsx("li",{children:"Dark mode support"})]})}),e.jsx(d,{title:"Best Practices",children:e.jsx(L,{dos:["Use clear and concise labels for tabs","Group related content into logical tab sections","Use icons that are easily recognizable","Provide visual feedback for active tabs"],donts:["Don't use too many tabs in one interface","Don't use ambiguous icons without labels","Don't make tabs too small to click","Don't forget to test keyboard navigation"]})})]})};var D,z,A;n.parameters={...n.parameters,docs:{...(D=n.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    defaultValue: 'home',
    orientation: 'horizontal',
    children: [<Tab key="home" value="home" label="Home" icon={<Home className="h-4 w-4" />}>\r
        <div className="p-4 rounded-lg border">\r
          <h4 className="font-medium mb-2">Home Content</h4>\r
          <p className="text-neutral-600 dark:text-neutral-400">\r
            This is the home tab content. You can put any content here.\r
          </p>\r
        </div>\r
      </Tab>, <Tab key="profile" value="profile" label="Profile" icon={<Users className="h-4 w-4" />}>\r
        <div className="p-4 rounded-lg border">\r
          <h4 className="font-medium mb-2">Profile Content</h4>\r
          <p className="text-neutral-600 dark:text-neutral-400">\r
            This is the profile tab content. You can put any content here.\r
          </p>\r
        </div>\r
      </Tab>, <Tab key="settings" value="settings" label="Settings" icon={<Settings className="h-4 w-4" />}>\r
        <div className="p-4 rounded-lg border">\r
          <h4 className="font-medium mb-2">Settings Content</h4>\r
          <p className="text-neutral-600 dark:text-neutral-400">\r
            This is the settings tab content. You can put any content here.\r
          </p>\r
        </div>\r
      </Tab>]
  }
}`,...(A=(z=n.parameters)==null?void 0:z.docs)==null?void 0:A.source}}};var P,q,E;p.parameters={...p.parameters,docs:{...(P=p.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    ...Basic.args,
    orientation: 'vertical'
  }
}`,...(E=(q=p.parameters)==null?void 0:q.docs)==null?void 0:E.source}}};var V,H,B;m.parameters={...m.parameters,docs:{...(V=m.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    ...Basic.args,
    children: [...(Basic.args?.children as React.ReactElement[]).slice(0, 2), <Tab key="settings" value="settings" label="Settings" icon={<Settings className="h-4 w-4" />} disabled>\r
        <div className="p-4 rounded-lg border">\r
          <h4 className="font-medium mb-2">Settings Content</h4>\r
          <p className="text-neutral-600 dark:text-neutral-400">\r
            This tab is disabled and cannot be selected.\r
          </p>\r
        </div>\r
      </Tab>]
  }
}`,...(B=(H=m.parameters)==null?void 0:H.docs)==null?void 0:B.source}}};var U,I,Y;u.parameters={...u.parameters,docs:{...(U=u.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: () => <ComponentDoc title="Tabs" description="A component for organizing content into multiple panels that can be switched between.">\r
      <TabsExample />\r
\r
      <ComponentSection title="Props">\r
        <PropTable props={[{
        name: "defaultValue",
        type: "string",
        description: "The default selected tab value"
      }, {
        name: "value",
        type: "string",
        description: "The controlled selected tab value"
      }, {
        name: "onChange",
        type: "(value: string) => void",
        description: "Callback when tab changes"
      }, {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        defaultValue: '"horizontal"',
        description: "Tab orientation"
      }, {
        name: "className",
        type: "string",
        description: "Additional classes for tabs container"
      }, {
        name: "panelClassName",
        type: "string",
        description: "Additional classes for tab panel container"
      }]} />\r
      </ComponentSection>\r
\r
      <ComponentSection title="Subcomponents">\r
        <PropTable props={[{
        name: "Tab",
        type: "React.ComponentType",
        description: "Individual tab component",
        props: [{
          name: "label",
          type: "string",
          description: "The label for the tab"
        }, {
          name: "value",
          type: "string",
          description: "The value/id of the tab"
        }, {
          name: "icon",
          type: "React.ReactElement",
          description: "Optional icon for the tab"
        }, {
          name: "disabled",
          type: "boolean",
          description: "Whether the tab is disabled"
        }, {
          name: "children",
          type: "React.ReactNode",
          description: "Content of the tab"
        }]
      }]} />\r
      </ComponentSection>\r
\r
      <ComponentSection title="Features">\r
        <ul className="list-disc pl-4 space-y-2">\r
          <li>Horizontal and vertical orientations</li>\r
          <li>Support for icons</li>\r
          <li>Disabled state for tabs</li>\r
          <li>Controlled and uncontrolled modes</li>\r
          <li>Accessible keyboard navigation</li>\r
          <li>Dark mode support</li>\r
        </ul>\r
      </ComponentSection>\r
\r
      <ComponentSection title="Best Practices">\r
        <DosDonts dos={["Use clear and concise labels for tabs", "Group related content into logical tab sections", "Use icons that are easily recognizable", "Provide visual feedback for active tabs"]} donts={["Don't use too many tabs in one interface", "Don't use ambiguous icons without labels", "Don't make tabs too small to click", "Don't forget to test keyboard navigation"]} />\r
      </ComponentSection>\r
    </ComponentDoc>
}`,...(Y=(I=u.parameters)==null?void 0:I.docs)==null?void 0:Y.source}}};const se=["Basic","Vertical","WithDisabledTab","Documentation"];export{n as Basic,u as Documentation,p as Vertical,m as WithDisabledTab,se as __namedExportsOrder,ne as default};
