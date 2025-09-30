@echo off
echo ========================================
echo    プロダクションビルドとプレビュー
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

REM プロダクションビルドを実行
echo プロダクションビルドを実行しています...
echo.
npm run build
if %errorlevel% neq 0 (
    echo エラー: ビルドに失敗しました。
    pause
    exit /b 1
)

echo.
echo ビルドが完了しました！
echo.

REM プレビューサーバーを起動
echo プレビューサーバーを起動しています...
echo ブラウザで http://localhost:4173 を開いてください。
echo サーバーを停止するには Ctrl+C を押してください。
echo.
echo ========================================
echo.

npm run preview

REM エラーが発生した場合の処理
if %errorlevel% neq 0 (
    echo.
    echo エラー: プレビューサーバーの起動に失敗しました。
    echo エラーメッセージを確認してください。
    pause
)

