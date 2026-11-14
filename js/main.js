/**
 * Rescue Cat Game - Main JavaScript
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Menu Toggle
  const mobileToggle = document.getElementById("mobileToggle");
  const navLinks = document.getElementById("navLinks");

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      mobileToggle.setAttribute("aria-expanded", String(isOpen));
      mobileToggle.innerHTML = isOpen ? "✕" : "☰";
    });

    // Close menu when clicking outside or clicking any link
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        mobileToggle.setAttribute("aria-expanded", "false");
        mobileToggle.innerHTML = "☰";
      });
    });
  }

  // 2. FAQ Accordion Interaction
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const questionBtn = item.querySelector(".faq-question");
    if (!questionBtn) return;

    questionBtn.addEventListener("click", () => {
      const isExpanded = item.classList.contains("active");

      // Close all other items
      faqItems.forEach((other) => {
        if (other !== item) {
          other.classList.remove("active");
          const otherBtn = other.querySelector(".faq-question");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        }
      });

      // Toggle current
      item.classList.toggle("active", !isExpanded);
      questionBtn.setAttribute("aria-expanded", String(!isExpanded));
    });
  });

  // 3. Dynamic Current Year in Footer
  const yearSpan = document.getElementById("currentYear");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 4. Copy Privacy Policy URL button helper (if present)
  const copyPolicyBtn = document.getElementById("copyPolicyBtn");
  if (copyPolicyBtn) {
    copyPolicyBtn.addEventListener("click", async () => {
      try {
        const url = window.location.href;
        await navigator.clipboard.writeText(url);
        const originalText = copyPolicyBtn.innerHTML;
        copyPolicyBtn.innerHTML = "✓ URL Copied to Clipboard!";
        copyPolicyBtn.classList.add("btn-copied");
        setTimeout(() => {
          copyPolicyBtn.innerHTML = originalText;
          copyPolicyBtn.classList.remove("btn-copied");
        }, 2500);
      } catch (err) {
        console.warn("Unable to copy URL automatically:", err);
      }
    });
  }
});
