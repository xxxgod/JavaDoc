# Python 面试题

> 定位：Python 开发 / AI 相关岗位高频面试题。覆盖基础语法、数据结构、函数与装饰器、OOP、并发、异常、标准库、工程化。
> 按"是什么 → 原理 → 面试怎么答"记忆。

---

## 1. 基础语法与数据类型

 高频题
- Q：Python 有哪些内置核心类型？
  A：不可变：int、float、bool、str、tuple、frozenset；可变：list、dict、set、bytearray；另外有 bytes、None 等。
- Q：可变对象和不可变对象的区别？
  A：不可变对象创建后内容不可改（如 str、tuple），任何修改都生成新对象；可变对象（list、dict）原地可改。影响函数传参与默认值使用。
- Q：list 和 tuple 的区别？
  A：list 可变、可增删、常用于同质动态集合；tuple 不可变、可哈希（含不可变元素时）、常用于异质固定结构，也可作 dict 键。
- Q：dict 和 set 的底层原理？
  A：都基于**哈希表**，查找/插入 O(1)；key 必须可哈希（不可变）；dict 保持插入顺序（3.7+）；set 可看作只有 key 的 dict。
- Q：深拷贝和浅拷贝的区别？
  A：浅拷贝（`copy.copy`）只复制外层容器、内层仍共享引用；深拷贝（`copy.deepcopy`）递归复制所有层，完全独立。
- Q：`==` 和 `is` 的区别？
  A：`==` 比较**值**（调用 `__eq__`）；`is` 比较**对象身份**（内存地址）。小整数/短字符串因缓存可能 `is` 也为 True，但不可依赖。
- Q：`*args` 和 `**kwargs` 是什么？
  A：`*args` 接收任意多个位置参数为元组；`**kwargs` 接收任意多个关键字参数为字典；用于可变参数与参数转发。

---

## 2. 函数、闭包与装饰器

 高频题
- Q：什么是闭包？
  A：内层函数引用了外层函数的局部变量，且外层返回内层，形成闭包——内层"记住"了外层作用域变量。常与装饰器、工厂函数一起出现。
- Q：装饰器原理是什么？
  A：接收一个函数，返回一个新函数（在其中包裹原函数做前置/后置逻辑），用 `@` 语法糖应用。用于日志、鉴权、缓存、计时等。
- Q：有参数的装饰器和装饰器工厂怎么写？
  A：三层嵌套：外层接收装饰器参数 → 中层接收函数 → 内层包裹逻辑；或用 `functools.wraps` 保留原函数元信息。
- Q：生成器和迭代器的区别？
  A：迭代器是实现了 `__iter__/__next__` 的对象；生成器是用 `yield` 定义的函数或生成器表达式，天然是迭代器，**惰性求值**、节省内存。
- Q：`yield` 和 `return` 的区别？
  A：`return` 结束函数并返回值；`yield` 暂停并产出值，可多次调用继续执行（状态保留），用于生成器。
- Q：可变对象作默认参数会怎样？
  A：默认参数在**定义时**求值一次，多次调用共享同一对象 → 会累积修改。应改用 `None` 作占位并在函数内新建。
- Q：lambda 是什么？
  A：匿名单表达式函数，常用于 `sorted(key=)`、`map/filter` 等需要简短回调的场合；复杂逻辑用 def。

---

## 3. 面向对象（OOP）

 高频题
- Q：Python 的三大特性？
  A：封装（属性私有化 `_/__` + property）、继承（class A(B)）、多态（鸭子类型，运行时按对象能力调用）。
- Q：`@staticmethod` 和 `@classmethod` 的区别？
  A：classmethod 接收类 `cls`（可访问/改类变量、做备选构造器）；staticmethod 不接收特殊参数（纯工具函数）；普通方法接收实例 `self`。
- Q：`__init__` 和 `__new__` 的区别？
  A：`__new__` 是**构造**（先创建实例，返回对象），`__init__` 是**初始化**（填充属性）；`__new__` 常用于不可变类型或单例。
- Q：多继承的 MRO（方法解析顺序）？
  A：Python 用 **C3 线性化**，通过 `类.__mro__` 可查看；保证父类只出现一次、顺序符合继承声明；`super()` 按 MRO 调用。
- Q：`@property` 的作用？
  A：把方法变成属性访问（`obj.x`），可在 getter 里加校验/计算，用 setter/deleter 控制写删，实现"属性式接口 + 封装校验"。

---

## 4. 并发与 GIL

 高频题
- Q：GIL 是什么？影响什么？
  A：全局解释器锁，同一时刻只有一个线程执行 Python 字节码。**CPU 密集**多线程无法并行（受限于 GIL）；**IO 密集**多线程仍能显著提升（等待时释放 GIL）。
- Q：多线程、多进程、协程怎么选？
  A：IO 密集 → 多线程/协程；CPU 密集 → 多进程（绕开 GIL）；大量并发等待 → 协程（开销最小）。可组合（进程内线程 + 线程内协程）。
- Q：`async/await` 怎么工作？
  A：基于事件循环的异步 IO，遇到 await 让出控制权，等待期间执行其他协程，单线程高并发处理 IO。需 asyncio 库驱动。
- Q：线程安全的常用手段？
  A：Lock/RLock、threading 队列、GIL 对简单原子操作的保护；跨进程用 multiprocessing 的锁或 Manager。

---

## 5. 异常与工程化

 高频题
- Q：异常处理怎么写？
  A：`try/except/finally/else`；except 捕获指定异常并处理，finally 保证资源释放；自定义异常继承 Exception；避免裸 except 吞掉错误。
- Q：模块和包的区别？
  A：模块是一个 .py 文件；包是含 `__init__.py` 的目录（3.3+ 可省略），用于组织模块；`import` 机制、`if __name__ == "__main__"` 区分脚本与导入。
- Q：虚拟环境是什么？为什么用？
  A：隔离项目依赖（venv/conda/poetry），避免版本冲突；`requirements.txt`/`pyproject.toml` 锁定依赖。
- Q：类型注解是什么？
  A：`def f(x: int) -> str:` 提供类型提示，配合 mypy/pyright 静态检查；运行时不做强制，用于可读性与工具支持。
- Q：PEP8 要点？
  A：缩进 4 空格、行宽 79、命名（类大驼峰、函数/变量小写下划线、常量全大写）、空行与导入顺序等。

---

## 6. 常用标准库与三方库

 高频题
- Q：常用标准库有哪些？
  A：os/sys（系统）、re（正则）、json、collections（deque、Counter、defaultdict）、itertools、functools、datetime、logging、threading/multiprocessing/asyncio、pathlib、urllib。
- Q：数据处理常用库？
  A：numpy（数组与向量运算）、pandas（DataFrame 数据分析）、matplotlib/seaborn（可视化）、scikit-learn（机器学习）、requests（HTTP）。
- Q：Web 框架怎么选？
  A：FastAPI（异步、类型标注、自动文档，现代首选）；Flask（轻量灵活）；Django（全栈、自带 ORM/Admin，重项目）。AI 服务常用 FastAPI。
- Q：`requests` 请求怎么处理？
  A：get/post、headers/params/json、超时与重试、会话（Session）、异常处理、响应编码。

---

## 7. 性能与内存

 高频题
- Q：Python 的垃圾回收机制？
  A：引用计数为主（对象引用数归零即回收）+ 标记清除/分代回收处理循环引用；可用 gc 模块控制。
- Q：怎么优化 Python 性能？
  A：用内置结构与库（list/dict 推导、numpy 向量化）；避免 O(n²) 遍历（用 set/dict）；生成器省内存；缓存（functools.lru_cache）；CPU 密集转多进程/Cython；必要时用 C 扩展。
- Q：字符串拼接效率？
  A：循环 `+` 会反复创建新字符串（慢），改用 `"".join()` 或 f-string 一次性拼接。
- Q：`for` 推导式比普通循环好在哪？
  A：更简洁、通常更快（走 C 层）；但要避免写得太长牺牲可读性。

---

## 8. 一句话速记

| 题目 | 一句话答案 |
|------|-----------|
| 可变/不可变 | 可变可原地改；不可变改即新建 |
| list vs tuple | list 可变；tuple 不可变、可哈希 |
| dict 原理 | 哈希表，O(1) 查找，key 可哈希 |
| 深/浅拷贝 | 浅只复制外层，深递归全复制 |
| 闭包 | 内层记住外层变量的函数 |
| 装饰器 | 包裹函数加前后逻辑，@ 语法糖 |
| 生成器 | yield 惰性求值、省内存 |
| GIL | 同一刻单线程执行字节码，CPU 密集受限 |
| 线程/进程/协程 | IO 密集用线程/协程，CPU 密集用进程 |
| 内存管理 | 引用计数 + 标记清除/分代 |
| 性能优化 | 用内置/向量化、join、缓存、多进程 |

---

*文档用途：Python 开发 / AI 相关岗位面试准备。重点掌握数据结构、装饰器、GIL、异步与工程化。*
