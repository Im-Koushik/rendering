import{r as i}from"./index.CVf8TyFT.js";var f={exports:{}},n={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var l=i,p=Symbol.for("react.element"),_=Symbol.for("react.fragment"),c=Object.prototype.hasOwnProperty,m=l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,x={key:!0,ref:!0,__self:!0,__source:!0};function a(t,e,u){var r,o={},s=null,d=null;u!==void 0&&(s=""+u),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(d=e.ref);for(r in e)c.call(e,r)&&!x.hasOwnProperty(r)&&(o[r]=e[r]);if(t&&t.defaultProps)for(r in e=t.defaultProps,e)o[r]===void 0&&(o[r]=e[r]);return{$$typeof:p,type:t,key:s,ref:d,props:o,_owner:m.current}}n.Fragment=_;n.jsx=a;n.jsxs=a;f.exports=n;var y=f.exports;function E(){const[t,e]=i.useState(!1);return y.jsx("button",{className:"btn",disabled:t,onClick:()=>{e(!0),setTimeout(()=>e(!1),600)},children:t?"Adding…":"Add to cart"})}export{E as default};
