# 在本目录执行：powershell -NoProfile -ExecutionPolicy Bypass -File .\run-tests.ps1
# 附带真实的 JUnit Platform Console Standalone 1.11.4，无需安装 Maven。
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = New-Object System.Text.UTF8Encoding($false)
$OutputEncoding = [Console]::OutputEncoding
$jar = Join-Path $PSScriptRoot 'lib\junit-platform-console-standalone-1.11.4.jar'
if (-not (Test-Path -LiteralPath $jar)) {
    throw 'Missing JUnit jar. See README.md for the download link.'
}
$expectedHash = 'b016ef6b1c3454d6d7c2c88ce081dabf289699686af6622d6e4e2e1b54b4a2fc'
if ((Get-FileHash -LiteralPath $jar -Algorithm SHA256).Hash.ToLowerInvariant() -ne $expectedHash) {
    throw 'JUnit jar checksum mismatch. Restore the original dependency.'
}
$build = Join-Path $PSScriptRoot '.build'
New-Item -ItemType Directory -Path $build -Force | Out-Null
$sources = @(Get-ChildItem -LiteralPath (Join-Path $PSScriptRoot 'src') -Filter '*.java' -Recurse | ForEach-Object { $_.FullName })
& javac -encoding UTF-8 --release 17 -cp $jar -d $build @sources
if ($LASTEXITCODE -ne 0) { throw 'JUnit example compilation failed.' }
& java '-Dfile.encoding=UTF-8' -jar $jar execute --class-path $build --select-class CounterTest --fail-if-no-tests --disable-ansi-colors
if ($LASTEXITCODE -ne 0) { throw 'JUnit tests failed. Check expected and actual values above.' }
