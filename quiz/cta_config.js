"use strict";

window.CTA_CONFIG = {
  byType: {
    quick_win: [
      {
        id: "cta_playbook",
        label: "Get the 30-Day AI Playbook ($19)",
        url: "",
        pr: false,
        primary: true
      },
      {
        id: "cta_invoice_saas",
        label: "Try invoicing software for free",
        url: "",
        pr: true,
        primary: false
      }
    ],
    automation: [
      {
        id: "cta_accounting",
        label: "Compare accounting software",
        url: "",
        pr: true,
        primary: true
      },
      {
        id: "cta_invoice_tpl",
        label: "Invoice templates for Google Sheets ($9)",
        url: "",
        pr: false,
        primary: false
      }
    ],
    guarded: [
      {
        id: "cta_secure",
        label: "Privacy-first AI options",
        url: "",
        pr: false,
        primary: true
      }
    ]
  },
  common: [
    {
      id: "cta_retry",
      label: "Retake the quiz",
      url: "#retry",
      pr: false,
      primary: false
    }
  ]
};
