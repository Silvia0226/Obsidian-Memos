---
AIGC:
    ContentProducer: Minimax Agent AI
    ContentPropagator: Minimax Agent AI
    Label: AIGC
    ProduceID: "00000000000000000000000000000000"
    PropagateID: "00000000000000000000000000000000"
    ReservedCode1: 304502200700cd89877298e260cbd14e916b3520f6cdfac19b3a464d52c95401eebac257022100867fc9167b3f10274ac22efe518fe924290a845987b07ef55581522dc76ab033
    ReservedCode2: 30440220127b60a64d43296a06cc3635950a7e09be383f3c3572775d03f3c93244f0fbab022003beb2c769696d5b4acdf98777d8faabe5f78fe4727789fb2811df56c1e405e5
---

# Obsidian Memos Enhanced

基于 [Obsidian Memos](https://github.com/bonall/obsidian-memos-plugin) 的增强版本，新增以下功能：

## 新增功能

### 1. 19种复选框类型
支持以下复选框类型：
- `[ ]` 待办事项（默认）
- `[?]` 未解答问题
- `[!]` 重要事项
- `[I]` 想法灵感
- `[*]` 小技巧
- `[i]` 外部信息
- `["]` 引用摘录
- `[b]` 读书标注
- `[f]` 痛点灵感
- `[u]` 大成功
- `[d]` 大失败
- `[k]` 关键要点
- `[w]` 胜利成果
- `[<]` 计划安排
- `[>] ` 约定日期
- `[p]` 优点列表
- `[c]` 缺点列表
- `[l]` 地点记录
- `[S]` 储蓄节省

### 2. 保险库标签自动扫描
输入`#`时自动扫描整个保险库收集所有标签，支持：
- 普通标签（#tag）
- Frontmatter中的tags
- yaml-tags格式

### 3. 自动添加创建日期前缀（可选）
在设置中启用后，创建备忘录（非任务类型）时自动添加格式为`➕ YYYY-MM-DD`的前缀。

## 安装方法

### 方法1：手动安装
1. 下载最新版本的`obsidian-memos-enhanced.zip`
2. 解压到Obsidian插件目录：`<vault>/.obsidian/plugins/`
3. 在Obsidian设置中启用插件

### 方法2：从源码编译
```bash
cd obsidian-memos-enhanced
npm install
npm run build
```

## 与原版差异

本版本在原版基础上修改了以下文件：
- `src/checkboxTypes.ts` - 新增19种复选框类型配置
- `src/TypeSelector.tsx` - 新增类型选择器组件
- `src/MemoEditor.tsx` - 集成类型选择功能
- `src/obTagSuggester.ts` - 增强标签扫描功能
- `src/obCreateMemo.ts` - 添加日期前缀逻辑
- `src/setting.ts` - 添加自动日期设置选项
- `src/memos.ts` - 导出新增的全局变量

## 许可证

MIT License
