# 前端面试题

> 定位：前端开发岗位高频面试题。覆盖 HTML、CSS、JavaScript、Ajax、jQuery、Vue 与前端工程化。
> 本文为前端方向合并总文档，各方向内容已合并于此。

---

## 1. HTML

 高频题
- Q：HTML5 新增了哪些语义化标签？
  A：header、nav、main、section、article、aside、footer、figure/figcaption、mark、time 等，提升语义、SEO 与可访问性。
- Q：`<div>` 和 `<span>` 的区别？
  A：div 是块级元素、独占一行、默认占满宽度；span 是行内元素、在一行内排列、宽度由内容决定。
- Q：块级元素和行内元素的区别？
  A：块级（div、p、h1-h6、ul/li、table）独占一行、可设宽高与上下 margin；行内（span、a、img、input）一行内排列、宽高不生效；可用 `display:inline-block` 兼具两者特性。
- Q：`localStorage`、`sessionStorage`、`cookie` 的区别？
  A：localStorage 持久保存、无过期时间、约 5MB；sessionStorage 会话级、关闭标签页即清；cookie 由服务端 Set-Cookie 下发、自动随请求携带、容量小（约 4KB），有 HttpOnly/Secure 属性。
- Q：`doctype` 的作用？
  A：声明文档类型与标准模式，让浏览器按 HTML5 规范解析渲染，避免怪异模式（Quirks Mode）导致的兼容问题。
- Q：HTML5 有哪些常用新特性？
  A：语义标签、`<audio>/<video>` 媒体、`<canvas>` 绘图、`<input type=...>` 新表单类型（email/date/number）、拖放（draggable）、Web Storage、Geolocation、Web Worker。
- Q：`src` 和 `href` 的区别？
  A：src 是资源引用（script/img 的加载来源，会下载并嵌入）；href 是超链接/引用（link/a，建立关系，不阻塞解析）。
- Q：`<img>` 如何实现懒加载？
  A：`loading="lazy"` 属性原生支持；或监听 scroll/IntersectionObserver 动态设置 src。
- Q：什么是可访问性（a11y）？
  A：让页面能被更多人使用（残障、键盘、读屏器）：语义标签、alt 文本、label 关联、ARIA 属性、合理 tab 顺序。

 一句话速记
| 题目 | 一句话答案 |
|------|-----------|
| HTML5 语义 | header/nav/main/section/article/footer |
| div vs span | 块级 vs 行内 |
| 存储 | localStorage 持久 / session 会话 / cookie 自动携带 |
| doctype | 声明标准模式 |
| src vs href | 资源嵌入 vs 关系引用 |

---

## 2. CSS

 说明
CSS3 是对 CSS2 的增强，它提供了一些 CSS2 中实现起来比较困难或者不能实现的功能：
1. 盒子圆角的边框
2. 盒子和文字的阴影
3. 渐变
4. 转换、移动、旋转、缩放等
5. 过渡、动画
6. 可以使用媒体查询实现响应式网站

 高频题
- Q：CSS 的盒模型？
  A：由 content、padding、border、margin 组成。标准盒模型 width 只算 content；`box-sizing:border-box` 时 width 含 padding+border，布局更可控。
- Q：CSS 选择器优先级（特异性）？
  A：`!important` > 行内样式 > ID（100）> 类/属性/伪类（10）> 元素/伪元素（1）；同特异性按后出现者优先（层叠）。
- Q：`display` 的常用值？
  A：block、inline、inline-block、flex、grid、none（隐藏且不占位）、table。`visibility:hidden` 隐藏但仍占位。
- Q：flex 布局的核心属性？
  A：容器：`display:flex`、`flex-direction`、`justify-content`（主轴）、`align-items`（交叉轴）、`flex-wrap`、`gap`；子项：`flex-grow/shrink/basis`、`order`、`align-self`。
- Q：grid 和 flex 的区别？
  A：flex 是一维布局（行或列），适合排列；grid 是二维布局（行列网格），适合整体版面布局。
- Q：怎么实现垂直水平居中？
  A：① flex：`justify-content:center; align-items:center`；② grid：place-items:center；③ absolute + `top/left:50%` + `transform:translate(-50%,-50%)`；④ 定宽块级 + margin:0 auto（水平）。
- Q：BFC（块级格式化上下文）是什么？
  A：独立的渲染区域，内部布局不影响外部。触发：overflow 非 visible、float、flex/grid、absolute、inline-block 等。用于清除浮动、避免外边距塌陷、防止被浮动元素覆盖。
- Q：定位方式？
  A：static（默认）、relative（相对自身偏移，占位保留）、absolute（相对最近的定位祖先，脱离文档流）、fixed（相对视口）、sticky（滚动吸附）。
- Q：怎么清除浮动？
  A：父元素 `overflow:hidden`、`clear:both`、或父元素 `display:flow-root`；现代布局多用 flex/grid 不再依赖 float。
- Q：CSS3 动画：transition 和 animation 的区别？
  A：transition 需要状态变化触发（属性从 A 过渡到 B）；animation 用 `@keyframes` 定义多阶段动画，可自动播放、循环。
- Q：`rem`、`em`、`px`、`vh/vw` 的区别？
  A：px 固定像素；em 相对父元素字号；rem 相对根（html）字号（配合媒体查询可做响应式）；vh/vw 相对视口宽高。
- Q：响应式怎么做？
  A：媒体查询（`@media (max-width:...)`）+ 流式布局（百分比/flex/grid）+ rem/vw 弹性单位 + 图片自适应。

 一句话速记
| 题目 | 一句话答案 |
|------|-----------|
| 盒模型 | content+padding+border+margin |
| box-sizing | border-box 让宽高含 padding/border |
| 优先级 | !important > 行内 > ID > 类 > 元素 |
| flex 居中 | justify+align: center |
| grid vs flex | 二维 vs 一维 |
| BFC | 独立渲染区，清浮动/防塌陷 |
| transition/animation | 状态过渡 vs 关键帧动画 |
| 响应式 | 媒体查询 + 流式布局 + rem |

---

## 3. JavaScript

 高频题
- Q：JS 有哪些数据类型？
  A：原始类型 string、number、boolean、null、undefined、symbol、bigint；引用类型 object（含 array、function、date 等）。
- Q：`var`、`let`、`const` 的区别？
  A：var 函数作用域、可重复声明、有变量提升（值为 undefined）；let/const 块级作用域、不可重复声明、有暂时性死区；const 声明后不可重新赋值（对象/数组内部可修改）。
- Q：`==` 和 `===` 的区别？
  A：`==` 先做隐式类型转换再比较；`===` 严格比较，值和类型都必须相同。推荐用 `===`。
- Q：`null` 和 `undefined` 的区别？
  A：undefined 表示"未定义/未赋值"；null 表示"空值"（主动清空引用）。typeof null 为 "object"（历史遗留）。
- Q：什么是闭包？有什么用途和问题？
  A：函数记住并访问其定义时的作用域变量。用途：私有变量、函数工厂、柯里化、模块模式。问题：可能造成变量无法释放（内存），需注意。
- Q：`this` 的指向如何确定？
  A：取决于调用方式：普通函数调用（严格模式下 undefined，非严格 window）、对象方法（该对象）、new（新实例）、箭头函数（定义处外层 this）、call/apply/bind（显式指定）。
- Q：`call`、`apply`、`bind` 的区别？
  A：call/apply 立即调用并指定 this（apply 参数为数组）；bind 返回绑定 this 的新函数、不立即执行。
- Q：原型和原型链？
  A：每个函数有 prototype，实例通过 `__proto__` 指向构造函数的 prototype；属性查找沿原型链向上，直到 null。实现继承与共享方法。
- Q：事件循环（Event Loop）？
  A：JS 单线程；同步任务先执行，异步任务分微任务（Promise.then、queueMicrotask）和宏任务（setTimeout、IO）；每轮先清空微任务队列再取一个宏任务。
- Q：Promise 是什么？
  A：代表异步操作的最终结果，有 pending/fulfilled/rejected 三态，`.then/.catch/.finally` 链式处理，解决回调地狱。
- Q：`async/await` 是什么？
  A：基于 Promise 的语法糖，async 函数返回 Promise，await 等待并取 Promise 结果，让异步代码写法像同步。错误用 try/catch 捕获。
- Q：什么是事件委托？
  A：利用事件冒泡，把子元素的事件监听绑定到父元素，通过事件对象判断目标统一处理；减少监听器数量、对动态新增元素友好。
- Q：防抖（debounce）和节流（throttle）？
  A：防抖：连续触发只在"停止后"执行一次（如输入搜索）；节流：固定时间间隔内最多执行一次（如滚动/窗口 resize）。
- Q：深拷贝怎么实现？
  A：`JSON.parse(JSON.stringify(obj))`（简单场景，丢函数/undefined/循环引用）；或递归拷贝 + 处理特殊类型；或用 structuredClone、lodash cloneDeep。
- Q：Map 和 Object 的区别？
  A：Map 键可为任意类型、有序、有 size、遍历友好、适合频繁增删；Object 键为字符串/symbol，常用于普通结构。
- Q：`Set` 的用途？
  A：不重复的集合，可快速去重、判断存在、做交集/并集/差集运算。

 一句话速记
| 题目 | 一句话答案 |
|------|-----------|
| let/const | 块级作用域，const 不可重赋值 |
| 闭包 | 记住外层作用域的函数 |
| this | 看调用方式；箭头取外层 |
| 原型链 | 沿 __proto__ 向上查找属性 |
| 事件循环 | 同步→微任务→宏任务 |
| Promise/async | 链式处理异步，await 同步化 |
| 事件委托 | 冒泡 + 父元素统一监听 |
| 防抖/节流 | 停止后执行 / 间隔内一次 |

---

## 4. Ajax

 高频题
- Q：什么是 Ajax？
  A：Asynchronous JavaScript and XML，用 JS 在后台异步请求服务器，局部更新页面，无需整页刷新，提升体验。
- Q：实现 Ajax 的方式有哪些？
  A：XMLHttpRequest（原生、回调）、fetch（现代标准、返回 Promise、更简洁）、jQuery `$.ajax`；axios 是常用三方封装（拦截器、取消、JSON 自动处理）。
- Q：GET 和 POST 的区别？
  A：GET 参数拼在 URL（query）、可缓存/书签、长度受限、适合查询；POST 参数在 body、不缓存、适合提交数据；POST 相对更安全（不暴露在 URL）。语义与幂等性不同。
- Q：什么是同源策略？
  A：协议、域名、端口三者都相同才同源；浏览器限制非同源请求读取响应，是安全机制。
- Q：什么是跨域？怎么解决？
  A：非同源请求。解决：① CORS（服务端设 `Access-Control-Allow-Origin` 等响应头）；② JSONP（`<script>` 标签加载，仅 GET）；③ 反向代理转发（前端请求同源代理，代理转发后端）；④ postMessage/iframe 通信。
- Q：常见 HTTP 状态码？
  A：200 成功、301/302 重定向、304 缓存、400 参数错误、401 未认证、403 无权限、404 不存在、500 服务端错误、502/504 网关问题。
- Q：如何设置请求超时与取消？
  A：fetch 用 AbortController；axios 用 `timeout` 配置与 cancel token。
- Q：Ajax 请求的 Content-Type 有哪些？
  A：application/json（JSON 数据）、application/x-www-form-urlencoded（表单）、multipart/form-data（文件上传）、text/plain。

 一句话速记
| 题目 | 一句话答案 |
|------|-----------|
| Ajax 本质 | 异步请求 + 局部更新，不刷新页面 |
| 实现 | XHR / fetch / axios |
| GET vs POST | URL 参数 vs body 提交 |
| 同源 | 协议+域名+端口相同 |
| 跨域解决 | CORS、JSONP、代理 |
| 状态码 | 2xx 成功 / 4xx 客户端错 / 5xx 服务端错 |

---

## 5. jQuery

 说明
jQuery 选择器允许您对 HTML 元素组或单个元素进行操作。jQuery 选择器基于元素的 id、类、类型、属性、属性值等"查找"（或选择）HTML 元素，基于已有的 CSS 选择器并含自定义选择器。ID选择器、类选择器、元素选择器、层次选择器、属性选择器。jQuery 中所有选择器都以美元符号开头：$()。

 高频题
- Q：jQuery 选择器有哪些？
  A：ID（#id）、类（.class）、元素（tag）、层次（子代/后代/兄弟）、属性（[attr]）、伪类（:first/:eq(n)）等；返回 jQuery 对象集合。
- Q：链式调用的原理？
  A：jQuery 大部分方法返回 jQuery 对象本身（this），因此可以连续调用，简化代码、减少重复查找。
- Q：`$(document).ready` 与 `window.onload` 的区别？
  A：ready 在 DOM 结构就绪即执行，可绑定多个；onload 等所有资源（图片等）加载完成才执行，只能有一个。
- Q：jQuery 对象和原生 DOM 如何互转？
  A：原生转 jQuery：`$(dom)`；jQuery 转原生：`$obj[0]` 或 `$obj.get(0)`。
- Q：`.on()` 和 `.bind()` 的区别？
  A：`.on()` 支持事件委托（可处理动态新增元素）、更推荐、更灵活；`.bind()` 只对已存在元素绑定。
- Q：jQuery 如何做事件委托？
  A：`$(parent).on('click', 'selector', fn)`，父元素统一监听子元素事件，适合动态列表。
- Q：`$.ajax` 常用配置？
  A：url、method、data、dataType、success/error、timeout、headers；或用 `$.get`/`$.post` 便捷方法。
- Q：jQuery 隐藏/显示元素？
  A：`.hide()/.show()/.toggle()`、`.fadeIn()/.fadeOut()`、`.slideDown()/.slideUp()`（动画形式）。
- Q：`.attr()` 和 `.prop()` 的区别？
  A：attr 操作 HTML 属性（字符串），prop 操作 DOM 属性（如 checked、selected、disabled 用 prop 更准确）。

 一句话速记
| 题目 | 一句话答案 |
|------|-----------|
| 选择器 | 基于 CSS + 自定义，$() 选取 |
| 链式调用 | 方法返回自身 this |
| ready vs onload | DOM 就绪 vs 资源加载完 |
| 原生互转 | $(dom) / $obj[0] |
| on vs bind | 支持委托 vs 仅已存在 |
| ajax | $.ajax/$.get/$.post |

---

## 6. Vue

 高频题
- Q：Vue 的核心思想？
  A：**数据驱动视图 + 组件化**；MVVM 模式，响应式数据变化自动更新 DOM，组件封装复用。
- Q：Vue 2 和 Vue 3 的主要区别？
  A：Vue3 用 **Composition API（setup/ref/reactive）**、基于 **Proxy** 的响应式（替代 Object.defineProperty，支持新增属性）、性能更好、TypeScript 支持更好、支持碎片节点与更好的 tree-shaking、`v-model` 多绑定。
- Q：Vue3 的响应式原理？
  A：用 `reactive`（基于 Proxy 拦截对象的 get/set）与 `ref`（包装基本类型）实现；收集依赖（effect），数据变化时触发更新；ref 在模板中自动解包。
- Q：Vue 的生命周期钩子？
  A：beforeCreate/created（创建）、beforeMount/mounted（挂载）、beforeUpdate/updated（更新）、beforeUnmount/unmounted（卸载）。Vue3 Composition 对应 onMounted/onUnmounted 等。常用 mounted 请求数据、unmounted 清理。
- Q：`v-if` 和 `v-show` 的区别？
  A：v-if 为 false 时不渲染节点（条件渲染，切换有创建/销毁开销）；v-show 始终渲染、仅切换 display（初次开销大）。频繁切换用 v-show，否则用 v-if。
- Q：`v-for` 为什么要加 `:key`？
  A：key 帮助 Vue 复用和识别列表项，优化 diff，避免渲染错乱；应使用稳定唯一值（id），避免用 index。
- Q：父子组件如何通信？
  A：父→子：props；子→父：`$emit` 触发事件；跨层级：provide/inject；状态管理：Vuex/Pinia；内容插槽：slot。
- Q：`computed` 和 `watch` 的区别？
  A：computed 是基于依赖缓存的派生值（同步、用于模板计算）；watch 监听数据变化执行副作用（异步、深度/立即监听），适合请求、复杂逻辑。
- Q：`nextTick` 的作用？
  A：Vue 的 DOM 更新是异步的；nextTick 在本次 DOM 更新完成后回调，用于获取更新后的真实 DOM。
- Q：`ref` 和 `reactive` 的区别？
  A：ref 用于基本类型（也支持对象，内部包成 reactive），模板自动解包，通过 `.value` 访问；reactive 用于对象/数组，直接访问属性。返回的都是响应式引用。
- Q：Vuex / Pinia 是做什么的？
  A：全局状态管理，解决跨组件共享状态；Pinia 是 Vue3 推荐（更简洁、TS 友好），含 state/getters/actions。
- Q：`v-model` 的原理？
  A：语法糖，相当于 `:value` + `@input` 的绑定（表单控件）；Vue3 中自定义组件可自定义 modelValue/update:modelValue。
- Q：路由（Vue Router）基本概念？
  A：SPA 前端路由，hash 或 history 模式；动态路由、嵌套路由、路由守卫（beforeEach）做鉴权、懒加载。

 一句话速记
| 题目 | 一句话答案 |
|------|-----------|
| 核心 | 数据驱动 + 组件化 |
| Vue3 关键 | Composition API + Proxy 响应式 |
| 响应式 | reactive/ref 依赖收集与触发更新 |
| 生命周期 | created/mounted/updated/unmounted |
| v-if/v-show | 渲染销毁 / display 显隐 |
| :key | 辅助 diff 复用列表项 |
| 通信 | props/emit、provide/inject、Pinia、slot |
| computed/watch | 派生缓存 / 副作用监听 |
| nextTick | DOM 异步更新后回调 |

---

## 7. 工程化与浏览器

 高频题
- Q：前端工程化包含什么？
  A：构建（webpack/vite）、模块化（ESM/CommonJS）、代码规范（ESLint/Prettier）、测试、CI/CD、包管理（npm/pnpm）。
- Q：vite 和 webpack 区别？
  A：vite 基于原生 ESM、开发启动快（按需编译）、配置简单；webpack 生态成熟、功能全、打包可深度定制。
- Q：浏览器渲染流程？
  A：解析 HTML → DOM、解析 CSS → CSSOM → 合成渲染树 → 布局（layout）→ 绘制（paint）→ 合成（composite）。
- Q：重排（reflow）和重绘（repaint）？
  A：改布局/几何触发重排（开销大），只改颜色/可见样式触发重绘；减少重排可提升性能。
- Q：性能优化常见手段？
  A：减少请求与体积（压缩/懒加载）、CDN、防抖节流、虚拟列表、代码分割、缓存、减少重排、Web Worker。

---

## 8. 一句话速记（总览）

| 方向 | 一句话要点 |
|------|-----------|
| HTML5 语义 | header/nav/main/section/article/footer |
| CSS3 新特性 | 圆角阴影渐变、transform、动画、flex/grid、响应式 |
| flex 居中 | justify-content + align-items: center |
| box-sizing | border-box 让宽高含 padding+border |
| let/const | 块级作用域；const 不可重新赋值 |
| this | 看调用方式；箭头函数取外层 this |
| 事件委托 | 冒泡 + 父元素统一绑定 |
| Promise/async | 解决回调地狱，await 同步化 |
| 防抖/节流 | 停止后执行 / 间隔内最多一次 |
| 跨域 | CORS、JSONP、代理 |
| Vue3 响应式 | Proxy（替代 defineProperty）+ Composition API |
| v-if/v-show | 渲染销毁 / display 显隐 |

---

*文档用途：前端岗位面试准备。重点掌握 JS 语言、异步、布局、响应式原理与工程化。*
