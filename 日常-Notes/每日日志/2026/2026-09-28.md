## 有关iteracanvas数据库

有关触发器：
prevent_confirmed_spec_mutation


table

| 表 | 主键 | 外键 |
|---|---|---|
| `tasks` | `id` | `parent_task_id → tasks.id`，自关联，删除父任务时 `RESTRICT` |
| `spec_versions` | `id` | `task_id → tasks.id`，`CASCADE`；`source_version_id → spec_versions.id`，`SET NULL` |
| `generation_rounds` | `id` | `task_id → tasks.id`，`CASCADE`；`spec_version_id → spec_versions.id`，`CASCADE` |
| `submissions` | `id` | `round_id → generation_rounds.id`，`CASCADE` |
| `candidates` | `id` | `round_id → generation_rounds.id`，`CASCADE`；`submission_id → submissions.id`，`CASCADE` |
| `diagnoses` | `id` | `candidate_id → candidates.id`，`CASCADE`；`spec_version_id → spec_versions.id`，`CASCADE` |
| `diagnosis_reviews` | `id` | `diagnosis_id → diagnoses.id`，`CASCADE` |
| `patches` | `id` | `task_id → tasks.id`，`CASCADE`；`source_round_id → generation_rounds.id`，`CASCADE`；`source_spec_version_id → spec_versions.id`，`CASCADE` |
| `consents` | `id` | `task_id → tasks.id`，`CASCADE` |
| `model_calls` | `id` | `task_id → tasks.id`，`CASCADE`；`diagnosis_id → diagnoses.id`，`SET NULL` |
| `audit_events` | `id` | 无外键 |
| `idempotency_keys` | 复合主键：`key + operation` | 无外键 |
| `deletion_jobs` | `id` | 无外键 |



如何判断表的设计是否存在冗余

判断数据库冗余，不能只看“两个表有没有相同字段”。核心问题是：
同一个事实是否存了两遍，而且两份数据是否可能互相矛盾。


如何处理事务以及并发（例举一份具体的业务逻辑）

这个是什么例子可以详细说明一下吗如果两份数据能够被分别修改，就说明存在冗余风险。

### 触发器

触发器（Trigger）是数据库中的自动规则：
当某张表发生 INSERT、UPDATE 或 DELETE 时，数据库自动执行指定的检查或操作。
应用程序不需要主动调用它。


## 学习新项目
https://github.com/FuRongJun-1999/dsh-memory


对应类似的项目：https://github.com/basicmachines-co/basic-memory

```
              ┌──────────────────────┐
              │     AI / Agent       │
              │ DSH / Codex / Claude │
              └──────────┬───────────┘
                         │
                         │ MCP
                         ↓
              ┌──────────────────────┐
              │     MCP Server       │
              │                      │
              │ write_note           │
              │ read_note            │
              │ search_notes         │
              │ build_context        │
              │ edit_note            │
              └──────────┬───────────┘
                         │
                         ↓
              ┌──────────────────────┐
              │ Core Knowledge Engine│
              │                      │
              │ Markdown Parser      │
              │ Entity Extraction    │
              │ Relation Extraction  │
              │ Knowledge Graph      │
              └───────┬───────┬──────┘
                      │       │
             ┌────────┘       └─────────┐
             ↓                          ↓
┌────────────────────────┐   ┌────────────────────────┐
│ Markdown 文件           │   │ SQLite Index           │
│                        │   │                        │
│ 真正的数据源            │   │ 全文搜索               │
│ Source of Truth        │   │ metadata               │
│                        │   │ knowledge graph index  │
│ project/*.md           │   │ vector embeddings      │
└────────────────────────┘   └────────────────────────┘
             ↑
             │
        File Watcher
             │
      用户自己修改 Markdown
```

## iteracanvas

api调用
def _deepseek_json

| 场景 | 前端入口 | 服务层 | AI 网关 |
|---|---|---|---|
| 从描述提取创作规格 | [iteracanvas.html:951](D:/test/deployment-model-v2/src/iteracanvas.html:951) | [iteracanvas_services.py:175](D:/test/deployment-model-v2/src/iteracanvas_services.py:175) | `extract_spec()`：[ai_gateway.py:288](D:/test/deployment-model-v2/src/ai_gateway.py:288) |
| 诊断候选图片 | [iteracanvas.html:1050](D:/test/deployment-model-v2/src/iteracanvas.html:1050) | `run_diagnosis()`：[iteracanvas_services.py:605](D:/test/deployment-model-v2/src/iteracanvas_services.py:605) | `diagnose_candidate()`：[ai_gateway.py:323](D:/test/deployment-model-v2/src/ai_gateway.py:323) |
| 根据诊断生成提示词/参数补丁 | [iteracanvas.html:1108](D:/test/deployment-model-v2/src/iteracanvas.html:1108) | `create_patch()`：[iteracanvas_services.py:771](D:/test/deployment-model-v2/src/iteracanvas_services.py:771) | `generate_patch()`：[ai_gateway.py:409](D:/test/deployment-model-v2/src/ai_gateway.py:409) |

