param(
  [string]$Otp
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$pkg = Join-Path $root 'packages\data-screen-vue3'

Write-Host '=== 1/3 build & test ===' -ForegroundColor Cyan
Push-Location $root
npm run build
if ($LASTEXITCODE -ne 0) { Pop-Location; exit 1 }
npm run test
if ($LASTEXITCODE -ne 0) { Pop-Location; exit 1 }
Pop-Location

Write-Host '=== 2/3 npm identity ===' -ForegroundColor Cyan
npm whoami --registry=https://registry.npmjs.org
if ($LASTEXITCODE -ne 0) {
  Write-Host 'Not logged in. Run: npm login --registry=https://registry.npmjs.org' -ForegroundColor Red
  exit 1
}

if (-not $Otp) {
  $Otp = Read-Host 'Enter npm 2FA OTP (6 digits)'
}

Write-Host '=== 3/3 publish ===' -ForegroundColor Cyan
Push-Location $pkg
npm publish --ignore-scripts --otp=$Otp --access public
$code = $LASTEXITCODE
Pop-Location

if ($code -eq 0) {
  Write-Host 'Published. Verify version:' -ForegroundColor Green
  npm view @data-screen/vue3 version --registry=https://registry.npmjs.org
} else {
  Write-Host 'Publish failed. Check OTP / 2FA token / scope permission.' -ForegroundColor Red
}

exit $code
