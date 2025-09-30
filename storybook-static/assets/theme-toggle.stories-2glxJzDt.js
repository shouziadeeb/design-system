import{j as e}from"./jsx-runtime-DR9Q75dM.js";import{r}from"./index-DRjF_FHU.js";import{c as m}from"./createLucideIcon-CL9dHywW.js";import{C as g,a as s,b as u,D as k}from"./component-doc-BDu3q6yY.js";/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=m("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b=m("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]),n=({className:d})=>{const[t,h]=r.useState(()=>{if(typeof window<"u"){const i=localStorage.getItem("theme"),p=window.matchMedia("(prefers-color-scheme: dark)").matches;return i?i==="dark":p}return!1});return r.useEffect(()=>{t?(document.documentElement.classList.add("dark"),localStorage.setItem("theme","dark")):(document.documentElement.classList.remove("dark"),localStorage.setItem("theme","light"))},[t]),e.jsx("button",{"aria-label":t?"Switch to light mode":"Switch to dark mode",className:`p-2 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors ${d}`,onClick:()=>h(!t),children:t?e.jsx(f,{className:"h-5 w-5"}):e.jsx(b,{className:"h-5 w-5"})})};n.__docgenInfo={description:"",methods:[],displayName:"ThemeToggle",props:{className:{required:!1,tsType:{name:"string"},description:""}}};const j={title:"Design System/Theme Toggle",component:n,parameters:{layout:"centered"},tags:["autodocs"]},o={render:()=>e.jsxs(g,{title:"Theme Toggle",description:"A component that allows users to switch between light and dark themes.",children:[e.jsx(s,{title:"Examples",children:e.jsx(u,{title:"Basic Theme Toggle",description:"A simple theme toggle button.",children:e.jsx("div",{className:"p-4",children:e.jsx(n,{})})})}),e.jsx(s,{title:"Features",children:e.jsxs("ul",{className:"list-disc pl-4 space-y-2",children:[e.jsx("li",{children:"Switches between light and dark themes"}),e.jsx("li",{children:"Persists theme preference"}),e.jsx("li",{children:"Accessible keyboard navigation"}),e.jsx("li",{children:"Responsive design"})]})}),e.jsx(s,{title:"Best Practices",children:e.jsx(k,{dos:["Place the theme toggle in a consistent location","Use appropriate contrast for both themes","Provide clear visual feedback","Test in both light and dark modes"],donts:["Don't hide the theme toggle in hard-to-find locations","Don't use colors that don't work in both themes","Don't forget to test accessibility","Don't make the toggle too small to click"]})})]})};var a,l,c;o.parameters={...o.parameters,docs:{...(a=o.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => <ComponentDoc title="Theme Toggle" description="A component that allows users to switch between light and dark themes.">\r
      <ComponentSection title="Examples">\r
        <ComponentExample title="Basic Theme Toggle" description="A simple theme toggle button.">\r
          <div className="p-4">\r
            <ThemeToggle />\r
          </div>\r
        </ComponentExample>\r
      </ComponentSection>\r
\r
      <ComponentSection title="Features">\r
        <ul className="list-disc pl-4 space-y-2">\r
          <li>Switches between light and dark themes</li>\r
          <li>Persists theme preference</li>\r
          <li>Accessible keyboard navigation</li>\r
          <li>Responsive design</li>\r
        </ul>\r
      </ComponentSection>\r
\r
      <ComponentSection title="Best Practices">\r
        <DosDonts dos={["Place the theme toggle in a consistent location", "Use appropriate contrast for both themes", "Provide clear visual feedback", "Test in both light and dark modes"]} donts={["Don't hide the theme toggle in hard-to-find locations", "Don't use colors that don't work in both themes", "Don't forget to test accessibility", "Don't make the toggle too small to click"]} />\r
      </ComponentSection>\r
    </ComponentDoc>
}`,...(c=(l=o.parameters)==null?void 0:l.docs)==null?void 0:c.source}}};const v=["Default"];export{o as Default,v as __namedExportsOrder,j as default};
