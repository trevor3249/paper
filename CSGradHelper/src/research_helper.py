#!/usr/bin/env python3
"""
CSGradHelper command-line prototype.

Usage:
    python src/research_helper.py examples/experiment_log_sample.txt

This script is intentionally simple. It reads a text experiment log and extracts
basic fields that are useful for a weekly research summary.
"""

import argparse
from pathlib import Path

KEYWORDS = {
    "Date": "日期",
    "Project": "项目",
    "Command": "运行命令",
    "Dataset": "数据集",
    "Metric": "指标",
    "Result": "结果",
    "Issue": "问题",
    "Error": "报错/异常",
    "Next Step": "下一步",
}


def parse_log(text: str):
    data = {}
    for line in text.splitlines():
        if ":" not in line:
            continue
        key, value = line.split(":", 1)
        key = key.strip()
        value = value.strip()
        if key in KEYWORDS:
            data[key] = value
    return data


def build_summary(data):
    lines = []
    lines.append("# CSGradHelper 实验记录摘要")
    lines.append("")
    for key, cn_name in KEYWORDS.items():
        if key in data:
            lines.append(f"- **{cn_name}**：{data[key]}")
    lines.append("")
    lines.append("## 建议")
    issue = data.get("Issue", "") + " " + data.get("Error", "")
    if "overfitting" in issue.lower() or "validation" in issue.lower():
        lines.append("- 可能存在过拟合或验证集性能停滞，可以尝试 dropout、early stopping、数据增强或学习率衰减。")
    else:
        lines.append("- 建议继续记录实验配置、指标变化和失败原因，便于后续复盘。")
    if "Next Step" in data:
        lines.append(f"- 下一步可以优先执行：{data['Next Step']}")
    return "\n".join(lines)


def main():
    parser = argparse.ArgumentParser(description="Summarize a simple research experiment log.")
    parser.add_argument("log_file", help="Path to a text experiment log file.")
    args = parser.parse_args()

    path = Path(args.log_file)
    if not path.exists():
        raise FileNotFoundError(f"Log file not found: {path}")

    text = path.read_text(encoding="utf-8")
    data = parse_log(text)
    print(build_summary(data))


if __name__ == "__main__":
    main()
