# GitHubに保存する手順

このプロジェクトをGitHubに保存（アップロード）するための具体的な手順です。

## 前半：準備

1. **GitHubアカウントの作成**: [GitHub](https://github.com/) でアカウントをお持ちでない場合は作成してください。
2. **Gitのインストール**: パソコンにGitがインストールされている必要があります。
   - ターミナルで `git --version` と入力して、バージョンが表示されればOKです。

## 後半：コマンド操作

以下の手順をターミナル（コマンドプロンプトやPowerShell）で順番に実行してください。

### 1. Gitの初期化

プロジェクトのルートフォルダ（`stats-app`）で以下を実行します。

```bash
git init
```

### 2. 保存するファイルの選択

すべてのファイルを準備状態にします。

```bash
git add .
```

### 3. コミット（記録）の作成

現在の状態にメッセージを付けて記録します。

```bash
git commit -m "Initial commit: Statistics Study Support App completed"
```

### 4. GitHubでリポジトリを作成

1. GitHubにログインし、右上の「＋」アイコンから「**New repository**」を選択します。
2. **Repository name** に `stats-study-app` などを入力します。
3. 他の設定はそのままで「**Create repository**」をクリックします。

### 5. GitHubとパソコンを紐付ける

GitHubのリポジトリ作成後に表示されるコード（`git remote add origin...`）をコピーして貼り付けます。
例：

```bash
git remote add origin https://github.com/あなたの名/stats-study-app.git
git branch -M main
git push -u origin main
```

---

## 注意：.gitignore について

私が作成した `.gitignore` ファイルにより、`node_modules` などの巨大なフォルダや一時ファイルは自動的に除外されます。これにより、GitHubには必要なソースコードだけが軽量に保存されます。

公開後、コードを更新した場合は以下の3ステップを繰り返すだけです：

1. `git add .`
2. `git commit -m "変更内容のメモ"`
3. `git push`
