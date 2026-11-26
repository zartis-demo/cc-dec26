cd C:\Projects\OMP\cc-dec26

# main: the example code
git init -b main
git add .
git commit -m "Practice repository for the Claude Code workshop"
git remote add origin https://github.com/zartis-demo/cc-dec26.git
git push -u origin main

# solutions: the reference files for navigators
git switch -c solutions
Copy-Item ..\cc-dec26-solutions\CLAUDE.md, ..\cc-dec26-solutions\marketplace . -Recurse
Copy-Item ..\cc-dec26-solutions\dot-claude .claude -Recurse
git add .
git commit -m "Reference solutions for the workshop exercises"
git push -u origin solutions
git switch main

# tidy up
Remove-Item ..\cc-dec26-solutions, ..\cc-dec26.bundle -Recurse