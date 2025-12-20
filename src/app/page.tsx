import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-background text-foreground">
      <div className="max-w-2xl w-full space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            統計検定2級 勉強サポート
          </h1>
          <p className="text-muted-foreground text-lg">
            クールに、効率的に。合格への最短ルート。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="hover:border-primary/50 transition-colors cursor-pointer group">
            <CardHeader>
              <CardTitle className="group-hover:text-primary transition-colors">演習モード</CardTitle>
              <CardDescription>分野を選択して問題を解く</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href="/quiz">スタート</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:border-primary/50 transition-colors cursor-pointer group">
            <CardHeader>
              <CardTitle className="group-hover:text-primary transition-colors">模擬試験</CardTitle>
              <CardDescription>本番形式で実力を試す</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="secondary" className="w-full">
                <Link href="/exam">試験開始</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:border-primary/50 transition-colors cursor-pointer group">
            <CardHeader>
              <CardTitle className="group-hover:text-primary transition-colors">苦手分析</CardTitle>
              <CardDescription>学習履歴から弱点を把握</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="outline" className="w-full">
                <Link href="/dashboard">データを見る</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:border-primary/50 transition-colors cursor-pointer group">
            <CardHeader>
              <CardTitle className="group-hover:text-primary transition-colors">重要公式・用語集</CardTitle>
              <CardDescription>必須知識の確認・検索</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="outline" className="w-full">
                <Link href="/glossary">用語集を見る</Link>
              </Button>
            </CardContent>
          </Card>


        </div>

        <footer className="text-center text-sm text-muted-foreground pt-8">
          <p>&copy; 2024 Statistics Study Support App</p>
          <p className="text-xs mt-1">Local Data Storage Only</p>
        </footer>
      </div>
    </main>
  );
}
