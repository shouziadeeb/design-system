import{j as e}from"./jsx-runtime-DR9Q75dM.js";import{r as I}from"./index-DRjF_FHU.js";import{c as r,C,a as i,b as l,P as x,D as N}from"./component-doc-BDu3q6yY.js";import{c as D}from"./createLucideIcon-CL9dHywW.js";/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w=D("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]),t=({title:c,children:d,defaultOpen:A=!1,disabled:n=!1,id:j})=>{var h;const[o,v]=I.useState(A),p=j||`accordion-item-${((h=crypto.randomUUID)==null?void 0:h.call(crypto))||Math.random().toString(36).substr(2,9)}`,m=`${p}-content`,u=`${p}-header`;return e.jsxs("div",{className:r("border-b border-neutral-200 dark:border-neutral-700",n&&"opacity-50 cursor-not-allowed"),children:[e.jsx("h3",{children:e.jsxs("button",{type:"button",id:u,className:r("flex w-full items-center justify-between px-6 py-4 text-left font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors",n?"cursor-not-allowed text-neutral-400 dark:text-neutral-600":"hover:bg-neutral-50 dark:hover:bg-neutral-800"),onClick:()=>{n||v(!o)},"aria-expanded":o,"aria-controls":m,"aria-disabled":n,disabled:n,children:[e.jsx("span",{children:c}),e.jsx(w,{className:r("h-5 w-5 text-neutral-500 transition-transform duration-200",o&&"rotate-180")})]})}),e.jsx("div",{id:m,role:"region","aria-labelledby":u,className:r("overflow-hidden transition-all duration-300",o?"animate-accordion-down":"animate-accordion-up h-0"),children:o&&e.jsx("div",{className:"px-6 py-3",children:d})})]})},a=({children:c,className:d})=>e.jsx("div",{className:r("border border-neutral-200 rounded-lg overflow-hidden dark:border-neutral-700",d),children:c});t.__docgenInfo={description:"",methods:[],displayName:"AccordionItem",props:{title:{required:!0,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},defaultOpen:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},id:{required:!1,tsType:{name:"string"},description:""}}};a.__docgenInfo={description:"",methods:[],displayName:"Accordion",props:{children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};const R={title:"Design System/Accordion",component:a,parameters:{layout:"centered"},tags:["autodocs"]},s={render:()=>e.jsxs(C,{title:"Accordion",description:"A vertically stacked set of interactive headings that each reveal an associated section of content.",children:[e.jsxs(i,{title:"Examples",children:[e.jsx(l,{title:"Basic Accordion",description:"A simple accordion with multiple items.",children:e.jsx("div",{className:"w-[600px]",children:e.jsxs(a,{children:[e.jsx(t,{title:"What is an accordion?",children:e.jsx("p",{className:"text-sm text-neutral-600 dark:text-neutral-400",children:"An accordion is a vertically stacked set of interactive headings that each reveal an associated section of content."})}),e.jsx(t,{title:"How do I use it?",children:e.jsx("p",{className:"text-sm text-neutral-600 dark:text-neutral-400",children:"Click on the accordion headers to expand or collapse the content sections."})}),e.jsx(t,{title:"Can I have multiple items open?",children:e.jsx("p",{className:"text-sm text-neutral-600 dark:text-neutral-400",children:"Yes, each accordion item can be opened and closed independently."})})]})})}),e.jsx(l,{title:"Accordion with Default Open Item",description:"An accordion with a default open item.",children:e.jsx("div",{className:"w-[600px]",children:e.jsxs(a,{children:[e.jsx(t,{title:"Default Open Item",defaultOpen:!0,children:e.jsx("p",{className:"text-sm text-neutral-600 dark:text-neutral-400",children:"This item is open by default when the accordion loads."})}),e.jsx(t,{title:"Closed Item",children:e.jsx("p",{className:"text-sm text-neutral-600 dark:text-neutral-400",children:"This item is closed by default."})})]})})}),e.jsx(l,{title:"Disabled Accordion Item",description:"An accordion with a disabled item.",children:e.jsx("div",{className:"w-[600px]",children:e.jsxs(a,{children:[e.jsx(t,{title:"Enabled Item",children:e.jsx("p",{className:"text-sm text-neutral-600 dark:text-neutral-400",children:"This item can be opened and closed."})}),e.jsx(t,{title:"Disabled Item",disabled:!0,children:e.jsx("p",{className:"text-sm text-neutral-600 dark:text-neutral-400",children:"This item is disabled and cannot be opened."})})]})})})]}),e.jsx(i,{title:"Props",children:e.jsx(x,{props:[{name:"className",type:"string",description:"Additional CSS classes to apply to the accordion container"}]})}),e.jsx(i,{title:"Subcomponents",children:e.jsx(x,{props:[{name:"AccordionItem",type:"React.ComponentType",description:"Individual accordion item component",props:[{name:"title",type:"string",description:"The title of the accordion item"},{name:"defaultOpen",type:"boolean",defaultValue:"false",description:"Whether the item is open by default"},{name:"disabled",type:"boolean",defaultValue:"false",description:"Whether the item is disabled"},{name:"id",type:"string",description:"Optional ID for the accordion item"},{name:"children",type:"React.ReactNode",description:"Content of the accordion item"}]}]})}),e.jsx(i,{title:"Features",children:e.jsxs("ul",{className:"list-disc pl-4 space-y-2",children:[e.jsx("li",{children:"Keyboard navigation support"}),e.jsx("li",{children:"Animated expand/collapse transitions"}),e.jsx("li",{children:"Disabled state for items"}),e.jsx("li",{children:"Default open state for items"}),e.jsx("li",{children:"Accessible ARIA attributes"}),e.jsx("li",{children:"Dark mode support"})]})}),e.jsx(i,{title:"Best Practices",children:e.jsx(N,{dos:["Use clear and concise titles for accordion items","Group related content into logical sections","Keep content within each section focused and relevant","Consider mobile responsiveness"],donts:["Don't nest accordions within accordions","Don't use accordions for simple content that could be shown directly","Don't make accordion titles too long","Don't forget to test keyboard navigation"]})})]})};var f,b,y;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => <ComponentDoc title="Accordion" description="A vertically stacked set of interactive headings that each reveal an associated section of content.">\r
      <ComponentSection title="Examples">\r
        <ComponentExample title="Basic Accordion" description="A simple accordion with multiple items.">\r
          <div className="w-[600px]">\r
            <Accordion>\r
              <AccordionItem title="What is an accordion?">\r
                <p className="text-sm text-neutral-600 dark:text-neutral-400">\r
                  An accordion is a vertically stacked set of interactive headings that each reveal an associated section of content.\r
                </p>\r
              </AccordionItem>\r
              <AccordionItem title="How do I use it?">\r
                <p className="text-sm text-neutral-600 dark:text-neutral-400">\r
                  Click on the accordion headers to expand or collapse the content sections.\r
                </p>\r
              </AccordionItem>\r
              <AccordionItem title="Can I have multiple items open?">\r
                <p className="text-sm text-neutral-600 dark:text-neutral-400">\r
                  Yes, each accordion item can be opened and closed independently.\r
                </p>\r
              </AccordionItem>\r
            </Accordion>\r
          </div>\r
        </ComponentExample>\r
\r
        <ComponentExample title="Accordion with Default Open Item" description="An accordion with a default open item.">\r
          <div className="w-[600px]">\r
            <Accordion>\r
              <AccordionItem title="Default Open Item" defaultOpen>\r
                <p className="text-sm text-neutral-600 dark:text-neutral-400">\r
                  This item is open by default when the accordion loads.\r
                </p>\r
              </AccordionItem>\r
              <AccordionItem title="Closed Item">\r
                <p className="text-sm text-neutral-600 dark:text-neutral-400">\r
                  This item is closed by default.\r
                </p>\r
              </AccordionItem>\r
            </Accordion>\r
          </div>\r
        </ComponentExample>\r
\r
        <ComponentExample title="Disabled Accordion Item" description="An accordion with a disabled item.">\r
          <div className="w-[600px]">\r
            <Accordion>\r
              <AccordionItem title="Enabled Item">\r
                <p className="text-sm text-neutral-600 dark:text-neutral-400">\r
                  This item can be opened and closed.\r
                </p>\r
              </AccordionItem>\r
              <AccordionItem title="Disabled Item" disabled>\r
                <p className="text-sm text-neutral-600 dark:text-neutral-400">\r
                  This item is disabled and cannot be opened.\r
                </p>\r
              </AccordionItem>\r
            </Accordion>\r
          </div>\r
        </ComponentExample>\r
      </ComponentSection>\r
\r
      <ComponentSection title="Props">\r
        <PropTable props={[{
        name: "className",
        type: "string",
        description: "Additional CSS classes to apply to the accordion container"
      }]} />\r
      </ComponentSection>\r
\r
      <ComponentSection title="Subcomponents">\r
        <PropTable props={[{
        name: "AccordionItem",
        type: "React.ComponentType",
        description: "Individual accordion item component",
        props: [{
          name: "title",
          type: "string",
          description: "The title of the accordion item"
        }, {
          name: "defaultOpen",
          type: "boolean",
          defaultValue: "false",
          description: "Whether the item is open by default"
        }, {
          name: "disabled",
          type: "boolean",
          defaultValue: "false",
          description: "Whether the item is disabled"
        }, {
          name: "id",
          type: "string",
          description: "Optional ID for the accordion item"
        }, {
          name: "children",
          type: "React.ReactNode",
          description: "Content of the accordion item"
        }]
      }]} />\r
      </ComponentSection>\r
\r
      <ComponentSection title="Features">\r
        <ul className="list-disc pl-4 space-y-2">\r
          <li>Keyboard navigation support</li>\r
          <li>Animated expand/collapse transitions</li>\r
          <li>Disabled state for items</li>\r
          <li>Default open state for items</li>\r
          <li>Accessible ARIA attributes</li>\r
          <li>Dark mode support</li>\r
        </ul>\r
      </ComponentSection>\r
\r
      <ComponentSection title="Best Practices">\r
        <DosDonts dos={["Use clear and concise titles for accordion items", "Group related content into logical sections", "Keep content within each section focused and relevant", "Consider mobile responsiveness"]} donts={["Don't nest accordions within accordions", "Don't use accordions for simple content that could be shown directly", "Don't make accordion titles too long", "Don't forget to test keyboard navigation"]} />\r
      </ComponentSection>\r
    </ComponentDoc>
}`,...(y=(b=s.parameters)==null?void 0:b.docs)==null?void 0:y.source}}};const E=["Default"];export{s as Default,E as __namedExportsOrder,R as default};
