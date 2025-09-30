@echo off
echo ========================================
echo    Vite React サーバーを起動しています...
echo ========================================
echo.

REM 現在のディレクトリをプロジェクトルートに設定
cd /d "%~dp0"

REM Node.jsがインストールされているかチェック
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo エラー: Node.jsがインストールされていません。
    echo Node.jsをインストールしてから再実行してください。
    echo https://nodejs.org/ からダウンロードできます。
    pause
    exit /b 1
)

REM package.jsonが存在するかチェック
if not exist "package.json" (
    echo エラー: package.jsonが見つかりません。
    echo 正しいプロジェクトディレクトリで実行してください。
    pause
    exit /b 1
)

REM node_modulesが存在しない場合は依存関係をインストール
if not exist "node_modules" (
    echo 依存関係をインストールしています...
    echo.
    npm install
    if %errorlevel% neq 0 (
        echo エラー: 依存関係のインストールに失敗しました。
        pause
        exit /b 1
    )
    echo.
    echo 依存関係のインストールが完了しました。
    echo.
)

REM 開発サーバーを起動
echo 開発サーバーを起動しています...
echo ブラウザで http://localhost:5173 を開いてください。
echo サーバーを停止するには Ctrl+C を押してください。
echo.
echo ========================================
echo.

npm run dev

REM エラーが発生した場合の処理
if %errorlevel% neq 0 (
    echo.
    echo エラー: サーバーの起動に失敗しました。
    echo エラーメッセージを確認してください。
    pause
)

