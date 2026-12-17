param([switch]$Check)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$cssPath = Join-Path $root 'css/tokens.css'
$docPath = Join-Path $root 'DESIGN_SYSTEM.md'
$start = '<!-- tokens:start -->'
$end = '<!-- tokens:end -->'
$utf8 = New-Object System.Text.UTF8Encoding($false)
$css = [IO.File]::ReadAllText($cssPath, $utf8)
$doc = [IO.File]::ReadAllText($docPath, $utf8)
$newline = if ($doc.Contains("`r`n")) { "`r`n" } else { "`n" }
$tokens = [regex]::Matches($css, '(?m)^\s*(--[\w-]+):\s*([^;\r\n]+);\s*/\*\s*(.*?)\s*\*/[ \t]*$')
if ($tokens.Count -eq 0) { throw 'No documented tokens found in css/tokens.css.' }
$rows = @($start, '| Token | Value | Purpose |', '| --- | --- | --- |')
foreach ($token in $tokens) {
    $name = $token.Groups[1].Value
    $value = $token.Groups[2].Value.Trim().Replace('|', '\|')
    $purpose = $token.Groups[3].Value.Trim().Replace('|', '\|')
    $rows += '| `{0}` | `{1}` | {2} |' -f $name, $value, $purpose
}
$pattern = '(?ms)^' + [regex]::Escape($start) + '\r?\n.*?^' + [regex]::Escape($end) + '(?=\r?$)'
$region = [regex]::Matches($doc, $pattern)
if ($region.Count -ne 1) { throw 'Expected exactly one token block in DESIGN_SYSTEM.md.' }
$match = $region[0]
$updated = $doc.Remove($match.Index, $match.Length).Insert($match.Index, (($rows + $end) -join $newline))
if ($updated -ceq $doc) {
    Write-Output "DESIGN_SYSTEM.md is in sync ($($tokens.Count) tokens)."
} elseif ($Check) {
    throw 'DESIGN_SYSTEM.md is out of sync. Run scripts/sync-tokens.ps1.'
} else {
    [IO.File]::WriteAllText($docPath, $updated, $utf8)
    Write-Output "Updated DESIGN_SYSTEM.md ($($tokens.Count) tokens)."
}