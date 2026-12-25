const copyButton = document.querySelector("[data-copy-email]");
const feedback = document.querySelector("[data-copy-feedback]");
const emailAddress = "talhaarif554@gmail.com";

export function initContact() {
  copyButton?.addEventListener("click", async () => {
    if (!navigator.clipboard?.writeText || !feedback) {
      if (feedback) {
        feedback.textContent = "Clipboard unavailable. Use the email link instead.";
      }
      return;
    }

    try {
      await navigator.clipboard.writeText(emailAddress);
      feedback.textContent = "Email address copied.";
    } catch {
      feedback.textContent = "Could not copy. Use the email link instead.";
    }
  });
}
