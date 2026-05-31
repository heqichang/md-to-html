# Markdown 转 HTML 测试文档

## 标题测试

### 三级标题
#### 四级标题
##### 五级标题
###### 六级标题

## 文本格式化

这是一段普通文本。**这是加粗文本**，*这是斜体文本*，~~这是删除线文本~~。

也可以组合使用：***加粗斜体***，**~删除线加粗~**。

## 列表

### 无序列表

- 项目一
- 项目二
  - 嵌套项目 A
  - 嵌套项目 B
    - 深度嵌套
- 项目三

### 有序列表

1. 第一步
2. 第二步
   1. 子步骤 1
   2. 子步骤 2
3. 第三步

### 任务列表

- [x] 已完成任务
- [ ] 待完成任务
- [ ] 另一个任务

## 链接和图片

这是一个 [普通链接](https://example.com)，这是一个 [带标题的链接](https://example.com "示例网站")。

![示例图片](https://picsum.photos/600/300 "示例图片")

## 代码

行内代码示例：使用 `console.log()` 输出信息。

### JavaScript 代码块

```javascript
function greet(name) {
  // 这是一个注释
  const message = `Hello, ${name}!`;
  console.log(message);
  return message;
}

const names = ['Alice', 'Bob', 'Charlie'];
names.forEach(name => greet(name));
```

### Python 代码块

```python
def fibonacci(n):
    """计算斐波那契数列"""
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)

for i in range(10):
    print(f"F({i}) = {fibonacci(i)}")
```

### 无语言标识代码块

```
这是一段普通文本，不会被高亮
```

## 引用

> 这是一段引用文本。
>
> — 某位名人

> ### 嵌套引用
> 
> - 可以在引用中使用列表
> - 也可以使用 **加粗** 和 *斜体*
>
> ```js
> // 甚至可以放代码
> const x = 42;
> ```

## 分割线

上面是一些内容

---

下面是另一些内容

## 表格

| 姓名 | 年龄 | 城市 |
|------|------|------|
| 张三 | 25 | 北京 |
| 李四 | 30 | 上海 |
| 王五 | 28 | 广州 |

### 对齐方式

| 左对齐 | 居中对齐 | 右对齐 |
| :--- | :---: | ---: |
| 内容 | 内容 | 内容 |
| 较长的内容 | 中等 | 短 |

## 综合示例

### 快速排序算法

**快速排序**（Quick Sort）是一种高效的排序算法，平均时间复杂度为 *O(n log n)*。

```javascript
function quickSort(arr) {
  if (arr.length <= 1) {
    return arr;
  }
  
  const pivot = arr[Math.floor(arr.length / 2)];
  const left = arr.filter(x => x < pivot);
  const middle = arr.filter(x => x === pivot);
  const right = arr.filter(x => x > pivot);
  
  return [...quickSort(left), ...middle, ...quickSort(right)];
}

// 示例用法
const numbers = [3, 6, 8, 10, 1, 2, 1];
console.log(quickSort(numbers)); // [1, 1, 2, 3, 6, 8, 10]
```

> 快速排序由 C.A.R. Hoare 在 1961 年提出，是实践中最快的排序算法之一。

| 复杂度 | 级别 |
|--------|------|
| 最好情况 | O(n log n) |
| 平均情况 | O(n log n) |
| 最坏情况 | O(n²) |
| 空间复杂度 | O(log n) |
