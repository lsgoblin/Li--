可以。以“制作一张白底无线耳机电商主图”为例，当前数据库会这样工作：

```mermaid
flowchart TD
    A["创建任务<br>tasks"] --> B["保存并确认创作规格<br>spec_versions"]
    B --> C["创建第 1 轮<br>generation_rounds"]
    C --> D["用户在外部平台生图"]
    D --> E["上传图片<br>submissions"]
    E --> F["保存候选图<br>candidates"]
    F --> G["启动图片诊断<br>diagnoses + model_calls"]
    G --> H["用户复核诊断<br>diagnosis_reviews"]
    H --> I["生成提示词补丁<br>patches"]
    I --> J["创建第 2 轮<br>generation_rounds"]
    J --> K["上传修改后的候选图"]
    K --> L["诊断通过并接受结果<br>tasks.accepted_candidate_id"]
```

## 1. 创建任务

用户输入：

```text
制作一张白色背景的无线耳机电商主图
```

系统向 `tasks` 插入：

```text
id          = task_001
title       = 无线耳机电商主图
status      = draft
```

此时只表示“有这个创作任务”，还没有确定具体要求。

## 2. 保存并确认创作规格

用户确认要求：

```text
白色纯背景
主体居中
耳机完整清晰
画面比例 1:1
不能出现文字和水印
```

系统创建 `spec_versions`：

```text
id          = spec_001
task_id     = task_001
version_no  = 1
status      = confirmed
spec_json   = {...完整要求...}
```

同时更新 `tasks`：

```text
status                  = active
current_spec_version_id = spec_001
```

关系是：

```text
tasks.task_001
    └── spec_versions.spec_001
```

确认后，该规格不能直接修改。如果要求发生变化，需要创建 `spec_002`。

## 3. 创建第一轮

用户准备在外部平台生成图片，系统创建：

```text
generation_rounds
────────────────────────────────
id               = round_001
task_id          = task_001
round_no         = 1
spec_version_id  = spec_001
platform         = 即梦
model_name       = 某生图模型
prompt_snapshot  = 白色背景上的无线耳机……
status           = waiting_images
```

当前应用不会直接调用生图模型，而是记录本轮使用的平台、模型、提示词和参数。

## 4. 上传外部生成结果

假设外部平台一次生成两张图片，用户一起上传。

首先创建一个上传批次：

```text
submissions
──────────────────
id          = submission_001
round_id    = round_001
note        = 即梦第一次生成
```

然后创建两条候选图记录：

```text
candidates
────────────────────────────────────
id               = candidate_001
round_id         = round_001
submission_id    = submission_001
sanitized_path   = tasks/.../image1.png
sha256           = abc123...
width            = 1024
height           = 1024
```

```text
id               = candidate_002
round_id         = round_001
submission_id    = submission_001
sanitized_path   = tasks/.../image2.png
sha256           = def456...
width            = 1024
height           = 1024
```

因此：

```text
第 1 轮
  └── 一次上传
       ├── 候选图 1
       └── 候选图 2
```

## 5. 诊断候选图

用户选择 `candidate_001` 开始诊断。

系统创建：

```text
diagnoses
────────────────────────────
id               = diagnosis_001
candidate_id     = candidate_001
spec_version_id  = spec_001
status           = queued
```

执行诊断时，同时创建调用日志：

```text
model_calls
────────────────────────
id             = call_001
task_id        = task_001
diagnosis_id   = diagnosis_001
provider       = mock
status         = running
attempt_no     = 1
```

诊断完成后：

```text
diagnoses.status      = succeeded
diagnoses.result_json = {
  "summary": "主体符合要求，但背景不是纯白",
  "items": [...]
}
```

轮次状态变成：

```text
generation_rounds.status = awaiting_review
```

## 6. 用户复核诊断结果

AI 判断：

```text
背景不是纯白
```

用户选择“确认问题”，系统添加：

```text
diagnosis_reviews
─────────────────────────
id             = review_001
diagnosis_id   = diagnosis_001
item_id        = background_check
decision       = confirm
```

这里采用追加记录，而不是直接修改原始诊断，因此可以保留完整历史。

## 7. 生成修改补丁

用户选择需要修改的问题，系统创建：

```text
patches
────────────────────────────────────
id                      = patch_001
task_id                 = task_001
source_round_id         = round_001
source_spec_version_id  = spec_001
base_prompt             = 白色背景上的无线耳机……
merged_prompt           = 白色纯背景上的无线耳机，确保背景 RGB 接近纯白……
```

第一轮状态变成：

```text
generation_rounds.status = patch_ready
```

## 8. 创建第二轮

系统使用补丁生成的新提示词创建：

```text
generation_rounds
────────────────────────────────
id               = round_002
task_id          = task_001
round_no         = 2
spec_version_id  = spec_001
prompt_snapshot  = 补丁合并后的提示词
status           = waiting_images
```

用户再次到外部平台生成，然后把新图片上传到第二轮。

## 9. 接受最终结果

假设第二轮的 `candidate_003` 诊断通过，用户点击“接受”。

系统更新任务：

```text
tasks.status                = accepted
tasks.accepted_candidate_id = candidate_003
```

对应轮次关闭：

```text
generation_rounds.status = closed
```

最终数据关系为：

```text
task_001
├── spec_001
├── round_001
│   ├── candidate_001
│   │   ├── diagnosis_001
│   │   └── review_001
│   ├── candidate_002
│   └── patch_001
└── round_002
    └── candidate_003  ← 最终接受
```

在整个过程中，`audit_events` 记录关键操作，`idempotency_keys` 防止重复点击造成重复创建。`consents` 则预留给未来接入真实第三方模型时记录用户授权。