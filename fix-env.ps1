# Fix Mobile App Environment
Write-Host "🔧 Fixing Mobile App Environment..." -ForegroundColor Yellow

# Create correct .env file
$envPath = "C:\Users\user\Desktop\Fertitela project\Ferti_Terra_mobile\.env"
$envContent = @"
EXPO_PUBLIC_API_BASE_URL=http://localhost:3001/api
EXPO_PUBLIC_ENVIRONMENT=development
"@

# Write .env file
Set-Content -Path $envPath -Value $envContent -Force
Write-Host "✅ Created .env file with:" -ForegroundColor Green
Write-Host $envContent -ForegroundColor Cyan

# Check current API config
$apiConfigPath = "C:\Users\user\Desktop\Fertitela project\Ferti_Terra_mobile\src\config\api.ts"
if (Test-Path $apiConfigPath) {
    Write-Host ""
    Write-Host "📋 Current API Config:" -ForegroundColor Yellow
    $content = Get-Content $apiConfigPath
    $content | Where-Object { $_ -match "BASE_URL" } | ForEach-Object { Write-Host $_ -ForegroundColor White }
    
    # Check if it needs updating
    if ($content -match "192\.168\.1\.69") {
        Write-Host ""
        Write-Host "⚠️  API config has wrong IP address!" -ForegroundColor Red
        Write-Host "🔧 Updating to localhost..." -ForegroundColor Yellow
        
        # Update the file
        $newContent = $content -replace "192\.168\.1\.69:3001", "localhost:3001"
        Set-Content -Path $apiConfigPath -Value $newContent -Force
        Write-Host "✅ Updated API config to use localhost" -ForegroundColor Green
    }
}

Write-Host ""
Write-Host "🚀 Restart Mobile App:" -ForegroundColor Cyan
Write-Host "npx expo start --clear" -ForegroundColor White
Write-Host ""
Write-Host "🎯 Expected Result:" -ForegroundColor Green
Write-Host "No more 'Network request failed' errors!" -ForegroundColor White
