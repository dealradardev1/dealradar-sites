// CTA設定（インボイス・電帳法診断）。ASP承認後にurlを差し替える。
// url未設定のCTAは非表示。pr: trueは「PR」表記が付く。診断結果は報酬の影響を受けない。
window.CTA_CONFIG = {
  common: [
    { id: "cta_ai_shindan", label: "あわせて: 無料AI活用診断を受ける", url: "https://dealradardev1.github.io/dealradar-sites/", pr: false, primary: false },
    { id: "cta_rediagnosis", label: "もう一度診断する", url: "#retry", pr: false, primary: false },
  ],
  byType: {
    ready: [
      { id: "cta_cloud_kaikei_r", label: "経理の時短: クラウド会計を無料で試す", url: "", pr: true, primary: true },
      { id: "cta_gas_template_r", label: "見積書・請求書 自動化テンプレ（2,980円）", url: "", pr: false, primary: false },
    ],
    partial: [
      { id: "cta_cloud_kaikei_p", label: "未対応箇所をカバー: インボイス対応の会計ソフトを見る", url: "", pr: true, primary: true },
    ],
    risk: [
      { id: "cta_cloud_kaikei_k", label: "まとめて対応: インボイス・電帳法対応の会計ソフトを見る", url: "", pr: true, primary: true },
    ],
  },
};
