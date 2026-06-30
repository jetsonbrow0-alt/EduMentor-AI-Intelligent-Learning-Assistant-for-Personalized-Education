$nodeDir = "d:\capstone\.node"
if (-not (Test-Path $nodeDir)) {
    New-Item -ItemType Directory -Force -Path $nodeDir
}
$zipPath = Join-Path $nodeDir "node.zip"
Write-Host "Downloading Node.js..."
Invoke-WebRequest -Uri "https://nodejs.org/dist/v20.15.1/win-x64/node-v20.15.1-win-x64.zip" -OutFile $zipPath
Write-Host "Extracting Node.js..."
Expand-Archive -Path $zipPath -DestinationPath $nodeDir -Force
Write-Host "Cleaning up zip file..."
Remove-Item -Path $zipPath -Force
Write-Host "Setup complete!"
