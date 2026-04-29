function fillExample() {
  document.getElementById('input').value = `本周阅读了两篇 Transformer 文本分类论文，整理了方法对比表。完成 baseline 实验：python train.py --model transformer --lr 1e-4 --batch_size 32 --epochs 50。当前结果 val_acc=82.4，test_acc=81.7。问题是训练损失继续下降，但验证集在 epoch 20 后不再提升，可能存在过拟合。下周计划加入 dropout、early stopping 和学习率衰减。`;
}

function clearAll() {
  document.getElementById('input').value = '';
  document.getElementById('output').textContent = '等待输入……';
}

function generateSummary() {
  const text = document.getElementById('input').value.trim();
  const output = document.getElementById('output');
  if (!text) {
    output.textContent = '请先输入论文笔记、实验日志或报错信息。';
    return;
  }

  const hasMetric = /acc|accuracy|loss|mAP|F1|AUC|指标|结果/i.test(text);
  const hasProblem = /问题|报错|error|failed|overfit|过拟合|不提升/i.test(text);
  const hasNext = /下周|下一步|计划|next/i.test(text);

  let summary = `# 研究记录摘要\n\n`;
  summary += `- 已记录内容长度：${text.length} 字符\n`;
  summary += hasMetric ? `- 发现实验指标或结果描述，可以整理到 Experiment Log。\n` : `- 暂未发现明显指标，建议补充 accuracy/loss/F1 等结果。\n`;
  summary += hasProblem ? `- 发现问题或报错描述，建议加入 Error Helper 并记录解决过程。\n` : `- 暂未发现问题描述，建议补充实验失败原因或局限。\n`;
  summary += hasNext ? `- 已包含下一步计划，可用于生成组会周报。\n` : `- 建议补充下一步计划，便于组会汇报。\n`;
  summary += `\n## 建议输出\n`;
  summary += `1. 把论文阅读内容整理到 Paper Note。\n`;
  summary += `2. 把实验命令、参数和指标整理到 Experiment Log。\n`;
  summary += `3. 把问题和解决过程整理到 Error Helper。\n`;
  summary += `4. 周末一键生成 Weekly Report。`;

  output.textContent = summary;
}
