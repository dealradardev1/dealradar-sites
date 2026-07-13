// CTA設定（中小企業セキュリティ対策度診断）。ASP承認後にurlを差し替える。
// url未設定のCTAは非表示。pr: trueは「PR」表記が付く。診断結果は報酬の影響を受けない。
window.CTA_CONFIG = {
  common: [
    { id: "cta_ai_shindan", label: "あわせて: 無料AI活用診断", url: "https://dealradardev1.github.io/dealradar-sites/", pr: false, primary: false },
    { id: "cta_rediagnosis", label: "もう一度診断する", url: "#retry", pr: false, primary: false },
  ],
  byType: {
    ready: [
      { id: "cta_mfa_r", label: "次の一手: 多要素認証対応のセキュリティ製品を見る", url: "", pr: true, primary: true },
      { id: "cta_localai_r", label: "機密を外に出さないローカルAIパック(4,980円)", url: "", pr: false, primary: false },
    ],
    partial: [
      { id: "cta_av_p", label: "弱点をカバー: 総合セキュリティソフトを比較する", url: "", pr: true, primary: true },
      { id: "cta_localai_p", label: "機密を外に出さないローカルAIパック(4,980円)", url: "", pr: false, primary: false },
    ],
    risk: [
      { id: "cta_av_k", label: "まず1台から: 基本のセキュリティソフトを見る", url: "", pr: true, primary: true },
    ],
  },
};
