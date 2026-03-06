# Test Backend Connection
Write-Host "🔍 Testing Backend Connection..." -ForegroundColor Yellow

# Test if backend is running
try {
    $response = Invoke-RestMethod -Uri "http://localhost:3001/api/health" -Method GET -TimeoutSec 5
    Write-Host "✅ Backend is running!" -ForegroundColor Green
    Write-Host "Response: $response" -ForegroundColor Cyan
} catch {
    Write-Host "❌ Backend is NOT running!" -ForegroundColor Red
    Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host ""
    Write-Host "🚀 Starting Backend..." -ForegroundColor Yellow
    
    # Start backend
    Set-Location "C:\Users\user\Desktop\Fertitela project\Ferti_Terra_bn_new"
    Start-Process npm -ArgumentList "run", "dev" -NoNewWindow
    Write-Host "Backend starting... wait 10 seconds" -ForegroundColor Yellow
    Start-Sleep -Seconds 10
    
    # Test again
    try {
        $response = Invoke-RestMethod -Uri "http://localhost:3001/api/health" -Method GET -TimeoutSec 5
        Write-Host "✅ Backend is now running!" -ForegroundColor Green
    } catch {
        Write-Host "❌ Backend still not running. Check database connection." -ForegroundColor Red
    }
}

# Test PostgreSQL
Write-Host ""
Write-Host "🔍 Testing PostgreSQL..." -ForegroundColor Yellow
try {
    $connection = Test-NetConnection -ComputerName "localhost" -Port 5432
    if ($connection.TcpTestSucceeded) {
        Write-Host "✅ PostgreSQL is running on port 5432" -ForegroundColor Green
    } else {
        Write-Host "❌ PostgreSQL is NOT running on port 5432" -ForegroundColor Red
        Write-Host "🐳 Starting PostgreSQL with Docker..." -ForegroundColor Yellow
        docker run --name postgres-fertiterra -e POSTGRES_PASSWORD=password123 -e POSTGRES_DB=FertiTella_db -p 5432:5432 -d postgres:14
        Write-Host "PostgreSQL starting... wait 5 seconds" -ForegroundColor Yellow
        Start-Sleep -Seconds 5
    }
} catch {
    Write-Host "❌ Cannot test PostgreSQL connection" -ForegroundColor Red
}

Write-Host ""
Write-Host "🎯 Next Steps:" -ForegroundColor Cyan
Write-Host "1. Make sure backend is running on http://localhost:3001" -ForegroundColor White
Write-Host "2. Make sure mobile app .env has: EXPO_PUBLIC_API_BASE_URL=http://localhost:3001/api" -ForegroundColor White
Write-Host "3. Restart mobile app with: npx expo start --clear" -ForegroundColor White
