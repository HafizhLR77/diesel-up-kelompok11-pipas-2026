$out = @()
try {
  $r = Invoke-WebRequest -Uri "http://localhost:5173/" -UseBasicParsing -TimeoutSec 10
  $out += "root: status=$($r.StatusCode) len=$($r.Content.Length)"
  $out += "main-tag: $([bool]($r.Content -match 'main.jsx'))"
} catch { $out += "root: DOWN - $($_.Exception.Message)" }
try {
  $m = Invoke-WebRequest -Uri "http://localhost:5173/src/main.jsx" -UseBasicParsing -TimeoutSec 10
  $out += "main.jsx: status=$($m.StatusCode) len=$($m.Content.Length)"
  if ($m.Content -match 'import') { $out += "main.jsx compiled OK" }
} catch { $out += "main.jsx: DOWN - $($_.Exception.Message)" }
$out | Out-File -FilePath server-status.txt -Encoding utf8
