export function openQuoteCalculator() {
    openQuoteWithPreset({});
}

export function openQuoteWithPreset(preset: {
    budget?: number;
    fuel?: "electric" | "hybrid" | "standard" | "ute";
    price?: string;
    model?: string;
    compare?: boolean;
    interest?: "current" | "advice" | "employer";
}) {
    if (document.getElementById("quote-calculator")) return;

    const dialog = document.createElement("dialog");
    dialog.id = "quote-calculator";
    dialog.setAttribute("aria-label", "Get a Bright Quote");
    const frame = document.createElement("iframe");
    frame.title = "Novated lease calculator and quote form";
    const query = new URLSearchParams(window.location.search);
    const url = new URL("/quote-calculator/index.html", window.location.origin);
    for (const [key, value] of Object.entries(preset)) url.searchParams.set(key, String(value));
    for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]) {
        const value = query.get(key);
        if (value) url.searchParams.set(key, value.slice(0, 200));
    }
    const budgets = document.querySelector<HTMLElement>("[data-quote-budgets]")?.dataset.quoteBudgets;
    if (budgets) frame.dataset.budgets = budgets;
    const settings = document.querySelector<HTMLElement>("[data-comparison]")?.dataset.comparison;
    if (settings) frame.dataset.comparison = settings;
    frame.src = url.href;
    dialog.append(frame);
    document.body.append(dialog);
    dialog.addEventListener("close", () => dialog.remove(), { once: true });
    dialog.addEventListener("click", event => {
        if (event.target === dialog && dialog.dispatchEvent(new Event("cancel", { cancelable: true }))) {
            dialog.close();
        }
    });
    dialog.showModal();
}
