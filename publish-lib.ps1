$ErrorActionPreference = 'Stop'
$packageDir = Join-Path $PSScriptRoot 'packages\data-screen-vue3'
Set-Location $packageDir
Write-Host "Publishing @data-screen/vue3 from $packageDir" -ForegroundColor Cyan
Write-Host "npm will ask for your 6-digit OTP if 2FA is enabled." -ForegroundColor DarkGray
npm publish --access public
