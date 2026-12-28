# Spring AI 面试题

> 定位：面向 Spring/Java 技术栈的大模型应用开发岗位。覆盖 Spring AI 框架的核心概念、聊天与结构化输出、RAG、工具调用、多模态、配置与工程化。
> Spring AI 是 Spring 官方的大模型应用开发框架（对标 LangChain 的 Java 生态实现）。

---

## 1. 框架定位与核心概念

 高频题
- Q：Spring AI 是什么？
  A：Spring 官方推出的**大模型应用开发框架**，把 LLM（OpenAI、豆包、DeepSeek、Claude 等）接入 Spring 生态，统一了聊天、图片、音频、Embedding 等模型调用，并提供 RAG、Function Calling、结构化输出等能力。
- Q：和 LangChain 的区别？
  A：LangChain 是 Python/多语言生态、偏灵活定制；Spring AI 深度绑定 Spring/Java，自动配置（AutoConfiguration）、依赖注入、与 Spring Boot/Web 无缝集成，适合 Java 团队。
- Q：核心组件有哪些？
  A：`ChatModel`（聊天模型）、`ChatClient`（高级客户端，流式 API）、`Prompt/Message`（消息结构）、`EmbeddingModel`（向量化）、`VectorStore`（向量库）、`Tool`（工具调用）、`ImageModel`/`AudioModel`（多模态）。

---

## 2. 聊天与配置

 高频题
- Q：怎么在 Spring Boot 里接入一个模型？
  A：引入对应 starter（如 `spring-ai-openai`）→ 配置 `spring.ai.model.api-key` 与模型参数 → 注入 `ChatClient`/`ChatModel` 即可调用；支持 OpenAI 兼容接口的国产模型（豆包、DeepSeek）走 OpenAI starter 或自定义。

- Q：`ChatClient` 的基本用法？
  A：`chatClient.prompt("...").call()`（同步）或 `.stream()`（流式）；支持 system/user 消息、模型参数（temperature、maxTokens）、多轮对话拼历史。

- Q：如何配置多模型 / 切换模型？
  A：通过 `spring.ai.*.model` 配置；可注入多个 ChatModel Bean，用 `@Qualifier` 或自选路由按场景选模型（简单用小模型、复杂用大模型）。

- Q：Prompt 由哪些部分组成？
  A：`Prompt` 含一个或多个 `Message`，Message 有 system、user、assistant、tool 等类型；系统消息设人设/规则，用户消息是请求。

---

## 3. 结构化输出

 高频题
- Q：怎么让模型返回结构化数据（如 JSON 对象）？
  A：用 `ChatClient` 的 `entity()` 方法（`entity(Person.class)`），框架配置结构化输出（JSON schema 约束 + 反序列化）；或用 `StructuredOutputConverter` 自定义。

- Q：实体输出的原理？
  A：框架把目标类型转成 JSON Schema 放入 prompt，要求模型按格式输出，再用 Jackson 反序列化；失败可重试或校验。

---

## 4. RAG 集成

 高频题
- Q：Spring AI 里怎么做 RAG？
  A：文档 → `TokenTextSplitter` 切块 → `EmbeddingModel` 向量化 → 存入 `VectorStore` → 查询时用 `QuestionAnswerAdvisor`/`DocumentRetriever` 检索相关片段拼入 prompt。

- Q：支持的向量库？
  A：PgVector、Redis、Milvus、Chroma、Elasticsearch、Qdrant 等，通过 starter 接入，自动管理 Embedding 与检索。

- Q：怎么控制检索质量？
  A：设置 topK、相似度阈值、切块策略（块大小/重叠）、多字段元数据过滤；可加重排序优化。

---

## 5. 工具调用 Function Calling

 高频题
- Q：Spring AI 怎么实现工具调用？
  A：定义普通方法加 `@Tool` 注解（或实现 `ToolCallback`），框架自动把方法签名转成工具 schema，模型决策调用、框架执行并把结果回填继续推理。

- Q：`@Tool` 方法要注意什么？
  A：参数类型要可序列化为 JSON、写清 `@Tool(description)` 帮助模型判断何时调用；方法需无副作用或做好权限校验。

- Q：工具调用失败如何处理？
  A：异常捕获、返回错误描述回传模型让其调整；设置超时与重试；关键工具加鉴权。

---

## 6. 多模态

 高频题
- Q：Spring AI 支持哪些多模态？
  A：`ImageModel`（文生图）、`AudioModel`（语音/文转音）、多模态 ChatModel（图+文输入，如视觉问答）；通过对应 starter 与模型配置接入。

- Q：图片理解（VLM）怎么调用？
  A：在 user message 中附加图片（URL 或 base64）的 `Media`，多模态 ChatModel 理解并回答；适用于 OCR、看图问答。

---

## 7. 流式与异步

 高频题
- Q：流式输出怎么实现？
  A：`chatClient.prompt(...).stream()` 返回 Flux（WebFlux 响应式），配 SSE 逐 token 推给前端，提升体验；注意后端线程与连接管理。

- Q：Spring AI 是同步还是异步？
  A：两者都支持：`call()` 同步阻塞；`stream()`/`async` 响应式异步，基于 Project Reactor。

---

## 8. 工程化与生产

 高频题
- Q：Spring AI 的自动配置原理？
  A：基于 Spring Boot AutoConfiguration + 条件注解，引入 starter 即自动装配模型客户端、VectorStore 等，可通过配置覆盖。

- Q：上线要注意什么？
  A：API Key 用配置/密钥管理不外泄；限流、超时、重试；日志与链路追踪；敏感场景内容安全与脱敏；成本控制（精简 prompt、缓存、模型分级）。

- Q：怎么测试 Spring AI 应用？
  A：单元测试 mock 模型；集成测试用测试 key/本地模型；建评测集回归（回答质量、工具调用正确性）；抓 prompt 与响应做审计。

---

## 9. 一句话速记

| 题目 | 一句话答案 |
|------|-----------|
| Spring AI 是什么 | Spring 官方的大模型应用开发框架 |
| vs LangChain | 深度绑定 Java/Spring、自动配置、依赖注入 |
| 核心组件 | ChatClient、ChatModel、VectorStore、Tool、EmbeddingModel |
| 接入模型 | starter + 配置 api-key + 注入 ChatClient |
| 结构化输出 | chatClient.entity(Class) / JSON schema |
| RAG | 切块→向量化→VectorStore→检索拼 prompt |
| 工具调用 | @Tool 注解 / ToolCallback |
| 流式输出 | stream() 返回 Flux + SSE |
| 多模态 | ImageModel / AudioModel / 多模态 ChatModel |

---

*文档用途：Spring/Java 栈大模型应用开发岗位面试准备。重点掌握 ChatClient、RAG 链路、@Tool 工具调用与配置。*
