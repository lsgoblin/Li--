# 一次编译并运行所有含 main 的普通示例，最后运行真正的 JUnit 测试。
# 任意位置执行此脚本都可以，编译产物保存在示例目录下的 .build 中。
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = New-Object System.Text.UTF8Encoding($false)
$OutputEncoding = [Console]::OutputEncoding
$chapters = Get-ChildItem -LiteralPath $PSScriptRoot -Directory | Where-Object { $_.Name -match '^0[0-5]_' } | Sort-Object Name
$count = 0
foreach ($chapter in $chapters) {
    $build = Join-Path $PSScriptRoot ('.build\' + $chapter.Name)
    New-Item -ItemType Directory -Path $build -Force | Out-Null
    $files = @(Get-ChildItem -LiteralPath $chapter.FullName -Filter '*.java' | Sort-Object Name)
    $sources = @($files | ForEach-Object { $_.FullName })
    & javac -encoding UTF-8 --release 17 -d $build @sources
    if ($LASTEXITCODE -ne 0) { throw "Compilation failed: $($chapter.Name)" }
    foreach ($file in $files) {
        if (Select-String -LiteralPath $file.FullName -Pattern 'public static void main\(String\[\] args\)' -Quiet) {
            Write-Host "`n=== $($chapter.Name) / $($file.BaseName) ==="
            & java '-Dfile.encoding=UTF-8' -cp $build $file.BaseName
            if ($LASTEXITCODE -ne 0) { throw "Execution failed: $($file.Name)" }
            $count++
        }
    }
}
Write-Host "`nCompleted $count main programs. Running JUnit..."
& (Join-Path $PSScriptRoot '06_junit\run-tests.ps1')
