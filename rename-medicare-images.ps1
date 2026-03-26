# PowerShell script to rename Dr. MediCare screenshots
$folder = "public/projects/dr-medicare"

# Rename mapping
$renames = @(
    @{Old = "screencapture-dr-medicare-vercel-app-2026-03-22-12_11_36.png"; New = "home.png"},
    @{Old = "screencapture-dr-medicare-vercel-app-doctors-2026-03-22-12_11_57.png"; New = "doctors.png"},
    @{Old = "screencapture-dr-medicare-vercel-app-doctors-dr-emily-rodriguez-2026-03-22-12_12_11.png"; New = "booking.png"},
    @{Old = "screencapture-dr-medicare-vercel-app-appointments-2026-03-22-12_12_23.png"; New = "dashboard.png"},
    @{Old = "screencapture-dr-medicare-vercel-app-contact-2026-03-22-12_12_37.png"; New = "profile.png"}
)

Write-Host "Renaming Dr. MediCare screenshots..." -ForegroundColor Cyan

foreach ($rename in $renames) {
    $oldPath = Join-Path $folder $rename.Old
    $newPath = Join-Path $folder $rename.New
    
    if (Test-Path $oldPath) {
        Rename-Item -Path $oldPath -NewName $rename.New -Force
        Write-Host "  $($rename.Old) -> $($rename.New)" -ForegroundColor Green
    } else {
        Write-Host "  $($rename.Old) - Not found" -ForegroundColor Yellow
    }
}

Write-Host "`nDone! All images renamed successfully." -ForegroundColor Green
