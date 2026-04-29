# CSGradHelper：计算机研究生科研小助手

CSGradHelper 是一个面向计算机方向研究生、博士生和科研新人的轻量级科研辅助软件原型。它的目标不是替代科研人员，而是把日常重复工作整理成一个清晰的小工具：论文阅读笔记、实验日志整理、代码报错记录、每周研究计划和论文写作检查。

## 核心痛点

计算机科研人员每天会面对大量论文、代码、实验日志、结果表格和写作任务。很多时间并不是花在真正的方法创新上，而是花在：

- 读论文后忘记重点，需要反复翻 PDF；
- 实验日志分散在终端、文本和表格中，难以复盘；
- 代码报错、参数改动和结果变化没有统一记录；
- 写论文时需要反复整理 related work、method、experiment 和 limitation；
- 导师组会前需要临时整理进度和下周计划。

CSGradHelper 希望把这些重复流程做成一个简单软件，帮助计算机研究生更快完成科研记录、分析和写作准备。

## 当前原型功能

1. **Paper Note 模块**：整理论文标题、研究问题、方法、实验、优点、局限和可借鉴点。
2. **Experiment Log 模块**：记录实验配置、运行命令、关键指标、失败原因和下一步计划。
3. **Error Helper 模块**：保存常见代码报错、可能原因和解决过程。
4. **Weekly Report 模块**：生成组会/周报结构，包括本周进展、遇到问题、下周计划。
5. **Writing Checklist 模块**：检查论文摘要、引言、方法、实验和结论是否完整。

## AI 使用方式

该软件可以接入 GPT、Gemini、DeepSeek、Claude 等底层模型，用于：

- 从论文 PDF 或笔记中生成结构化阅读卡片；
- 根据实验日志总结模型效果和失败原因；
- 根据报错信息给出调试建议；
- 根据实验结果生成论文段落草稿；
- 根据本周记录自动整理组会汇报。

## 项目结构

```text
CSGradHelper_Project/
├── app/
│   ├── index.html          # 可直接打开的网页原型
│   ├── styles.css          # 页面样式
│   └── app.js              # 本地交互逻辑
├── src/
│   └── research_helper.py  # 简单命令行工具原型
├── docs/
│   ├── application_answer_04.md   # 申请表第 04 项可复制文本
│   ├── proof_and_impact_05.md     # 第 05 项证明材料说明
│   ├── product_brief.md           # 产品简介
│   └── github_description.md      # GitHub 简介
├── examples/
│   ├── paper_note_template.md
│   ├── experiment_log_sample.txt
│   └── weekly_report_sample.md
└── README.md
```

## 本地运行

### 网页原型

直接打开：

```text
app/index.html
```

即可看到软件界面，不需要安装依赖。

### 命令行工具

```bash
python src/research_helper.py examples/experiment_log_sample.txt
```

它会读取实验日志文本，并输出一个简短的研究记录摘要。

## 适合申请时的项目定位

这是一个轻量级、真实可落地的科研辅助软件，不需要把项目写得过于复杂。申请时可以强调：

- 面向计算机研究生/博士生；
- 解决论文阅读、实验日志、代码调试和论文写作中的重复劳动；
- 已经有原型页面、命令行脚本和项目文档；
- token 将主要用于长论文阅读、代码调试、实验总结和论文写作辅助。
