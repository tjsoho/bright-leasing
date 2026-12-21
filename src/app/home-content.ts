import type { HomePageContent } from "./_config";

const blankReview = { name: "", quote: "", stars: "0", source: "Google review excerpt" };
function model(title: string, file: string, price: string, fuel: string) {
    return { title, image: "/images/home-preview/" + file, alt: title, price, fuel, enabled: "yes" };
}

export const numberFields = {
    price: [15000, 250000, 1], salary: [30000, 1000000, 1],
    leaseRate: [0, 40, 0.01], loanRate: [0, 40, 0.01], loanFee: [0, 10000, 1],
    monthlyFee: [0, 500, 1], term: [1, 5, 1], visibleCount: [1, 100, 1],
} as const;

// Both the homepage and the editor use the same defaults for records saved before the redesign.
export const homeDefaults = {
    header: { phone: "1300 988 938" },
    hero: {
        eyebrow: "",
        heading: "Novated Leasing for a Brighter Tomorrow",
        underline: "Brighter",
        description: "Explore a novated lease built around your salary, your car and your life.",
        button: "See my estimate", linkText: "How it works", linkUrl: "#how-it-works",
        image: "/images/hero-driver.png", alt: "Smiling driver in a white SUV by the coast",
    },
    budget: {
        heading: "What’s your car budget?",
        description: "Pick a price range to see your estimated take-home pay impact.",
        strip: "Read our customers’ stories", linkUrl: "#customer-reviews", stars: "5",
    },
    budget1: { title: "Budget", range: "$15k–$45k", button: "See estimate", price: "30000" },
    budget2: { title: "Mid-range", range: "$45k–$75k", button: "See estimate", price: "60000" },
    budget3: { title: "Premium", range: "$75k–$95k", button: "See estimate", price: "85000" },
    budget4: { title: "Luxury", range: "$95k+", button: "See estimate", price: "110000" },
    introduction: {
        heading: "What is novated leasing?", linkText: "Explore employee benefits", linkUrl: "/employees",
        image: "/images/home-preview/plants-in-boot.webp", alt: "Plants packed into the boot of a car",
    },
    vehicles: {
        heading: "Find your kind of bright.",
        description: "Choose a vehicle type for an estimate, or talk through your options with us.",
    },
    vehicle1: { title: "Electric vehicles", image: "/images/home-preview/white-tesla.png", alt: "White Tesla", button: "See my EV estimate", action: "electric" },
    vehicle2: { title: "Petrol & hybrid", image: "/images/home-preview/green-lexus.png", alt: "Green Lexus", button: "Compare running costs", action: "hybrid" },
    vehicle3: { title: "Already own a car?", image: "/images/home-preview/blue-prado.png", alt: "Blue Toyota Prado", button: "Explore my options", action: "current" },
    vehicle4: { title: "Not sure yet?", image: "/images/home-preview/cream-bmw.png", alt: "Cream BMW", button: "Talk to Bright", action: "advice" },
    benefits: { heading: "What’s in it for you?" },
    benefit1: { icon: "percent", title: "Income tax", description: "Paying eligible costs from your pre-tax salary may reduce your taxable income." },
    benefit2: { icon: "calendar", title: "One budget", description: "Plan for finance, registration, insurance and running costs with each pay." },
    benefit3: { icon: "receipt", title: "GST credits", description: "Your employer may be able to pass on GST credits on the lease and eligible running costs." },
    benefit4: { icon: "savings", title: "No Deposit Needed", description: "Keep your savings for what matters most while still getting the car you love." },
    comparison: {
        heading: "Lease or car loan?", description: "Compare the same car, kilometres and term. See your pay impact today and the final payment at the end.",
        button: "Compare my options", leaseLabel: "Novated lease", loanLabel: "Car loan",
        salary: "100000", term: "5", kilometres: "15000", leaseRate: "8", loanRate: "8", loanFee: "0", monthlyFee: "0",
        note: "Illustrative costs only. Check your employer’s policy and get written quotes before deciding.",
    },
    popup: {
        quickTitle: "What could your next car cost?", showLead: "Personalise my quote →",
        leadTitle: "Your brighter tomorrow starts here.",
        leadIntro: "Leave your details and a Bright Leasing consultant will be in touch to refine your estimate and explore your options.",
        leadSubmit: "Request my Bright Quote →", callButton: "Request a call →",
        currentTitle: "Leasing your current car", currentIntro: "Talk to a consultant about including your current vehicle in a novated lease.",
        adviceTitle: "Talk to Bright", adviceIntro: "Leave your details and a consultant will help you compare your options.",
        employerTitle: "Partner with Bright", employerIntro: "Tell us how to reach you to discuss novated leasing for your team.",
        success: "Thanks! Your enquiry has been received.",
    },
    deals: {
        personalised: "Personalised quote", weeklyLabel: "/ week*",
        assumptions: "Estimated weekly pay impact for a ${salary} salary, {term}-year lease, {kilometres} km/year and {leaseRate}% finance rate. Includes estimated running costs. Residual payable separately. EV estimates assume eligibility for the FBT exemption.",
        heading: "Popular cars, brighter prices.", description: "Choose a car to personalise your estimate.",
        button: "See my estimate", note: "Example budgets only. These are not dealer offers or advertised drive-away prices.",
    },
    deal1: model("Tesla Model Y", "tesla-model-y.png", "65000", "electric"),
    deal2: model("Toyota RAV4", "toyota-rav4.png", "50000", "hybrid"),
    deal3: model("BYD Sealion 7", "byd-sealion7.png", "60000", "electric"),
    deal4: model("BYD Shark 6", "byd-shark-6.png", "62000", "ute"),
    deal5: model("Geely EX2", "geely-ex2.png", "29000", "electric"),
    deal6: model("Audi Q7", "audi-q7.png", "125000", "standard"),
    process: { eyebrow: "How it works", heading: "Less paperwork. More open road." },
    step1: { title: "Tell us about you", description: "Choose a car or set a budget. Enter your salary and annual kilometres to see an estimate." },
    step2: { title: "Compare your quote", description: "We’ll walk you through running costs, potential savings and the residual payment at the end of your lease." },
    step3: { title: "Get ready to drive", description: "We’ll coordinate the paperwork with you and your employer and help arrange delivery of your car." },
    consultant: {
        eyebrow: "The Bright way", heading: "A real person in your corner.",
        description: "Your dedicated Bright Leasing consultant will explain your quote, answer your questions and help you work through the details with your employer.",
        image: "/images/home-preview/woman-at-laptop.jpg", alt: "Woman working at a laptop", button: "Talk to Bright",
    },
    employer: {
        linkText: "Explore employer benefits", linkUrl: "/employers",
        image: "/images/home-preview/sports-equipment.webp", alt: "Sports gear packed for the weekend",
    },
    reviews: {
        heading: "In our customers’ words.", linkText: "Find Bright Leasing on Google Maps",
        linkUrl: "https://www.google.com/maps/search/?api=1&query=Bright+Leasing+Sydney+Australia",
    },
    review1: { name: "Mark Jellison", quote: "Bright leasing truly puts the customer at the centre and you feel it.", source: "Google review excerpt", stars: "5" },
    review2: { name: "Jake F.", quote: "Jamie’s been a great help and made the process super simple.", source: "Google review excerpt", stars: "5" },
    review3: { name: "Shane Soar", quote: "Absolutely fantastic to deal with, nothing was a problem. Highly recommend!!", source: "Google review excerpt", stars: "5" },
    review4: { name: "Mena Elchagie", quote: "His knowledge, responsiveness, and genuine willingness to help made all the difference.", source: "Google review excerpt", stars: "5" },
    review5: { ...blankReview, name: "Peter Lakrindis", quote: "Highly recommend setting up your next novated lease with Jamie Bagala!", stars: "5" },
    review6: { ...blankReview, name: "Marie Philip", quote: "Exceptional service from start to finish!", stars: "5" },
    review7: { ...blankReview, name: "Anthony Pickrell", quote: "I have used Jamie Bagala as my novated leasing expert for the last 12 years with 3 different vehicles.", stars: "5" },
    review8: { ...blankReview, name: "Kevin Warman", quote: "Worked with Jamie a few times over the years always makes the process easy as possible…", stars: "5" },
    review9: { ...blankReview, name: "Michael Coates", quote: "Jamie made the whole experience stress free, quick to respond and easy to follow steps…", stars: "5" },
    review10: { ...blankReview },
    faq: { visibleCount: "5", more: "Show more FAQs", fewer: "Show fewer FAQs", linkText: "View All FAQs", linkUrl: "/faqs" },
    closing: { heading: "Ready for your brighter drive?", button: "See my estimate" },
};

export type HomeLayout = typeof homeDefaults;
export type HomeGroup = keyof HomeLayout;
export type StoredHomeLayout = { [K in HomeGroup]?: Partial<HomeLayout[K]> };

export function validHomeLink(value: string) {
    return /^(?:\/(?![\/\\])|#[\w-]|https?:\/\/[^/\s]|tel:\+?\d|mailto:[^\s@]+@)/i.test(value)
        && !/[\s\\]/.test(value);
}

export function getHomeLayout(content: HomePageContent): HomeLayout {
    const layout = structuredClone(homeDefaults);
    for (const group of Object.keys(layout) as HomeGroup[]) {
        const defaults: Record<string, string> = layout[group];
        const saved: Record<string, string | undefined> = content.homeLayout?.[group] ?? {};
        for (const field of Object.keys(defaults)) {
            const value = saved[field];
            if (typeof value !== "string") continue;
            if (!value.trim() && !["underline", "eyebrow", "alt", "name", "quote"].includes(field)) continue;
            if (field === "linkUrl" && !validHomeLink(value)) continue;
            if (field === "stars" && !/^[0-5]$/.test(value)) continue;
            if (Object.hasOwn(numberFields, field)) {
                const [min, max, step] = numberFields[field as keyof typeof numberFields];
                const n = Number(value);
                if (!Number.isFinite(n) || n < min || n > max || (step === 1 && !Number.isInteger(n))) continue;
            }
            if (field === "kilometres" && !["10000","15000","20000","25000","30000"].includes(value)) continue;
            defaults[field] = value;
        }
    }
    return layout;
}

export const reviewKeys = ["review1","review2","review3","review4","review5","review6","review7","review8","review9","review10"] as const;
export const dealKeys = ["deal1","deal2","deal3","deal4","deal5","deal6"] as const;

// Seed once. After the first save respect edits, reordering and deletions.
export function withExpandedFaqs(content: HomePageContent): HomePageContent {
    if (content.homeFaqsExpanded) return content;
    const existing = content.additionalSection7Faqs ?? [];
    const additions = [
        ["What happens if I change jobs?", "Contact us before your last pay. We can check whether your new employer can take over the arrangement. You may need to make payments yourself in the meantime."],
        ["Can I lease a used car?", "Some lenders accept used cars. Tell us the age, kilometres and price so we can check the vehicle and term with the lender."],
        ["Who owns the car during the lease?", "The financier generally owns the car during the lease. Check your contract for the conditions that apply if you want to buy it at the end."],
        ["What happens at the end of my lease?", "Your quote lists a residual payment. Ask about paying it to keep the car, refinancing subject to approval, or selling the car and settling the balance. You may have to cover a shortfall."],
        ["Is there a minimum salary?", "Requirements vary by lender and employer. Your income, expenses and the cost of the car all affect affordability. The calculator’s input limits are not eligibility rules."],
        ["What if my employer doesn’t offer novated leasing?", "Your employer needs to participate. We can explain the payroll arrangements to your HR team and check whether they are willing to take part."],
        ["Can I use my existing car?", "Ask us about a sale and leaseback. We’ll check the car’s age, value, existing finance and lender requirements before discussing next steps."],
    ].map(([question,answer], i) => ({ id: "bright-faq-" + i, question, answer, questionBold: false, answerBold: false }))
        .filter(item => !existing.some(old => old.question.trim().toLowerCase() === item.question.toLowerCase()));
    return { ...content, homeFaqsExpanded: true, additionalSection7Faqs: [...existing, ...additions] };
}
