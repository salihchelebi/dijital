$ErrorActionPreference = "Continue"
$PSNativeCommandUseErrorActionPreference = $false

# BENIM PC'DEKI PROJE KONUMUM
$ProjectPath = "C:\Users\salih\Desktop\replit2\dijital-pazaryeri-kodlanmis-faz1"

# GITHUB REPO
$RepoUrl = "https://github.com/salihchelebi/dijital.git"

Set-Location $ProjectPath

Write-Host "Proje konumu: $ProjectPath"
Write-Host "Yuklenecek repo: $RepoUrl"

# Uzun dosya yolu hatasini cozer
git config --global core.longpaths true
git config --global core.autocrlf false
git config --global user.name "salihchelebi"
git config --global user.email "salihchelebi@gmail.com"

# Repo baslat
if (!(Test-Path ".git")) {
  git init
} else {
  git init
}

# Remote temiz kur
git remote remove origin 2>$null
git remote add origin $RepoUrl

# GitHub default branch'i bul, bulamazsa chatgptr.com kullan
$DefaultBranch = git ls-remote --symref origin HEAD 2>$null | Select-String "refs/heads/"
if ($DefaultBranch) {
  $BranchName = ($DefaultBranch -replace ".*refs/heads/", "" -replace "\s+HEAD.*", "").Trim()
} else {
  $BranchName = "chatgptr.com"
}

Write-Host "Kullanilan branch: $BranchName"

git checkout -B $BranchName

# Gereksiz agir/tehlikeli seyleri ignore et
@"
node_modules/
.env
.env.*
*.log
.tmp/
.tmp*/
*.tsbuildinfo
.DS_Store
Thumbs.db
"@ | Set-Content ".gitignore" -Encoding UTF8

# Uzun dosya yolu destegiyle ekle
git -c core.longpaths=true add -A

if ($LASTEXITCODE -ne 0) {
  Write-Host "git add hata verdi. Tekrar uzun path modu ile deneniyor..."
  git config core.longpaths true
  git -c core.longpaths=true add --renormalize .
  git -c core.longpaths=true add -A
}

if ($LASTEXITCODE -ne 0) {
  Write-Host "Hala uzun dosya adi hatasi var. Windows uzun yol ayari aciliyor..."
  New-ItemProperty -Path "HKLM:\SYSTEM\CurrentControlSet\Control\FileSystem" -Name "LongPathsEnabled" -Value 1 -PropertyType DWORD -Force 2>$null
  git -c core.longpaths=true add -A
}

if ($LASTEXITCODE -ne 0) {
  Write-Host "git add yine basarisiz. En uzun dosyalari listele:"
  Get-ChildItem -Recurse -File | Sort-Object { $_.FullName.Length } -Descending | Select-Object -First 20 FullName
  exit 1
}

git status --short

git commit -m "Dijital pazaryeri dosyalari yuklendi"

if ($LASTEXITCODE -ne 0) {
  Write-Host "Commit yok veya zaten commitlenmis olabilir, push deneniyor..."
}

git -c core.longpaths=true push -u origin HEAD

if ($LASTEXITCODE -ne 0) {
  Write-Host "Normal push olmadi, mevcut branch adi ile deneniyor..."
  git -c core.longpaths=true push -u origin $BranchName
}

Write-Host "BITTI: Dosyalar GitHub'a yuklenmis olmali."
Write-Host "Repo: https://github.com/salihchelebi/dijital"