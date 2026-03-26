# PowerShell script to download Dr. MediCare project images
# Run this script from the project root directory

$ErrorActionPreference = "Stop"

# GitHub repository raw content base URL
$baseUrl = "https://raw.githubusercontent.com/Mostafa-SAID7/Dr-MediCare/main/screenshots"

# Destination folder
$destFolder = "public/projects/dr-medicare"

# Ensure destination folder exists
if (-not (Test-Path $destFolder)) {
    New-Item -ItemType Directory -Path $destFolder -Force | Out-Null
    Write-Host "Created folder: $destFolder" -ForegroundColor Green
}

# Image mapping: GitHub filename -> Local filename
$imageMap = @{
    "screenshot1.png" = "home.png"
    "screenshot2.png" = "doctors.png"
    "screenshot3.png" = "booking.png"
    "screenshot4.png" = "dashboard.png"
    "screenshot5.png" = "profile.png"
}

Write-Host "`nDownloading Dr. MediCare project images..." -ForegroundColor Cyan
Write-Host "From: $baseUrl" -ForegroundColor Gray
Write-Host "To: $destFolder`n" -ForegroundColor Gray

$successCount = 0
$failCount = 0

foreach ($source in $imageMap.Keys) {
    $destination = $imageMap[$source]
    $sourceUrl = "$baseUrl/$source"
    $destPath = Join-Path $destFolder $destination
    
    Write-Host "Downloading: $source -> $destination ... " -NoNewline
    
    try {
        Invoke-WebRequest -Uri $sourceUrl -OutFile $destPath -ErrorAction Stop
        Write-Host "Success" -ForegroundColor Green
        $successCount++
    }
    catch {
        Write-Host "Failed" -ForegroundColor Red
        Write-Host "  Error: $($_.Exception.Message)" -ForegroundColor Yellow
        $failCount++
    }
}

Write-Host "`n----------------------------------------" -ForegroundColor Cyan
Write-Host "Download Summary:" -ForegroundColor Cyan
Write-Host "  Success: $successCount" -ForegroundColor Green
Write-Host "  Failed:  $failCount" -ForegroundColor $(if ($failCount -gt 0) { "Red" } else { "Gray" })
Write-Host "----------------------------------------`n" -ForegroundColor Cyan

if ($failCount -gt 0) {
    Write-Host "Note: Some images failed to download. Please check:" -ForegroundColor Yellow
    Write-Host "1. The GitHub repository is public and accessible" -ForegroundColor Yellow
    Write-Host "2. The screenshot filenames match the expected names" -ForegroundColor Yellow
    Write-Host "3. Your internet connection is working`n" -ForegroundColor Yellow
} else {
    Write-Host "All images downloaded successfully!" -ForegroundColor Green
    Write-Host "You can now view the Dr. MediCare project in your portfolio.`n" -ForegroundColor Green
}
