/* ************************************************************
                        NOTES
************************************************************ */
// Homepage editor in reading order. Keep the original stored content alongside the redesign.
"use client";

/* ************************************************************
                        IMPORTS
************************************************************ */
import { useState } from "react";
import { SaveBanner } from "../core/save-banner";
import type { AdditionalFAQ, HomePageContent, HomePageProps } from "@/app/_config";
import { withExpandedFaqs, dealKeys, reviewKeys, getHomeLayout, validHomeLink, type HomeGroup } from "@/app/home-content";
import useUpdatePage from "@/utils/hooks/useUpdatePage";
import HomeFields from "./home-fields";

/* ************************************************************
                        INTERFACES
************************************************************ */
type Section = [string, ...HomeGroup[]];
type LegacyText = "headerButtonText" | "section2paragraph" | "section5title" | "section5description" | "section5buttonText" | "section7title";

/* ************************************************************
                        COMPONENTS
************************************************************ */
const sections: Section[] = [
    ["Header", "header"],
    ["Hero", "hero"],
    ["Budget cards and review strip", "budget", "budget1", "budget2", "budget3", "budget4"],
    ["Featured vehicles", "deals", ...dealKeys],
    ["What is novated leasing?", "introduction"],
    ["Four benefits", "benefits", "benefit1", "benefit2", "benefit3", "benefit4"],
    ["Calculator and comparison settings", "comparison"],
    ["How it works", "process", "step1", "step2", "step3"],
    ["Vehicle choices", "vehicles", "vehicle1", "vehicle2", "vehicle3", "vehicle4"],
    ["Consultant", "consultant"],
    ["Employer benefits", "employer"],
    ["Customer reviews", "reviews", ...reviewKeys],
    ["Frequently asked questions", "faq"],
    ["Final call to action", "closing"],
    ["Calculator and enquiry popup text", "popup"],
];

export default function HomeAdminInputs(props: HomePageProps) {
    /* ************************************************************
                            HOOKS
    ************************************************************ */
    const [content, setContent] = useState(() => withExpandedFaqs(props.content));
    const [layout, setLayout] = useState(() => getHomeLayout(props.content));
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
    const [message, setMessage] = useState("");
    const { isSaving, updatePage } = useUpdatePage<HomePageContent>("home");

    /* ************************************************************
                            FUNCTIONS
    ************************************************************ */
    function resetStatus() {
        setStatus("idle");
        setMessage("");
    }

    function editGroup(group: HomeGroup, key: string, value: string) {
        resetStatus();
        setLayout(previous => ({ ...previous, [group]: { ...previous[group], [key]: value } }));
    }

    function editContent(patch: Partial<HomePageContent>) {
        resetStatus();
        setContent(previous => ({ ...previous, ...patch }));
    }

    async function save() {
        const editor = document.getElementById("homepage-editor");
        const inputs = editor?.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea") ?? [];
        for (const input of Array.from(inputs)) {
            const value = input.value.trim();
            const invalidLink = input.id.endsWith("-linkUrl") && !validHomeLink(input.value);
            const invalidPhone = input.type === "tel" && (!/^\+?[\d ()-]+$/.test(value) || !/\d/.test(value));
            input.setCustomValidity(invalidLink ? "Use a /path, #section, https://, mailto: or tel: link."
                : invalidPhone ? "Enter a phone number." : input.required && !value ? "Enter a value." : "");
            if (!input.checkValidity()) {
                const section = input.closest("details");
                if (section) section.open = true;
                input.focus();
                input.reportValidity();
                return;
            }
        }
        try {
            await updatePage({ ...props, content: { ...content, homeLayout: layout } });
            setStatus("success");
            setMessage("Homepage saved.");
        } catch {
            setStatus("error");
            setMessage("Unable to save the homepage. Your edits are still here. Please try again.");
        }
    }

    function existingField(key: LegacyText, label: string) {
        return <label className="block">{label}
            <textarea className="mt-1 w-full rounded-lg border p-3" required rows={key.endsWith("description") || key.endsWith("paragraph") ? 4 : 1}
                value={content[key] ?? ""} onChange={event => editContent({ [key]: event.target.value })} />
        </label>;
    }

    const additional = content.additionalSection7Faqs ?? [];
    const fixed = ([1,2,3,4] as const).map(n => ({
        id: String(n), question: content[`section7faq${n}question`], answer: content[`section7faq${n}answer`],
        questionBold: content[`section7faq${n}questionBold`], answerBold: content[`section7faq${n}answerBold`],
    }));

    function editFaq(index: number, patch: Partial<AdditionalFAQ>) {
        if (index < fixed.length) {
            editContent(Object.fromEntries(Object.entries(patch).map(([key, value]) => [`section7faq${index+1}${key}`, value])));
        } else {
            editContent({ additionalSection7Faqs: additional.map((item, i) => i === index - fixed.length ? { ...item, ...patch } : item) });
        }
    }

    /* ************************************************************
                            RENDER
    ************************************************************ */
    return (
        <div>
            {/********************** Save controls and feedback ************************/}
            <SaveBanner pageTitle="Home Page" onSave={save} isSaving={isSaving} saveStatus={status} />
            <fieldset id="homepage-editor" disabled={isSaving} className="mx-auto max-w-5xl space-y-4 px-4 py-6 text-sm text-brand-black">
                <legend className="sr-only">Homepage content</legend>
                {process.env.NODE_ENV === "development" && <div className="rounded-xl bg-brand-cream p-4">
                    Local preview uses the configured Supabase database. Saving edits or uploading images here can affect the live site.
                </div>}
                <div role="status">{message}</div>
                {/********************** Sections in homepage order ************************/}
                {sections.map(([label, ...groups], index) => (
                    <details key={label} className="rounded-xl border border-brand-black/20 bg-white">
                        <summary className="cursor-pointer rounded-xl bg-brand-cream p-5 text-lg font-semibold">
                            {String(index+1).padStart(2, "0")} · {label}
                        </summary>
                        <div className="space-y-6 p-5">
                            {groups[0] === "header" && existingField("headerButtonText", "Quote button text")}
                            {groups[0] === "employer" && <>
                                {existingField("section5title", "Heading")}
                                {existingField("section5description", "Description")}
                                {existingField("section5buttonText", "Button text")}
                            </>}
                            {groups[0] === "introduction" && existingField("section2paragraph", "Description")}
                            {groups[0] === "reviews" && <p>Leave the customer name or excerpt blank to hide a review. Only use genuine customer feedback.</p>}
                            {groups[0] === "deals" && <p>Weekly costs are calculated from the car budget, vehicle type and comparison settings. Only feature prices you can substantiate.</p>}
                            {groups[0] === "comparison" && <p>These example inputs also apply to featured vehicles. Visitors can adjust them in the calculator. Rates are annual percentages.</p>}
                            {groups.map((group, i) => (
                                <fieldset className="space-y-3" key={group}>
                                    <legend className="mb-3 text-base font-semibold">{i ? group.replace(/(\d+)$/, " $1").replace(/^./, c => c.toUpperCase()) : label}</legend>
                                    <HomeFields group={group} values={layout[group]} change={(key, value) => editGroup(group, key, value)} />
                                </fieldset>
                            ))}
                            {/********************** Existing questions and additional FAQ entries ************************/}
                            {groups[0] === "faq" && <>
                                {existingField("section7title", "FAQ heading")}
                                <label><input type="checkbox" checked={!!content.section7titleBold} onChange={e => editContent({ section7titleBold: e.target.checked })} /> Bold heading</label>
                                {[...fixed, ...additional].map((faq, i) => (
                                    <fieldset key={faq.id} className="space-y-3 rounded-lg border p-4">
                                        <legend>FAQ {i+1}</legend>
                                        {(["question", "answer"] as const).map(key => (
                                            <div key={key}>
                                                <label className="block capitalize">{key}
                                                    <textarea className="mt-1 w-full rounded-lg border p-3" rows={key === "answer" ? 4 : 1}
                                                        value={faq[key] ?? ""} onChange={e => editFaq(i, { [key]: e.target.value })} />
                                                </label>
                                                <label><input type="checkbox" checked={!!faq[`${key}Bold`]}
                                                    onChange={e => editFaq(i, { [`${key}Bold`]: e.target.checked })} /> Bold {key}</label>
                                            </div>
                                        ))}
                                        {i >= fixed.length && <button type="button" className="underline" onClick={() =>
                                            editContent({ additionalSection7Faqs: additional.filter(entry => entry.id !== faq.id) })}>Remove FAQ {i+1}</button>}
                                    </fieldset>
                                ))}
                                <button type="button" className="rounded-full bg-brand-yellow px-5 py-3" onClick={() =>
                                    editContent({ additionalSection7Faqs: [...additional, { id: crypto.randomUUID(), question: "", answer: "", questionBold: false, answerBold: false }] })}>Add FAQ</button>
                            </>}
                        </div>
                    </details>
                ))}
            </fieldset>
        </div>
    );
}
