#!/usr/bin/env python3
"""把 plugin/*.lpx 按文件名首字符移入 plugin/split/partX/ 子文件夹。

在仓库根目录运行：python3 scripts/move_plugins.py
- 分组：文件名首字符大写 X -> plugin/split/partX/
  （12306.lpx -> plugin/split/part1/，Zhihu.lpx -> plugin/split/partZ/，
    baicizhan.lpx -> plugin/split/partB/）
- 同步改写文件内 #!raw-url= 一行为新路径；无 raw-url 行的不添加
- plugin/*.plugin 合集、README、LICENSE 不动
- 目标已存在则报错退出，不覆盖
- 移动成功后清理：删除 plugin/index/ 分组索引页目录与脚本自身
  （scripts/ 若为空一并删除）
"""

import re
import shutil
import sys
from pathlib import Path

PLUGIN_DIR = Path("plugin")
RAW_BASE = "https://raw.githubusercontent.com/outuoni/loon-rule/main/plugin/split"
RAW_URL_RE = re.compile(r"^#!raw-url=.*$", re.MULTILINE)


def group_of(filename: str) -> str:
    return filename[0].upper()


def main() -> int:
    if not PLUGIN_DIR.is_dir():
        print(f"错误：找不到 {PLUGIN_DIR}/ 目录，请在仓库根目录运行", file=sys.stderr)
        return 1

    sources = sorted(PLUGIN_DIR.glob("*.lpx"))
    if not sources:
        print("没有可移动的 plugin/*.lpx 文件")
        return 0

    # 先全部检查目标，避免移动到一半才发现冲突
    plan = []
    for src in sources:
        group = group_of(src.name)
        dst = PLUGIN_DIR / "split" / f"part{group}" / src.name
        if dst.exists():
            print(f"错误：目标已存在，不覆盖：{dst}", file=sys.stderr)
            return 1
        plan.append((src, dst, group))

    moved = 0
    rewritten = 0
    for src, dst, group in plan:
        dst.parent.mkdir(parents=True, exist_ok=True)
        text = src.read_text(encoding="utf-8", errors="surrogateescape")
        new_url = f"#!raw-url={RAW_BASE}/part{group}/{src.name}"
        new_text, count = RAW_URL_RE.subn(new_url, text, count=1)
        if count:
            rewritten += 1
        dst.write_text(new_text, encoding="utf-8", errors="surrogateescape")
        src.unlink()
        moved += 1

    print(f"移动 {moved} 个 .lpx 到 plugin/split/partX/，其中改写 raw-url {rewritten} 个")

    # 移动成功后清理：分组索引页目录与脚本自身
    index_dir = PLUGIN_DIR / "index"
    if index_dir.is_dir():
        shutil.rmtree(index_dir)
        print("已删除 plugin/index/ 分组索引页目录")
    script_path = Path(__file__)
    try:
        script_path.unlink()
        print(f"已删除脚本自身 {script_path}")
        script_path.parent.rmdir()  # scripts/ 为空才删得掉，非空抛 OSError 忽略
        print(f"已删除空目录 {script_path.parent}/")
    except OSError:
        pass
    return 0


if __name__ == "__main__":
    sys.exit(main())
