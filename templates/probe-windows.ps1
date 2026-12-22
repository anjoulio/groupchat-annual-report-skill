# probe-windows.ps1 - read-only environment probe for WeChat data decryption.
# Pure ASCII on purpose (Windows PowerShell encoding safety).
# Read-only: lists versions, paths, file counts and sizes. Never reads message
# bodies, never prints keys or key-like strings.
# Usage: powershell -ExecutionPolicy Bypass -File probe-windows.ps1

$ErrorActionPreference = "SilentlyContinue"

Write-Host "== Shell =="
Write-Host ("PowerShell: " + $PSVersionTable.PSVersion.ToString())
Write-Host ("OS: " + [System.Environment]::OSVersion.VersionString)
Write-Host ("User: " + $env:USERNAME)

Write-Host ""
Write-Host "== WeChat processes =="
$procs = Get-Process -Name "Weixin","WeChat" -ErrorAction SilentlyContinue
if ($procs) {
    foreach ($p in $procs) {
        $ver = ""
        try { $ver = $p.MainModule.FileVersionInfo.FileVersion } catch {}
        Write-Host ("PID {0}  {1}  version={2}  path={3}" -f $p.Id, $p.ProcessName, $ver, $p.Path)
    }
} else {
    Write-Host "No WeChat process running (key capture usually needs a logged-in client)."
}

Write-Host ""
Write-Host "== Candidate data roots =="
$candidates = @(
    (Join-Path $env:USERPROFILE "Documents\xwechat_files"),
    (Join-Path $env:USERPROFILE "xwechat_files"),
    "D:\xwechat_files",
    (Join-Path $env:USERPROFILE "Documents\WeChat Files")
)
foreach ($c in $candidates) {
    if (Test-Path $c) { Write-Host ("FOUND: " + $c) }
}
Write-Host "If none found, check WeChat Settings > File management for the real path."
Write-Host "Default assumption: data lives on this PC. Confirm the real path in WeChat Settings > File management."

Write-Host ""
Write-Host "== Account dirs and db_storage inventory =="
foreach ($c in $candidates) {
    if (-not (Test-Path $c)) { continue }
    Get-ChildItem $c -Directory | ForEach-Object {
        $acct = $_.FullName
        $dbDir = Join-Path $acct "db_storage"
        Write-Host ("Account dir: " + $_.Name + "  modified=" + $_.LastWriteTime.ToString("yyyy-MM-dd HH:mm"))
        if (Test-Path $dbDir) {
            $dbs = Get-ChildItem $dbDir -Recurse -Filter *.db -File
            $total = ($dbs | Measure-Object Length -Sum).Sum
            Write-Host ("  db_storage: {0} .db files, {1:N1} MB total" -f $dbs.Count, ($total / 1MB))
            $dbs | Sort-Object Length -Descending | Select-Object -First 10 | ForEach-Object {
                Write-Host ("    {0}  {1:N1} MB" -f $_.Name, ($_.Length / 1MB))
            }
            $wals = Get-ChildItem $dbDir -Recurse -Filter *-wal -File
            Write-Host ("  WAL files present: " + $wals.Count + " (must be handled during decrypt)")
        } else {
            Write-Host "  No db_storage subfolder (WeChat 3.x layout or wrong dir)."
        }
    }
}

Write-Host ""
Write-Host "== Disk space =="
Get-PSDrive -PSProvider FileSystem | ForEach-Object {
    if ($_.Free -ne $null) {
        Write-Host ("{0}: free {1:N1} GB" -f $_.Name, ($_.Free / 1GB))
    }
}
Write-Host "Budget 2-3x the db_storage size on a local drive for snapshot + decrypted output (e.g. D:\\annual-report\\)."

Write-Host ""
Write-Host "== Runtimes =="
foreach ($cmd in @("python","python3","go","git")) {
    $found = Get-Command $cmd -ErrorAction SilentlyContinue
    if ($found) { Write-Host ($cmd + ": " + $found.Source) } else { Write-Host ($cmd + ": not found") }
}

Write-Host ""
Write-Host "Probe done. Share this output with your assistant; it contains no keys and no message content."
