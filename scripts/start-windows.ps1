# Starts a local static server for the game on Windows (PowerShell).
# Run:  powershell -ExecutionPolicy Bypass -File scripts\start-windows.ps1
Set-Location (Join-Path $PSScriptRoot "..")
Write-Host "Starting local server on http://localhost:8000 ..."
Start-Process "http://localhost:8000"
if (Get-Command python -ErrorAction SilentlyContinue) {
  python -m http.server 8000
} elseif (Get-Command py -ErrorAction SilentlyContinue) {
  py -m http.server 8000
} else {
  Write-Host "Python not found. Install Python or run any static server in this folder."
}
