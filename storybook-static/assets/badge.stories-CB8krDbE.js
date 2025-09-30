import{j as e}from"./jsx-runtime-DR9Q75dM.js";import{R as V,r as h}from"./index-DRjF_FHU.js";import{c as i,C as z,a as s,b as o,P as I,D as P}from"./component-doc-BDu3q6yY.js";import{c}from"./createLucideIcon-CL9dHywW.js";/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=c("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b=c("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B=c("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j=c("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),a=({children:t,icon:n,size:r="md",variant:k="default",removable:w=!1,onRemove:m,className:C,...R})=>{const S={default:"bg-neutral-100 text-neutral-900 dark:bg-neutral-700 dark:text-neutral-100",outline:"border border-neutral-200 text-neutral-900 dark:border-neutral-700 dark:text-neutral-100",primary:"bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-300",secondary:"bg-secondary-100 text-secondary-800 dark:bg-secondary-900 dark:text-secondary-300",tertiary:"bg-tertiary-100 text-tertiary-800 dark:bg-tertiary-900 dark:text-tertiary-300",success:"bg-success-100 text-success-800 dark:bg-success-900 dark:text-success-300",info:"bg-info-100 text-info-800 dark:bg-info-900 dark:text-info-300",warning:"bg-warning-100 text-warning-800 dark:bg-warning-900 dark:text-warning-300",error:"bg-error-100 text-error-800 dark:bg-error-900 dark:text-error-300"},N={sm:"text-xs px-2 py-0.5 rounded",md:"text-sm px-2.5 py-0.5 rounded-md",lg:"text-base px-3 py-1 rounded-md"},D={sm:"w-3 h-3",md:"w-4 h-4",lg:"w-5 h-5"},E=T=>{T.stopPropagation(),m&&m()};return e.jsxs("span",{className:i("inline-flex items-center font-medium",N[r],S[k],C),...R,children:[n&&e.jsx("span",{className:i("mr-1",D[r]),children:V.cloneElement(n,{size:r==="sm"?12:r==="md"?16:20,className:i("flex-shrink-0")})}),t,w&&e.jsx("button",{type:"button",className:i("ml-1 rounded-full focus:outline-none focus:ring-2 focus:ring-inset","hover:bg-black/10 dark:hover:bg-white/10","active:bg-black/20 dark:active:bg-white/20",r==="sm"||r==="md"?"p-0.5":"p-1"),onClick:E,"aria-label":"Remove",children:e.jsx(j,{size:r==="sm"?10:r==="md"?12:14})})]})};a.__docgenInfo={description:"",methods:[],displayName:"Badge",props:{children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},icon:{required:!1,tsType:{name:"ReactReactElement",raw:"React.ReactElement"},description:""},size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"",defaultValue:{value:'"md"',computed:!1}},variant:{required:!1,tsType:{name:"union",raw:`| "default" \r
| "outline" \r
| "primary" \r
| "secondary" \r
| "tertiary" \r
| "success" \r
| "info" \r
| "warning" \r
| "error"`,elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"outline"'},{name:"literal",value:'"primary"'},{name:"literal",value:'"secondary"'},{name:"literal",value:'"tertiary"'},{name:"literal",value:'"success"'},{name:"literal",value:'"info"'},{name:"literal",value:'"warning"'},{name:"literal",value:'"error"'}]},description:"",defaultValue:{value:'"default"',computed:!1}},removable:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},onRemove:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};const O={title:"Design System/Badge",component:a,parameters:{layout:"centered",docs:{disable:!0}},argTypes:{variant:{control:{type:"select"},options:["default","outline","primary","secondary","tertiary","success","info","warning","error"],defaultValue:"default"},size:{control:{type:"select"},options:["sm","md","lg"],defaultValue:"md"},icon:{control:{type:"select"},options:["none","check","info","alert","x"],defaultValue:"none",mapping:{none:void 0,check:e.jsx(y,{}),info:e.jsx(B,{}),alert:e.jsx(b,{}),x:e.jsx(j,{})}},removable:{control:"boolean",defaultValue:!1}}},l={args:{children:"Badge Text",variant:"default",size:"md"},render:t=>{const[n,r]=h.useState(!0);return n?e.jsx("div",{className:"p-4",children:e.jsx(a,{...t,onRemove:t.removable?()=>r(!1):void 0,children:`${t.variant} Badge`})}):e.jsx("button",{className:"text-sm text-primary hover:underline",onClick:()=>r(!0),children:"Reset"})}},d={render:()=>{const[t,n]=h.useState(!1);return e.jsxs(z,{title:"Badge",description:"A small component used to highlight or label content.",children:[e.jsxs(s,{title:"Examples",children:[e.jsx(o,{title:"Basic Badges",description:"Badges come in different variants to suit different use cases.",children:e.jsxs("div",{className:"flex flex-wrap gap-2",children:[e.jsx(a,{variant:"default",children:"Default"}),e.jsx(a,{variant:"outline",children:"Outline"}),e.jsx(a,{variant:"primary",children:"Primary"}),e.jsx(a,{variant:"secondary",children:"Secondary"}),e.jsx(a,{variant:"tertiary",children:"Tertiary"}),e.jsx(a,{variant:"success",children:"Success"}),e.jsx(a,{variant:"info",children:"Info"}),e.jsx(a,{variant:"warning",children:"Warning"}),e.jsx(a,{variant:"error",children:"Error"})]})}),e.jsx(o,{title:"Badge Sizes",description:"Badges come in three different sizes.",children:e.jsxs("div",{className:"flex flex-wrap gap-2",children:[e.jsx(a,{size:"sm",children:"Small"}),e.jsx(a,{size:"md",children:"Medium"}),e.jsx(a,{size:"lg",children:"Large"})]})}),e.jsx(o,{title:"Badges with Icons",description:"Badges can include icons for better visual communication.",children:e.jsxs("div",{className:"flex flex-wrap gap-2",children:[e.jsx(a,{icon:e.jsx(y,{}),variant:"success",children:"Completed"}),e.jsx(a,{icon:e.jsx(b,{}),variant:"warning",children:"Warning"}),e.jsx(a,{icon:e.jsx(B,{}),variant:"info",children:"Information"})]})}),e.jsx(o,{title:"Removable Badges",description:"Badges can be made removable with a close button.",children:e.jsxs("div",{className:"flex flex-wrap gap-2",children:[!t&&e.jsx(a,{removable:!0,onRemove:()=>n(!0),variant:"primary",children:"Click to remove"}),e.jsx("button",{className:"text-sm text-primary hover:underline",onClick:()=>n(!1),children:"Reset"})]})})]}),e.jsx(s,{title:"Props",children:e.jsx(I,{props:[{name:"variant",type:'"default" | "outline" | "primary" | "secondary" | "tertiary" | "success" | "info" | "warning" | "error"',defaultValue:'"default"',description:"The visual style of the badge"},{name:"size",type:'"sm" | "md" | "lg"',defaultValue:'"md"',description:"The size of the badge"},{name:"icon",type:"React.ReactElement",description:"Optional icon to display in the badge"},{name:"removable",type:"boolean",defaultValue:"false",description:"Whether the badge can be removed"},{name:"onRemove",type:"() => void",description:"Callback when the badge is removed"},{name:"className",type:"string",description:"Additional CSS classes to apply"}]})}),e.jsx(s,{title:"Features",children:e.jsxs("ul",{className:"list-disc pl-4 space-y-2",children:[e.jsx("li",{children:"Multiple visual variants for different contexts"}),e.jsx("li",{children:"Three size options (small, medium, large)"}),e.jsx("li",{children:"Support for icons"}),e.jsx("li",{children:"Removable option with close button"}),e.jsx("li",{children:"Dark mode support"}),e.jsx("li",{children:"Accessible keyboard navigation"})]})}),e.jsx(s,{title:"Best Practices",children:e.jsx(P,{dos:["Use badges for short, concise labels","Choose appropriate variants for different contexts","Include icons when they add clarity","Keep badge text short and clear"],donts:["Don't use badges for long text","Don't use too many badges in one area","Don't use badges for critical information","Don't mix different variants without clear purpose"]})})]})}};var p,u,g;l.parameters={...l.parameters,docs:{...(p=l.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    children: "Badge Text",
    variant: "default",
    size: "md"
  },
  render: args => {
    const [isVisible, setIsVisible] = useState(true);
    if (!isVisible) {
      return <button className="text-sm text-primary hover:underline" onClick={() => setIsVisible(true)}>\r
          Reset\r
        </button>;
    }
    return <div className="p-4">\r
        <Badge {...args} onRemove={args.removable ? () => setIsVisible(false) : undefined}>\r
          {\`\${args.variant} Badge\`}\r
        </Badge>\r
      </div>;
  }
}`,...(g=(u=l.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};var f,x,v;d.parameters={...d.parameters,docs:{...(f=d.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => {
    const [removed, setRemoved] = useState(false);
    return <ComponentDoc title="Badge" description="A small component used to highlight or label content.">\r
        <ComponentSection title="Examples">\r
          <ComponentExample title="Basic Badges" description="Badges come in different variants to suit different use cases.">\r
            <div className="flex flex-wrap gap-2">\r
              <Badge variant="default">Default</Badge>\r
              <Badge variant="outline">Outline</Badge>\r
              <Badge variant="primary">Primary</Badge>\r
              <Badge variant="secondary">Secondary</Badge>\r
              <Badge variant="tertiary">Tertiary</Badge>\r
              <Badge variant="success">Success</Badge>\r
              <Badge variant="info">Info</Badge>\r
              <Badge variant="warning">Warning</Badge>\r
              <Badge variant="error">Error</Badge>\r
            </div>\r
          </ComponentExample>\r
\r
          <ComponentExample title="Badge Sizes" description="Badges come in three different sizes.">\r
            <div className="flex flex-wrap gap-2">\r
              <Badge size="sm">Small</Badge>\r
              <Badge size="md">Medium</Badge>\r
              <Badge size="lg">Large</Badge>\r
            </div>\r
          </ComponentExample>\r
\r
          <ComponentExample title="Badges with Icons" description="Badges can include icons for better visual communication.">\r
            <div className="flex flex-wrap gap-2">\r
              <Badge icon={<Check />} variant="success">\r
                Completed\r
              </Badge>\r
              <Badge icon={<AlertCircle />} variant="warning">\r
                Warning\r
              </Badge>\r
              <Badge icon={<Info />} variant="info">\r
                Information\r
              </Badge>\r
            </div>\r
          </ComponentExample>\r
\r
          <ComponentExample title="Removable Badges" description="Badges can be made removable with a close button.">\r
            <div className="flex flex-wrap gap-2">\r
              {!removed && <Badge removable onRemove={() => setRemoved(true)} variant="primary">\r
                  Click to remove\r
                </Badge>}\r
              <button className="text-sm text-primary hover:underline" onClick={() => setRemoved(false)}>\r
                Reset\r
              </button>\r
            </div>\r
          </ComponentExample>\r
        </ComponentSection>\r
\r
        <ComponentSection title="Props">\r
          <PropTable props={[{
          name: "variant",
          type: '"default" | "outline" | "primary" | "secondary" | "tertiary" | "success" | "info" | "warning" | "error"',
          defaultValue: '"default"',
          description: "The visual style of the badge"
        }, {
          name: "size",
          type: '"sm" | "md" | "lg"',
          defaultValue: '"md"',
          description: "The size of the badge"
        }, {
          name: "icon",
          type: "React.ReactElement",
          description: "Optional icon to display in the badge"
        }, {
          name: "removable",
          type: "boolean",
          defaultValue: "false",
          description: "Whether the badge can be removed"
        }, {
          name: "onRemove",
          type: "() => void",
          description: "Callback when the badge is removed"
        }, {
          name: "className",
          type: "string",
          description: "Additional CSS classes to apply"
        }]} />\r
        </ComponentSection>\r
\r
        <ComponentSection title="Features">\r
          <ul className="list-disc pl-4 space-y-2">\r
            <li>Multiple visual variants for different contexts</li>\r
            <li>Three size options (small, medium, large)</li>\r
            <li>Support for icons</li>\r
            <li>Removable option with close button</li>\r
            <li>Dark mode support</li>\r
            <li>Accessible keyboard navigation</li>\r
          </ul>\r
        </ComponentSection>\r
\r
        <ComponentSection title="Best Practices">\r
          <DosDonts dos={["Use badges for short, concise labels", "Choose appropriate variants for different contexts", "Include icons when they add clarity", "Keep badge text short and clear"]} donts={["Don't use badges for long text", "Don't use too many badges in one area", "Don't use badges for critical information", "Don't mix different variants without clear purpose"]} />\r
        </ComponentSection>\r
      </ComponentDoc>;
  }
}`,...(v=(x=d.parameters)==null?void 0:x.docs)==null?void 0:v.source}}};const _=["Default","Documentation"];export{l as Default,d as Documentation,_ as __namedExportsOrder,O as default};
