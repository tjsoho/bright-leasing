/* ************************************************************
                        NOTES
************************************************************ */
// Controlled text fields and image-library pickers shared by homepage sections.
"use client";

/* ************************************************************
                        IMPORTS
************************************************************ */
import { useImageLibrary } from "@/contexts/ImageLibraryContext";
import Image from "next/image";
import { numberFields, type HomeGroup } from "@/app/home-content";

/* ************************************************************
                        INTERFACES
************************************************************ */
interface HomeFieldsProps {
    group: HomeGroup;
    values: Record<string, string>;
    change: (key: string, value: string) => void;
}

/* ************************************************************
                        COMPONENTS
************************************************************ */
const labels: Record<string, string> = {
    icon: "Benefit icon", visibleCount: "Questions shown initially", more: "Expand button", fewer: "Collapse button",
    personalised: "When a weekly estimate is unavailable", weeklyLabel: "Text after the weekly price",
    assumptions: "Vehicle fine print (use {salary}, {term}, {kilometres} and {leaseRate} for live values)",
    quickTitle: "Calculator heading", showLead: "Personalise quote button", leadTitle: "Quote form heading",
    leadIntro: "Quote form introduction", leadSubmit: "Quote submit button", callButton: "Callback submit button",
    currentTitle: "Current car heading", currentIntro: "Current car introduction", adviceTitle: "General enquiry heading",
    adviceIntro: "General enquiry introduction", employerTitle: "Employer heading", employerIntro: "Employer introduction",
    success: "Confirmation after submission",
    salary: "Example annual salary ($)", term: "Term (years)", kilometres: "Annual kilometres",
    leaseRate: "Lease rate (%)", loanRate: "Loan rate (%)", monthlyFee: "Monthly loan fee ($)", loanFee: "Upfront loan fee ($)",
    note: "Additional disclosure", loanLabel: "Loan column label", leaseLabel: "Lease column label",
    fuel: "Vehicle type", enabled: "Show this vehicle", phone: "Phone number", eyebrow: "Small heading (optional)", heading: "Heading",
    underline: "Words to underline (match the heading exactly, or leave blank)",
    description: "Description", button: "Button text", linkText: "Link text",
    linkUrl: "Link destination", alt: "Image description (alt text)", strip: "Review strip text",
    title: "Title", range: "Price range label", price: "Starting car price ($)", name: "Customer name",
    quote: "Review excerpt", source: "Review source", stars: "Stars", action: "Open on click",
};

const options: Record<string, Record<string, string>> = {
    icon: { percent: "Percentage", calendar: "Calendar", receipt: "Receipt", savings: "Piggy bank" },
    enabled: { yes: "Yes", no: "No" },
    fuel: { electric: "Electric", standard: "Petrol / diesel", hybrid: "Hybrid / plug-in hybrid", ute: "Ute / 4WD" },
    kilometres: Object.fromEntries([10000,15000,20000,25000,30000].map(km => [km, km.toLocaleString("en-AU")])),
    action: { electric: "Electric estimate", hybrid: "Hybrid estimate", standard: "Petrol / diesel estimate",
    current: "Current car enquiry", advice: "General enquiry" },
};

export default function HomeFields({ group, values, change }: HomeFieldsProps) {
    /* ************************************************************
                            HOOKS
    ************************************************************ */
    const { openImageLibrary } = useImageLibrary();

    /* ************************************************************
                            RENDER
    ************************************************************ */
    return (
        <div className="grid gap-4 sm:grid-cols-2">
            {/********************** Content fields and photo selection ************************/}
            {Object.entries(values).map(([key, value]) => {
                const id = `home-${group}-${key}`;
                const limits = numberFields[key as keyof typeof numberFields];
                const multiline = ["description", "heading", "quote", "note", "assumptions"].includes(key) || key.endsWith("Intro");
                const field = { id, value, className: "mt-1 w-full rounded-lg border border-brand-black/20 bg-white p-3 text-base",
                    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => change(key, event.target.value) };
                if (key === "image") return (
                    <button type="button" key={key} className="text-left text-sm font-semibold"
                        onClick={() => openImageLibrary(url => change(key, url), "desktop")}>
                        <Image width={480} height={270} src={value} alt={values.alt || ""} className="mb-2 h-36 w-full rounded-xl bg-white object-contain" />
                        Choose image from library
                    </button>
                );
                return (
                    <label key={key} htmlFor={id} className={multiline ? "sm:col-span-2" : ""}>
                        {labels[key]}
                        {multiline ? <textarea {...field} required={key !== "quote"} rows={key === "heading" ? 2 : 3} />
                            : options[key] ? <select {...field}>{Object.entries(options[key]).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
                            : key === "stars" ? <select {...field}>{[0,1,2,3,4,5].map(n => <option key={n} value={n}>{n || "Hide stars"}</option>)}</select>
                            : limits ? <input {...field} required type="number" min={limits[0]} max={limits[1]} step={limits[2]} />
                            : <input {...field} type={key === "phone" ? "tel" : "text"} required={!["underline","alt","eyebrow","name"].includes(key)} />}
                        {key === "underline" && value && !values.heading.includes(value) &&
                            <small>These words don’t appear in the heading. No underline will show.</small>}
                    </label>
                );
            })}
        </div>
    );
}
