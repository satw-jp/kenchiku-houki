import Link from "next/link";
import { questions } from "@/data/quiz";
import { articles } from "@/data/law";

export default function Home() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">建築法規学習アプリ</h1>
        <p className="text-gray-500 text-sm">建築基準法・施行令・関連法規の学習とクイズ</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link
          href="/law"
          className="group bg-white rounded-xl border border-gray-200 p-6 hover:border-blue-300 hover:shadow-sm transition-all"
        >
          <div className="text-2xl mb-3">📖</div>
          <h2 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-blue-700">
            条文ブラウザ
          </h2>
          <p className="text-sm text-gray-500 mb-3">
            建築基準法・施行令の条文を章別・タグ別に閲覧。関連条文へのリンクつき。
          </p>
          <span className="text-xs text-gray-400">{articles.length}件の条文を収録</span>
        </Link>

        <Link
          href="/quiz"
          className="group bg-white rounded-xl border border-gray-200 p-6 hover:border-green-300 hover:shadow-sm transition-all"
        >
          <div className="text-2xl mb-3">✏️</div>
          <h2 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-green-700">
            クイズ
          </h2>
          <p className="text-sm text-gray-500 mb-3">
            一級建築士試験レベルの四択問題。分野別・難易度別に出題。解説と関連条文つき。
          </p>
          <span className="text-xs text-gray-400">{questions.length}問収録</span>
        </Link>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm text-amber-800">
        <strong>免責事項：</strong>
        本アプリの条文は学習目的で要約・編集しています。実務・法的判断には必ず e-Gov 法令検索等で原文をご確認ください。
      </div>
    </div>
  );
}
