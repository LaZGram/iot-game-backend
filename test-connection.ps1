# Backend Connection Test Script

Write-Host "🧪 Testing Backend Connection..." -ForegroundColor Cyan
Write-Host ""

$baseUrls = @(
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://10.0.2.2:3000",
    "http://172.18.16.1:3000"
)

foreach ($url in $baseUrls) {
    Write-Host "Testing: $url" -ForegroundColor Yellow
    try {
        $response = Invoke-WebRequest -Uri "$url/one-pad-mode/sessions" -Method GET -TimeoutSec 2 -ErrorAction Stop
        Write-Host "  ✅ SUCCESS - Status: $($response.StatusCode)" -ForegroundColor Green
    } catch {
        Write-Host "  ❌ FAILED - $($_.Exception.Message)" -ForegroundColor Red
    }
    Write-Host ""
}

Write-Host "💡 Tips:" -ForegroundColor Cyan
Write-Host "1. Make sure backend is running: cd Backend && npm run start:dev"
Write-Host "2. Check Windows Firewall settings"
Write-Host "3. Get your IP: ipconfig (look for IPv4 Address)"
Write-Host ""
