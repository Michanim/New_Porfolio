@echo off
echo.
echo ============================================
echo   PORTFOLIO — PUSH TO GITHUB
echo ============================================
echo.

REM Ask for GitHub repo URL
set /p REPO_URL="Paste your GitHub repository URL (e.g. https://github.com/yourname/portfolio.git): "

REM Ask for GitHub username
set /p GIT_USER="Enter your GitHub username: "

REM Ask for name
set /p GIT_NAME="Enter your full name (for git config): "

REM Ask for email
set /p GIT_EMAIL="Enter your GitHub email: "

echo.
echo Setting up your git identity...
git config user.name "%GIT_NAME%"
git config user.email "%GIT_EMAIL%"

echo.
echo Connecting to GitHub...
git remote add origin %REPO_URL%

echo.
echo Pushing to GitHub...
echo When prompted for password, paste your GitHub Personal Access Token (NOT your password)
echo.
git push -u origin main

echo.
echo ============================================
if %ERRORLEVEL% == 0 (
    echo   SUCCESS! Your code is on GitHub.
    echo   Now go to vercel.com to deploy!
) else (
    echo   Something went wrong. See error above.
)
echo ============================================
echo.
pause
