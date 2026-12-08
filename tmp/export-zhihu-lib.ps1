function Export-Zhihu {
  param(
    [Parameter(Mandatory)][string]$RawPath,
    [Parameter(Mandatory)][string]$OutPath,
    [Parameter(Mandatory)][string]$Title,
    [Parameter(Mandatory)][string]$SourceUrl,
    [string[]]$Meta = @(),
    [string]$DropSection = '',
    [int]$CaptionMax = 200,
    [switch]$NoCaption
  )
  $ErrorActionPreference = 'Stop'
  $enc = New-Object System.Text.UTF8Encoding($false)

  $t = Get-Content -Raw -Encoding UTF8 $RawPath
  $t = $t -replace '(?s)^Title:.*?Markdown Content:\s*', ''

  # 1) 知乎跳转链接：还原真实地址，标签本身是 URL 时一并替换
  $t = [regex]::Replace($t, '\[([^\]]*)\]\((https?://link\.zhihu\.com/\?target=([^)]+))\)', {
      param($m)
      $real = [System.Uri]::UnescapeDataString($m.Groups[3].Value)
      $label = $m.Groups[1].Value
      if ($label -match '^https?://') { "[$real]($real)" } else { "[$label]($real)" }
    })

  # 2) 站内搜索链接还原为纯文本
  $t = [regex]::Replace($t, '\[([^\]]+)\]\(https?://zhida\.zhihu\.com/[^)]*\)', '$1')

  # 3) 可选：截掉末尾推广段落
  if ($DropSection -ne '') {
    $idx = $t.IndexOf($DropSection)
    if ($idx -lt 0) { throw "未找到待删除段落：$DropSection" }
    $t = $t.Substring(0, $idx)
  }

  $lines = $t -split "`r?`n"
  $outList = New-Object System.Collections.Generic.List[string]
  $consumed = @{}
  $inCode = $false
  $imgCount = 0
  $capCount = 0

  for ($i = 0; $i -lt $lines.Count; $i++) {
    if ($consumed.ContainsKey($i)) { continue }
    $ln = $lines[$i]

    if ($ln -match '^```') { $inCode = -not $inCode; $outList.Add($ln); continue }
    if ($inCode) { $outList.Add($ln); continue }

    # 标准知乎图片
    if ($ln -match '^\s*!\[Image') {
      $imgCount++
      $cap = ''
      $j = $i + 1
      for (; $j -lt $lines.Count; $j++) { if ($lines[$j].Trim() -ne '') { break } }
      if ($j -lt $lines.Count -and -not $NoCaption) {
        $cand = $lines[$j].Trim()
        if ($cand.Length -le $CaptionMax -and $cand -notmatch '^[#!>\*\-|]' -and $cand -notmatch '^\d+\.\s') {
          $cap = $cand; $consumed[$j] = $true; $capCount++
        }
      }
      if ($cap -ne '') {
        if ($cap -match '^(图|Figure|Fig\.|表|Table)') { $outList.Add("> $cap") }
        else { $outList.Add("> 图：$cap") }
        $outList.Add('')
      }
      continue
    }

    # 非标准嵌入（Obsidian 风格）图片，图注在同一行
    if ($ln -match '^\s*!\[\[[^\]]*\]\]\s*(.*)$') {
      $imgCount++
      $cap = $Matches[1].Trim()
      if ($cap -ne '') {
        if ($cap.StartsWith('_') -and $cap.EndsWith('_') -and $cap.Length -gt 2) { $cap = $cap.Substring(1, $cap.Length - 2) }
        $outList.Add("> 图：$cap"); $outList.Add(''); $capCount++
      }
      continue
    }

    if ($ln -match '^(#{2,6})\s+\*\*(.+?)\*\*\s*$') { $ln = "$($Matches[1]) $($Matches[2])" }
    if ($ln -match '^\*\s{2,}(.+)$') { $ln = "- $($Matches[1])" }
    if ($ln -match '^(\d+)\.\s{2,}(.+)$') { $ln = "$($Matches[1]). $($Matches[2])" }
    $outList.Add($ln)
  }

  $body = ($outList -join "`n")
  $body = [regex]::Replace($body, '([。？！；，、])[ \t]+', '$1')
  $body = $body -replace '(\r?\n){3,}', "`n`n"
  $body = $body.Trim()

  $head = "# $Title`n`n> - 来源：[$Title]($SourceUrl)`n"
  foreach ($m in $Meta) { $head += "> - $m`n" }

  $final = ($head + "`n" + $body).TrimEnd() + "`n"
  [System.IO.File]::WriteAllText($OutPath, $final, $enc)

  [pscustomobject]@{
    File    = Split-Path $OutPath -Leaf
    Chars   = $final.Length
    Images  = $imgCount
    Caps    = $capCount
    H2      = ([regex]::Matches($final, '(?m)^## ')).Count
    H3      = ([regex]::Matches($final, '(?m)^### ')).Count
    Zhida   = ([regex]::Matches($final, 'zhida\.zhihu')).Count
    LeftImg = ([regex]::Matches($final, '!\[')).Count
    CodeFence = ([regex]::Matches($final, '```')).Count
  }
}
