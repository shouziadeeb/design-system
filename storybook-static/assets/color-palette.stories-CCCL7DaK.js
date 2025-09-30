import{j as e}from"./jsx-runtime-DR9Q75dM.js";import{c as h,C as f,a as n,b as p,P as N,D as v}from"./component-doc-BDu3q6yY.js";import"./index-DRjF_FHU.js";const b=({colorName:a,shade:o,hex:t,className:r})=>{const C=s=>{let c=0,d=0,m=0;return s.length===4?(c=parseInt(s[1]+s[1],16),d=parseInt(s[2]+s[2],16),m=parseInt(s[3]+s[3],16)):s.length===7&&(c=parseInt(s.substring(1,3),16),d=parseInt(s.substring(3,5),16),m=parseInt(s.substring(5,7),16)),(c*299+d*587+m*114)/1e3>=128?"text-black":"text-white"};return e.jsxs("div",{className:h("flex flex-col",r),children:[e.jsx("div",{className:h("h-20 rounded-t-md flex items-end p-2",C(t)),style:{backgroundColor:t},children:e.jsx("div",{className:"text-xs font-medium",children:o})}),e.jsxs("div",{className:"bg-white dark:bg-neutral-800 p-2 rounded-b-md border-t-0 border border-neutral-200 dark:border-neutral-700",children:[e.jsx("div",{className:"text-xs font-medium truncate",children:a}),e.jsx("div",{className:"text-xs text-neutral-500 dark:text-neutral-400 font-mono mt-1",children:t})]})]})},j=({title:a,colors:o,className:t})=>e.jsxs("div",{className:t,children:[e.jsx("h3",{className:"text-lg font-semibold mb-3",children:a}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4",children:o.map(r=>e.jsx(b,{colorName:r.name,shade:r.shade,hex:r.hex},`${r.name}-${r.shade}`))})]}),i=({className:a})=>{const o=[{title:"Primary Colors",colors:[{name:"Primary",shade:"50",hex:"#EEF2FF"},{name:"Primary",shade:"100",hex:"#E0E7FF"},{name:"Primary",shade:"200",hex:"#C7D2FE"},{name:"Primary",shade:"300",hex:"#A5B4FC"},{name:"Primary",shade:"400",hex:"#818CF8"},{name:"Primary",shade:"500",hex:"#4F46E5"},{name:"Primary",shade:"600",hex:"#4338CA"},{name:"Primary",shade:"700",hex:"#3730A3"},{name:"Primary",shade:"800",hex:"#312E81"},{name:"Primary",shade:"900",hex:"#24225A"}]},{title:"Secondary Colors",colors:[{name:"Secondary",shade:"50",hex:"#ECFDFF"},{name:"Secondary",shade:"100",hex:"#CFF9FE"},{name:"Secondary",shade:"200",hex:"#A5F0FC"},{name:"Secondary",shade:"300",hex:"#67E3F9"},{name:"Secondary",shade:"400",hex:"#22CCDE"},{name:"Secondary",shade:"500",hex:"#06B6D4"},{name:"Secondary",shade:"600",hex:"#0891B2"},{name:"Secondary",shade:"700",hex:"#0E7490"},{name:"Secondary",shade:"800",hex:"#155E75"},{name:"Secondary",shade:"900",hex:"#164E63"}]},{title:"Tertiary Colors",colors:[{name:"Tertiary",shade:"50",hex:"#F5F3FF"},{name:"Tertiary",shade:"100",hex:"#EDE9FE"},{name:"Tertiary",shade:"200",hex:"#DDD6FE"},{name:"Tertiary",shade:"300",hex:"#C4B5FD"},{name:"Tertiary",shade:"400",hex:"#A78BFA"},{name:"Tertiary",shade:"500",hex:"#8B5CF6"},{name:"Tertiary",shade:"600",hex:"#7C3AED"},{name:"Tertiary",shade:"700",hex:"#6D28D9"},{name:"Tertiary",shade:"800",hex:"#5B21B6"},{name:"Tertiary",shade:"900",hex:"#4C1D95"}]},{title:"Neutral Colors",colors:[{name:"Neutral",shade:"50",hex:"#FAFAFA"},{name:"Neutral",shade:"100",hex:"#F4F4F5"},{name:"Neutral",shade:"200",hex:"#E4E4E7"},{name:"Neutral",shade:"300",hex:"#D4D4D8"},{name:"Neutral",shade:"400",hex:"#A1A1AA"},{name:"Neutral",shade:"500",hex:"#71717A"},{name:"Neutral",shade:"600",hex:"#52525B"},{name:"Neutral",shade:"700",hex:"#3F3F46"},{name:"Neutral",shade:"800",hex:"#27272A"},{name:"Neutral",shade:"900",hex:"#18181B"}]},{title:"Semantic Colors",colors:[{name:"Success",shade:"500",hex:"#10B981"},{name:"Info",shade:"500",hex:"#3B82F6"},{name:"Warning",shade:"500",hex:"#F59E0B"},{name:"Error",shade:"500",hex:"#EF4444"},{name:"Surface",shade:"1",hex:"#F8FAFC"}]}];return e.jsx("div",{className:h("space-y-8",a),children:o.map(t=>e.jsx(j,{title:t.title,colors:t.colors},t.title))})};i.__docgenInfo={description:"",methods:[],displayName:"ColorPalette",props:{className:{required:!1,tsType:{name:"string"},description:""}}};const E={title:"Design System/Color System/Color Palette",component:i,parameters:{layout:"centered"},tags:["autodocs"]},l={render:()=>e.jsxs(f,{title:"Color Palette",description:"A comprehensive color system that provides a consistent visual language across the application.",children:[e.jsxs(n,{title:"Examples",children:[e.jsx(p,{title:"Full Color Palette",description:"The complete color palette showing all available colors and their shades.",children:e.jsx("div",{className:"w-full max-w-6xl",children:e.jsx(i,{})})}),e.jsx(p,{title:"Custom Color Group",description:"Individual color groups can be used independently.",children:e.jsx("div",{className:"w-full max-w-6xl",children:e.jsx(i,{className:"space-y-4"})})})]}),e.jsx(n,{title:"Color Groups",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-2",children:"Primary Colors"}),e.jsx("p",{className:"text-sm text-neutral-600 dark:text-neutral-400",children:"The primary color palette is used for main actions, links, and important elements."})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-2",children:"Secondary Colors"}),e.jsx("p",{className:"text-sm text-neutral-600 dark:text-neutral-400",children:"Secondary colors complement the primary palette and are used for supporting elements."})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-2",children:"Tertiary Colors"}),e.jsx("p",{className:"text-sm text-neutral-600 dark:text-neutral-400",children:"Tertiary colors provide additional options for UI elements and accents."})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-2",children:"Neutral Colors"}),e.jsx("p",{className:"text-sm text-neutral-600 dark:text-neutral-400",children:"Neutral colors are used for backgrounds, borders, and text in various contexts."})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-2",children:"Semantic Colors"}),e.jsx("p",{className:"text-sm text-neutral-600 dark:text-neutral-400",children:"Semantic colors convey specific meanings like success, warning, and error states."})]})]})}),e.jsx(n,{title:"Props",children:e.jsx(N,{props:[{name:"className",type:"string",description:"Additional CSS classes to apply to the container"}]})}),e.jsx(n,{title:"Features",children:e.jsxs("ul",{className:"list-disc pl-4 space-y-2",children:[e.jsx("li",{children:"Comprehensive color system with multiple color groups"}),e.jsx("li",{children:"Consistent color scales with 10 shades per color"}),e.jsx("li",{children:"Semantic color definitions for different states"}),e.jsx("li",{children:"Dark mode support"}),e.jsx("li",{children:"Accessible color contrast ratios"}),e.jsx("li",{children:"Flexible layout that adapts to different screen sizes"})]})}),e.jsx(n,{title:"Best Practices",children:e.jsx(v,{dos:["Use primary colors for main actions and important elements","Maintain consistent color usage across the application","Use semantic colors for their intended purposes","Consider color contrast for accessibility"],donts:["Don't create new colors outside the defined palette","Don't use colors inconsistently across the application","Don't use semantic colors for decorative purposes","Don't ignore color contrast requirements"]})})]})};var x,u,y;l.parameters={...l.parameters,docs:{...(x=l.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: () => <ComponentDoc title="Color Palette" description="A comprehensive color system that provides a consistent visual language across the application.">\r
      <ComponentSection title="Examples">\r
        <ComponentExample title="Full Color Palette" description="The complete color palette showing all available colors and their shades.">\r
          <div className="w-full max-w-6xl">\r
            <ColorPalette />\r
          </div>\r
        </ComponentExample>\r
\r
        <ComponentExample title="Custom Color Group" description="Individual color groups can be used independently.">\r
          <div className="w-full max-w-6xl">\r
            <ColorPalette className="space-y-4" />\r
          </div>\r
        </ComponentExample>\r
      </ComponentSection>\r
\r
      <ComponentSection title="Color Groups">\r
        <div className="space-y-6">\r
          <div>\r
            <h4 className="font-semibold mb-2">Primary Colors</h4>\r
            <p className="text-sm text-neutral-600 dark:text-neutral-400">\r
              The primary color palette is used for main actions, links, and important elements.\r
            </p>\r
          </div>\r
          <div>\r
            <h4 className="font-semibold mb-2">Secondary Colors</h4>\r
            <p className="text-sm text-neutral-600 dark:text-neutral-400">\r
              Secondary colors complement the primary palette and are used for supporting elements.\r
            </p>\r
          </div>\r
          <div>\r
            <h4 className="font-semibold mb-2">Tertiary Colors</h4>\r
            <p className="text-sm text-neutral-600 dark:text-neutral-400">\r
              Tertiary colors provide additional options for UI elements and accents.\r
            </p>\r
          </div>\r
          <div>\r
            <h4 className="font-semibold mb-2">Neutral Colors</h4>\r
            <p className="text-sm text-neutral-600 dark:text-neutral-400">\r
              Neutral colors are used for backgrounds, borders, and text in various contexts.\r
            </p>\r
          </div>\r
          <div>\r
            <h4 className="font-semibold mb-2">Semantic Colors</h4>\r
            <p className="text-sm text-neutral-600 dark:text-neutral-400">\r
              Semantic colors convey specific meanings like success, warning, and error states.\r
            </p>\r
          </div>\r
        </div>\r
      </ComponentSection>\r
\r
      <ComponentSection title="Props">\r
        <PropTable props={[{
        name: "className",
        type: "string",
        description: "Additional CSS classes to apply to the container"
      }]} />\r
      </ComponentSection>\r
\r
      <ComponentSection title="Features">\r
        <ul className="list-disc pl-4 space-y-2">\r
          <li>Comprehensive color system with multiple color groups</li>\r
          <li>Consistent color scales with 10 shades per color</li>\r
          <li>Semantic color definitions for different states</li>\r
          <li>Dark mode support</li>\r
          <li>Accessible color contrast ratios</li>\r
          <li>Flexible layout that adapts to different screen sizes</li>\r
        </ul>\r
      </ComponentSection>\r
\r
      <ComponentSection title="Best Practices">\r
        <DosDonts dos={["Use primary colors for main actions and important elements", "Maintain consistent color usage across the application", "Use semantic colors for their intended purposes", "Consider color contrast for accessibility"]} donts={["Don't create new colors outside the defined palette", "Don't use colors inconsistently across the application", "Don't use semantic colors for decorative purposes", "Don't ignore color contrast requirements"]} />\r
      </ComponentSection>\r
    </ComponentDoc>
}`,...(y=(u=l.parameters)==null?void 0:u.docs)==null?void 0:y.source}}};const P=["Default"];export{l as Default,P as __namedExportsOrder,E as default};
