# md2html 转换验收测试

本文档覆盖 md2html 工具支持的所有 Markdown 语法，用于验收转换结果是否正确。

---

## 1. 标题（Headings）

# 一级标题
## 二级标题
### 三级标题
#### 四级标题
##### 五级标题
###### 六级标题

---

## 2. 文本格式

**加粗文本**

*斜体文本*

***加粗斜体文本***

~~删除线文本~~

下标文本：H~2~O 是水的化学式

行内代码：`console.log('hello')`

普通文本与 **加粗** 和 *斜体* 混合使用

---

## 3. 链接与图片

[访问 GitHub](https://github.com)

[带标题的链接](https://github.com "GitHub Homepage")

自动链接：https://www.example.com

![示例图片](https://via.placeholder.com/300x200 "Placeholder Image")

---

## 4. 列表

### 4.1 无序列表

- 项目一
- 项目二
  - 子项目 2.1
  - 子项目 2.2
- 项目三

### 4.2 有序列表

1. 第一步
2. 第二步
   1. 子步骤 2.1
   2. 子步骤 2.2
3. 第三步

### 4.3 任务列表

- [x] 已完成的任务
- [ ] 未完成的任务
- [x] 另一个已完成的任务
- [ ] 另一个未完成的任务

---

## 5. 引用

> 这是一段引用文本。
> 引用可以包含多行。

> 嵌套引用：
>
> > 这是嵌套的引用内容。

> 引用中可以包含 **加粗** 和 *斜体* 等格式。

---

## 6. 代码块

### 6.1 JavaScript

```javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

const result = fibonacci(10);
console.log(`Fibonacci(10) = ${result}`);
```

### 6.2 Python

```python
class DataProcessor:
    def __init__(self, source):
        self.source = source
        self.data = []

    def process(self):
        for item in self.source:
            if item.is_valid():
                self.data.append(item.transform())
        return self.data
```

### 6.3 CSS

```css
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
}
```

### 6.4 JSON

```json
{
  "name": "md2html",
  "version": "1.0.0",
  "dependencies": {
    "markdown-it": "^14.0.0",
    "highlight.js": "^11.9.0"
  }
}
```

### 6.5 Bash

```bash
#!/bin/bash
echo "Installing dependencies..."
npm install
echo "Running conversion..."
node bin/md2html.js input.md -o output.html --theme dark
```

### 6.6 无语言标识的代码块

```
这是一段没有指定语言的代码
它应该被转义但不高亮
<em>HTML 标签不应被解析</em>
```

---

## 7. 表格

| 功能 | 状态 | 说明 |
|------|------|------|
| 标题渲染 | ✅ | 支持 h1-h6 |
| 代码高亮 | ✅ | 基于 highlight.js |
| 主题切换 | ✅ | light / dark |
| 任务列表 | ✅ | 支持 checkbox |
| 下标语法 | ✅ | markdown-it-sub |

---

## 8. 分隔线

上方文本

---

下方文本

---

## 9. HTML 内联

<div style="padding: 10px; background: #f0f0f0; border-radius: 4px;">
  这是通过 HTML 标签直接插入的内容（html: true 模式）
</div>

---

## 10. 排版增强

引号替换："双引号" 和 '单引号' 应被智能替换（typographer 模式）

省略号替换：三个点... 应被替换为省略号

破折号替换：-- 应被替换为破折号

---

## 11. 混合复杂场景

### 11.1 列表中嵌套代码

1. 安装依赖：

   ```bash
   npm install
   ```

2. 创建 Markdown 文件 `test.md`

3. 执行转换：

   ```bash
   node bin/md2html.js test.md -o test.html --theme dark
   ```

### 11.2 引用中嵌套列表

> 以下是需要检查的项：
>
> - [ ] 标题是否正确渲染
> - [x] 代码高亮是否正常
> - [ ] 主题样式是否生效

### 11.3 表格中嵌套行内代码

| 命令 | 说明 |
|------|------|
| `md2html input.md` | 默认转换 |
| `md2html input.md -o out.html` | 指定输出路径 |
| `md2html input.md --theme dark` | 使用暗色主题 |

---

## 验收检查清单

- [ ] 所有标题（h1-h6）正确渲染且层级分明
- [ ] 加粗、斜体、删除线、下标格式正确
- [ ] 链接可点击，图片正确加载
- [ ] 无序列表、有序列表、任务列表正确显示
- [ ] 任务列表的 checkbox 可见
- [ ] 引用块样式正确，嵌套引用正常
- [ ] 各语言代码块正确高亮（JS/Python/CSS/JSON/Bash）
- [ ] 无语言标识的代码块正确转义不高亮
- [ ] 表格边框和对齐正确
- [ ] 分隔线正确显示
- [ ] HTML 内联标签正确渲染
- [ ] 排版增强（智能引号、省略号）生效
- [ ] Light 主题：白底深色文字，代码背景浅灰
- [ ] Dark 主题：深色背景浅色文字，代码背景深色
