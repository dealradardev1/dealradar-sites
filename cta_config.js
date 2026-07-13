// CTA設定（ASP承認後にurlを差し替えるだけで運用できる）
// url が空のCTAは表示されません。pr: true のCTAには「PR」表記が付きます（景品表示法対応）。
// 注意: 診断の判定ロジックは本設定と独立しており、報酬によって診断結果を変えることはありません。
window.CTA_CONFIG = {
  // 全タイプ共通で最後に表示
  common: [
    { id: "cta_rediagnosis", label: "もう一度診断する", url: "#retry", pr: false, primary: false },
  ],
  byType: {
    quick_win: [
      // 例: freeeアフィリエイト(A8.net/もしも)承認後、成果地点付きURLへ差し替える
      { id: "cta_ai_tools", label: "まず試すAIツールの始め方ガイドを見る", url: "", pr: true, primary: true },
      { id: "cta_30day_plan", label: "AI導入30日プラン（2,980円）を見る", url: "", pr: false, primary: false },
    ],
    automation: [
      { id: "cta_accounting_saas", label: "会計・請求の自動化サービスを見る", url: "", pr: true, primary: true },
      { id: "cta_gas_template", label: "見積書・請求書 自動化テンプレ（2,980円）を見る", url: "", pr: false, primary: false },
    ],
    guarded: [
      { id: "cta_security_guide", label: "AI利用ルールの作り方ガイドを見る", url: "", pr: false, primary: true },
      { id: "cta_30day_plan_g", label: "AI導入30日プラン（2,980円）を見る", url: "", pr: false, primary: false },
    ],
  },
};
