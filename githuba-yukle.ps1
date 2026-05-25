$ProjectPath = "C:\Users\salih\Desktop\replit2\dijital-pazaryeri-kodlanmis-faz1"
$RepoUrl = "https://github.com/salihchelebi/dijital.git"
$BranchName = "chatgptr.com"

cd $ProjectPath

Write-Host "PROJE KLASORU: $ProjectPath"
Write-Host "GITHUB REPO: $RepoUrl"

cmd /c "git config --global core.longpaths true"
cmd /c "git config --global core.autocrlf false"
cmd /c "git config --global user.name salihchelebi"
cmd /c "git config --global user.email salihchelebi@gmail.com"

cmd /c "git init"
cmd /c "git checkout -B $BranchName"

cmd /c "git remote remove origin"
cmd /c "git remote add origin $RepoUrl"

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

cmd /c "git -c core.longpaths=true add -A"

cmd /c "git status --short"

cmd /c "git commit -m ""Dijital pazaryeri dosyalari yuklendi"""

cmd /c "git -c core.longpaths=true push -u origin $BranchName"

Write-Host "BITTI. GitHub repo kontrol et:"
Write-Host "https://github.com/salihchelebi/dijital/tree/$BranchName"