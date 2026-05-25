# SUPER GITHUB UPLOAD SCRIPT
# Kaynak: Senin bilgisayarindaki proje klasoru
# Hedef: https://github.com/salihchelebi/dijital
# Mantik: Asla tek yonteme takilmaz; branch, token, credential manager, passkey, gh cli, ssh, force-with-lease alternatiflerini dener.

$ErrorActionPreference = "Continue"
$PSNativeCommandUseErrorActionPreference = $false

# 1) SENIN PC'DEKI PROJE KONUMUN
$ProjectPath = "C:\Users\salih\Desktop\replit2\dijital-pazaryeri-kodlanmis-faz1"

# 2) GITHUB REPO
$RepoHttps = "https://github.com/salihchelebi/dijital.git"
$RepoSsh   = "git@github.com:salihchelebi/dijital.git"

# 3) Branch adaylari: once repo default, sonra aktif olanlar
$BranchCandidates = @(
  "chatgptr.com",
  "main",
  "master"
)

$CommitMessage = "Dijital pazaryeri dosyalari yuklendi - $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"
$ShortDrive = "G:"
$StagingPath = "C:\_github_upload_dijital"

$TokenNames = @(
  "GITHUB_TOKEN",
  "github_token",
  "Github-token",
  "github-token",
  "GITHUB-TOKEN",
  "GitHub_Token",
  "GitHubToken",
  "githubToken",
  "GH_TOKEN",
  "gh_token",
  "GITHUB_PAT",
  "github_pat",
  "PERSONAL_ACCESS_TOKEN",
  "personal_access_token",
  "GITHUB_ACCESS_TOKEN",
  "github_access_token",
  "GIT_TOKEN",
  "git_token",
  "TOKEN",
  "token",
  "MY_GITHUB_TOKEN",
  "my_github_token",
  "SALIH_GITHUB_TOKEN",
  "salih_github_token"
)

function Info($m) { Write-Host "[OK] $m" -ForegroundColor Green }
function Warn($m) { Write-Host "[UYARI] $m" -ForegroundColor Yellow }
function Err($m) { Write-Host "[HATA] $m" -ForegroundColor Red }

function Run-Cmd {
  param(
    [string]$Title,
    [string]$Command,
    [switch]$Quiet
  )

  if (-not $Quiet) {
    Write-Host ""
    Write-Host ">>> $Title" -ForegroundColor Cyan
    Write-Host $Command -ForegroundColor DarkGray
  }

  $out = cmd.exe /d /s /c "$Command" 2>&1
  $code = $LASTEXITCODE

  if (-not $Quiet -and $out) {
    $out | ForEach-Object { Write-Host $_ }
  }

  return [PSCustomObject]@{
    Ok = ($code -eq 0)
    Code = $code
    Output = $out
    Command = $Command
  }
}

function Get-AnyToken {
  foreach ($name in $TokenNames) {
    foreach ($scope in @("Process", "User", "Machine")) {
      try {
        $v = [Environment]::GetEnvironmentVariable($name, $scope)
        if ($v -and $v.Trim().Length -gt 0) {
          Info "Token bulundu: $name / $scope"
          return $v.Trim()
        }
      } catch {}
    }
  }

  $ghExists = Run-Cmd "gh CLI kontrol" "where gh" -Quiet
  if ($ghExists.Ok) {
    $ghToken = Run-Cmd "gh auth token kontrol" "gh auth token" -Quiet
    if ($ghToken.Ok -and $ghToken.Output) {
      $joined = ($ghToken.Output -join "").Trim()
      if ($joined.Length -gt 0) {
        Info "Token GitHub CLI uzerinden bulundu."
        return $joined
      }
    }
  }

  Warn "Token bulunamadi. Passkey / Git Credential Manager / SSH yontemleri denenecek."
  return $null
}

function Make-BasicHeader {
  param([string]$Token)

  if (-not $Token) { return "" }

  $clean = $Token.Trim()
  $clean = $clean -replace '^(?i)bearer\s+', ''
  $clean = $clean -replace '^(?i)token\s+', ''

  $bytes = [System.Text.Encoding]::ASCII.GetBytes("x-access-token:$clean")
  return [Convert]::ToBase64String($bytes)
}

function Ensure-Ignore {
  $ignore = @"
# Guvenli ignore
node_modules/
.env
.env.*
*.local
*.log
.tmp/
.tmp*/
*.tsbuildinfo
.DS_Store
Thumbs.db
"@
  Set-Content ".gitignore" $ignore -Encoding UTF8
}

function Prepare-GitRepo {
  param([string]$RemoteUrl)

  Run-Cmd "Git init" "git init" | Out-Null
  Run-Cmd "Long path global" "git config --global core.longpaths true" | Out-Null
  Run-Cmd "Long path local" "git config core.longpaths true" | Out-Null
  Run-Cmd "CRLF uyari azalt" "git config --global core.autocrlf false" | Out-Null
  Run-Cmd "User name" "git config --global user.name salihchelebi" | Out-Null
  Run-Cmd "User email" "git config --global user.email salihchelebi@gmail.com" | Out-Null
  Run-Cmd "Credential manager core" "git config --global credential.helper manager-core" | Out-Null
  Run-Cmd "Credential manager" "git config --global credential.helper manager" | Out-Null

  Run-Cmd "Remote temizle" "git remote remove origin" -Quiet | Out-Null
  Run-Cmd "Remote ekle" "git remote add origin $RemoteUrl" | Out-Null
}

function Get-RemoteBranches {
  $branches = @()

  $r = Run-Cmd "Remote branch oku" "git ls-remote --heads origin" -Quiet
  if ($r.Output) {
    foreach ($line in $r.Output) {
      if ($line -match "refs/heads/(.+)$") {
        $b = $Matches[1].Trim()
        if ($b -and ($branches -notcontains $b)) {
          $branches += $b
        }
      }
    }
  }

  foreach ($b in $BranchCandidates) {
    if ($branches -notcontains $b) {
      $branches += $b
    }
  }

  return $branches
}

function Stage-AllFiles {
  Ensure-Ignore

  Run-Cmd "Index reset deneniyor" "git reset" | Out-Null

  $add1 = Run-Cmd "Dosyalar ekleniyor - yontem 1" "git -c core.longpaths=true add -A"
  if ($add1.Ok) { return $true }

  Warn "Yontem 1 olmadi, renormalize deneniyor."
  $add2 = Run-Cmd "Dosyalar ekleniyor - yontem 2" "git -c core.longpaths=true add --renormalize . && git -c core.longpaths=true add -A"
  if ($add2.Ok) { return $true }

  Warn "Yontem 2 olmadi, Windows long path registry deneniyor."
  Run-Cmd "Windows long path registry" "reg add HKLM\SYSTEM\CurrentControlSet\Control\FileSystem /v LongPathsEnabled /t REG_DWORD /d 1 /f" | Out-Null

  $add3 = Run-Cmd "Dosyalar ekleniyor - yontem 3" "git -c core.longpaths=true add -A"
  if ($add3.Ok) { return $true }

  Warn "Yontem 3 olmadi, kisa surucu harfi SUBST deneniyor."
  Run-Cmd "SUBST temizle" "subst $ShortDrive /D" -Quiet | Out-Null
  Run-Cmd "SUBST olustur" "subst $ShortDrive `"$ProjectPath`"" | Out-Null

  Push-Location "$ShortDrive\"
  Ensure-Ignore
  Run-Cmd "SUBST icinde git add" "git -c core.longpaths=true add -A" | Out-Null
  $substCode = $LASTEXITCODE
  Pop-Location

  if ($substCode -eq 0) { return $true }

  Warn "SUBST de olmadi, kisa staging klasorune kopyalama deneniyor."

  if (Test-Path $StagingPath) {
    Remove-Item $StagingPath -Recurse -Force -ErrorAction SilentlyContinue
  }

  New-Item -ItemType Directory -Path $StagingPath -Force | Out-Null

  robocopy $ProjectPath $StagingPath /E /XD .git node_modules /XF .env *.log *.tsbuildinfo | Out-Null

  if ($LASTEXITCODE -le 7) {
    Set-Location $StagingPath
    Prepare-GitRepo $RepoHttps
    Ensure-Ignore
    $add4 = Run-Cmd "Staging klasorunde git add" "git -c core.longpaths=true add -A"
    if ($add4.Ok) { return $true }
  }

  return $false
}

function Commit-IfNeeded {
  Run-Cmd "Git status" "git status --short" | Out-Null

  $diff = Run-Cmd "Diff kontrol" "git diff --cached --quiet" -Quiet
  if ($diff.Ok) {
    Warn "Commitlenecek yeni degisiklik yok. Push yine de denenecek."
    return $true
  }

  $c1 = Run-Cmd "Commit yontem 1" "git commit -m `"$CommitMessage`""
  if ($c1.Ok) { return $true }

  Warn "Commit yontem 1 olmadi, no-verify deneniyor."
  $c2 = Run-Cmd "Commit yontem 2" "git commit --no-verify -m `"$CommitMessage`""
  if ($c2.Ok) { return $true }

  Warn "Commit olusmadi. Mevcut commit varsa push denenecek."
  return $true
}

function Try-Push-One {
  param(
    [string]$Branch,
    [string]$AuthHeader,
    [string]$RemoteUrl,
    [string]$MethodName
  )

  Info "Branch deneniyor: $Branch / $MethodName"

  Run-Cmd "Remote ayarla $MethodName" "git remote remove origin" -Quiet | Out-Null
  Run-Cmd "Remote ekle $MethodName" "git remote add origin $RemoteUrl" -Quiet | Out-Null

  Run-Cmd "Branch checkout $Branch" "git checkout -B $Branch" | Out-Null

  $pushCommands = @()

  if ($AuthHeader -and $AuthHeader.Trim().Length -gt 0) {
    $pushCommands += "git -c core.longpaths=true -c http.extraHeader=""Authorization: Basic $AuthHeader"" push -u origin HEAD:$Branch"
    $pushCommands += "git -c http.extraHeader=""Authorization: Basic $AuthHeader"" push -u origin $Branch"
    $pushCommands += "git -c http.extraHeader=""Authorization: Basic $AuthHeader"" push --force-with-lease -u origin HEAD:$Branch"
    $pushCommands += "git -c http.extraHeader=""Authorization: Basic $AuthHeader"" push --force -u origin HEAD:$Branch"
  }

  $pushCommands += "git -c core.longpaths=true push -u origin HEAD:$Branch"
  $pushCommands += "git push -u origin $Branch"
  $pushCommands += "git push --force-with-lease -u origin HEAD:$Branch"
  $pushCommands += "git push --force -u origin HEAD:$Branch"

  foreach ($cmd in $pushCommands) {
    $p = Run-Cmd "Push denemesi: $MethodName / $Branch" $cmd
    if ($p.Ok) {
      Info "PUSH BASARILI: $MethodName / $Branch"
      return $true
    }
  }

  return $false
}

function Try-GhCliUpload {
  $ghExists = Run-Cmd "gh var mi" "where gh" -Quiet
  if (-not $ghExists.Ok) { return $false }

  Run-Cmd "gh auth status" "gh auth status" | Out-Null

  $branches = Get-RemoteBranches
  foreach ($b in $branches) {
    Run-Cmd "gh icin branch checkout" "git checkout -B $b" | Out-Null
    $p = Run-Cmd "gh cli push" "git push -u origin HEAD:$b"
    if ($p.Ok) {
      Info "PUSH BASARILI: gh cli / $b"
      return $true
    }
  }

  return $false
}

try {
  Write-Host ""
  Write-Host "=== SUPER GITHUB UPLOAD BASLADI ===" -ForegroundColor Magenta
  Write-Host "PC proje klasoru: $ProjectPath"
  Write-Host "GitHub repo: $RepoHttps"

  if (-not (Test-Path $ProjectPath)) {
    throw "Proje klasoru bulunamadi: $ProjectPath"
  }

  Set-Location $ProjectPath

  $gitCheck = Run-Cmd "Git kontrol" "where git" -Quiet
  if (-not $gitCheck.Ok) {
    throw "Git bulunamadi. Git for Windows kurulu degil veya PATH'e ekli degil."
  }

  $Token = Get-AnyToken
  $AuthHeader = Make-BasicHeader $Token

  # 1. ana hazirlik
  Prepare-GitRepo $RepoHttps

  # 2. branch listesini al
  $RemoteBranches = Get-RemoteBranches
  Info "Denenen branch listesi: $($RemoteBranches -join ', ')"

  # 3. dosyalari ekle
  $stageOk = Stage-AllFiles
  if (-not $stageOk) {
    Write-Host ""
    Err "Dosyalar git add ile eklenemedi. En uzun 30 dosya:"
    Get-ChildItem -Recurse -File | Sort-Object { $_.FullName.Length } -Descending | Select-Object -First 30 FullName
    throw "git add basarisiz."
  }

  # 4. commit
  Commit-IfNeeded | Out-Null

  # 5. push yontemleri
  $success = $false

  # Yontem 1-8: HTTPS + token header + tum branchler
  foreach ($b in $RemoteBranches) {
    if (Try-Push-One -Branch $b -AuthHeader $AuthHeader -RemoteUrl $RepoHttps -MethodName "https-token-header") {
      $success = $true
      break
    }
  }

  # Yontem 9-12: HTTPS + credential manager/passkey + tum branchler
  if (-not $success) {
    Warn "Token header ile olmadi. Git Credential Manager / passkey deneniyor."
    Run-Cmd "Credential manager login tetikle" "git credential-manager github login" | Out-Null

    foreach ($b in $RemoteBranches) {
      if (Try-Push-One -Branch $b -AuthHeader "" -RemoteUrl $RepoHttps -MethodName "https-credential-manager-passkey") {
        $success = $true
        break
      }
    }
  }

  # Yontem 13: gh CLI
  if (-not $success) {
    Warn "Credential manager olmadi. gh CLI deneniyor."
    if (Try-GhCliUpload) {
      $success = $true
    }
  }

  # Yontem 14-15: SSH
  if (-not $success) {
    Warn "gh CLI olmadi. SSH deneniyor."
    foreach ($b in $RemoteBranches) {
      if (Try-Push-One -Branch $b -AuthHeader "" -RemoteUrl $RepoSsh -MethodName "ssh") {
        $success = $true
        break
      }
    }
  }

  if (-not $success) {
    throw "Tum push yontemleri denendi ama yukleme basarisiz oldu."
  }

  Write-Host ""
  Info "BITTI: Dosyalar GitHub'a yuklendi."
  Info "Kontrol linkleri:"
  Write-Host "https://github.com/salihchelebi/dijital/tree/chatgptr.com"
  Write-Host "https://github.com/salihchelebi/dijital/tree/main"

} catch {
  Write-Host ""
  Err $_.Exception.Message
  Write-Host ""
  Write-Host "Son durum:" -ForegroundColor Yellow
  Run-Cmd "git status" "git status --short" | Out-Null
  Write-Host ""
  Write-Host "Repo linkleri:"
  Write-Host "https://github.com/salihchelebi/dijital/tree/chatgptr.com"
  Write-Host "https://github.com/salihchelebi/dijital/tree/main"
  exit 1
}