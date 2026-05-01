const analyzeBtn = document.getElementById("analyzeBtn");
const campaignCopy = document.getElementById("campaignCopy");
const contentType = document.getElementById("contentType");
const report = document.getElementById("report");
const validationMessage = document.getElementById("validationMessage");

const overallScore = document.getElementById("overallScore");
const reportMeta = document.getElementById("reportMeta");
const ctaFeedback = document.getElementById("ctaFeedback");
const headlineFeedback = document.getElementById("headlineFeedback");
const audienceFeedback = document.getElementById("audienceFeedback");
const proofFeedback = document.getElementById("proofFeedback");
const localizationFeedback = document.getElementById("localizationFeedback");
const conversionFeedback = document.getElementById("conversionFeedback");

function createMockReport(type, copyText) {
  const copyLength = copyText.length;
  const lowercaseCopy = copyText.toLowerCase();

  const base = {
    EDM: 81,
    "Landing page": 84,
    "WeChat article": 79,
    "LinkedIn post": 77,
  };

  const lengthBonus = copyLength > 350 ? 4 : copyLength > 140 ? 2 : -3;
  const ctaBonus = /book|demo|register|contact|download|get started/.test(lowercaseCopy) ? 4 : -2;
  const score = Math.max(60, Math.min(98, base[type] + lengthBonus + ctaBonus));

  return {
    score,
    cta: ctaBonus > 0
      ? "CTA is clear and action-oriented. Add urgency (deadline or limited spots) to increase response rates."
      : "CTA is not explicit enough. Add a direct action phrase such as 'Book a demo' or 'Download guide'.",
    headline:
      type === "EDM"
        ? "Subject line is understandable. Improve open potential by highlighting a specific business outcome."
        : "Headline is clear. Consider reducing it to one strong promise with a measurable result.",
    audience:
      "The message is broadly relevant for B2B marketers. Improve fit by tailoring one line to decision-makers and one to practitioners.",
    proof: /%|case study|customers|roi|results|benchmark/.test(lowercaseCopy)
      ? "Good start on proof points. Add one precise metric tied to the CTA for stronger credibility."
      : "Add a concrete proof point such as ROI, conversion lift, or customer result to increase trust.",
    localization:
      type === "WeChat article"
        ? "Channel fit is strong for WeChat. Validate localized terminology and punctuation conventions before publishing."
        : "Language is globally understandable. Adapt region-specific examples and idioms for local markets.",
    conversion:
      "Test a shorter first paragraph, move the CTA above the fold, and add social proof adjacent to the CTA.",
  };
}

function showValidation(message) {
  validationMessage.textContent = message;
  validationMessage.classList.remove("hidden");
}

function hideValidation() {
  validationMessage.textContent = "";
  validationMessage.classList.add("hidden");
}

analyzeBtn.addEventListener("click", () => {
  const copy = campaignCopy.value.trim();
  const type = contentType.value;

  if (copy.length < 30) {
    report.classList.add("hidden");
    showValidation("Please paste at least 30 characters so the mock QA can generate meaningful feedback.");
    return;
  }

  hideValidation();
  analyzeBtn.disabled = true;
  analyzeBtn.textContent = "Analyzing...";

  window.setTimeout(() => {
    const mock = createMockReport(type, copy);

    overallScore.textContent = `${mock.score}/100`;
    reportMeta.textContent = `${type} • ${copy.length} characters analyzed`;
    ctaFeedback.textContent = mock.cta;
    headlineFeedback.textContent = mock.headline;
    audienceFeedback.textContent = mock.audience;
    proofFeedback.textContent = mock.proof;
    localizationFeedback.textContent = mock.localization;
    conversionFeedback.textContent = mock.conversion;

    report.classList.remove("hidden");
    report.scrollIntoView({ behavior: "smooth", block: "start" });

    analyzeBtn.disabled = false;
    analyzeBtn.textContent = "Analyze campaign";
  }, 450);
});
