@echo off
echo ========================================
echo    依存関係をインストールしています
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

REM 既存のnode_modulesを削除（オプション）
if exist "node_modules" (
    echo 既存のnode_modulesを削除しています...
    rmdir /s /q "node_modules"
    echo 削除完了。
    echo.
)

REM package-lock.jsonを削除（オプション）
if exist "package-lock.json" (
    echo package-lock.jsonを削除しています...
    del "package-lock.json"
    echo 削除完了。
    echo.
)

REM 依存関係をインストール
echo 依存関係をインストールしています...
echo これには数分かかる場合があります...
echo.
npm install

if %errorlevel% neq 0 (
    echo.
    echo エラー: 依存関係のインストールに失敗しました。
    echo ネットワーク接続を確認してください。
    pause
    exit /b 1
)

echo.
echo ========================================
echo    インストールが完了しました！
echo ========================================
echo.
echo 次に以下のコマンドを実行できます：
echo   - start-server.bat     : 開発サーバーを起動
echo   - build-and-preview.bat : プロダクションビルドとプレビュー
echo.
pause



