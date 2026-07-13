// CTA設定（AI導入コスト診断）。URL未設定のCTAは非表示。
// 自社商品のため pr:false。urlは公開時に差し替えるプレースホルダ。
window.CTA_CONFIG = {
  common: [
    { id: "cta_rediagnosis", label: "もう一度診断する", url: "#retry", pr: false, primary: false },
  ],
  byType: {
    free: [
      { id: "cta_30day_f", label: "AI導入30日プラン(2,980円)を見る", url: "", pr: false, primary: true },
      { id: "cta_shindan_f", label: "あわせて: AI活用診断", url: "https://dealradardev1.github.io/dealradar-sites/", pr: false, primary: false },
    ],
    cloud: [
      { id: "cta_30day_c", label: "AI導入30日プラン(2,980円)を見る", url: "", pr: false, primary: true },
      { id: "cta_udemy_c", label: "動画で学ぶ: Udemy講座(クーポン)", url: "", pr: false, primary: false },
    ],
    local: [
      { id: "cta_localpack_l", label: "ローカルAI導入パック(4,980円)を見る", url: "", pr: false, primary: true },
      { id: "cta_booth_l", label: "技術者向け: 導入本(BOOTH)", url: "", pr: false, primary: false },
    ],
  },
};
