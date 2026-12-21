function incomeTax(y){y=Math.max(0,y);let t=Math.max(0,Math.min(y,45000)-18200)*.15+Math.max(0,Math.min(y,135000)-45000)*.30+Math.max(0,Math.min(y,190000)-135000)*.37+Math.max(0,y-190000)*.45;let lito=y<=37500?700:y<=45000?700-(y-37500)*.05:y<=66667?325-(y-45000)*.015:0;return Math.max(0,t-Math.max(0,lito));}
function rental(p,b,rate,n,d){let r=rate/1200,k=n-d;return r===0?(p-b)/k:(p*(1+r)**d-b/(1+r)**k)*r/(1-(1+r)**(-k));}
function brightEstimate(j){const m=j.model,price=+j.price,n=j.term*12,cycles={Weekly:52,Fortnightly:26,Monthly:12}[j.pay],pct={1:.6563,2:.5625,3:.4688,4:.375,5:.2813}[j.term];const principal=price-m.acqGST,resGross=m.resBase*pct,resEx=resGross/1.1;const rent=m.quotePayment||rental(principal,resEx,m.rate,n,m.defer),annualRental=rent*(n-m.defer)/j.term,leaseCash=annualRental*(m.leaseGST==='Yes'?1:1.1);const runningGross=m.energy+m.insurance+m.rego+m.service+m.tyres+m.roadside+m.fees+m.other;const netRunning=runningGross-m.runningGST;const exempt=m.taxMode.startsWith('Assumed'),ecm=exempt?0:.2*m.base,ecmGST=m.ecmGST==='Yes'?ecm/11:0;const cost=leaseCash+netRunning+m.lva,pre=cost+ecmGST-ecm,post=ecm;const salary=+j.salary,afterTaxable=salary-pre;const levy=m.medicare==='2%'?.02:0;const taxBefore=incomeTax(salary)+salary*levy,taxAfter=incomeTax(afterTaxable)+Math.max(0,afterTaxable)*levy;const taxSaving=taxBefore-taxAfter;const net=pre+post-taxSaving;return{cycles,pct,principal,resGross,resEx,rent,annualRental,leaseCash,runningGross,netRunning,ecm,ecmGST,cost,pre,post,salary,afterTaxable,taxBefore,taxAfter,taxSaving,net,valid:pre>=0&&afterTaxable>=0&&rent>=0&&Number.isFinite(net),exempt};}

// V15 estimate calibration — internal assumptions, not lender offers or actual expense quotes.
const BRIGHT_ESTIMATE_CONFIG=Object.freeze({rate:8,defer:2,fees:480,rego:1000,insuranceMinimum:2300,insuranceBase:1000,insuranceRate:.02,serviceEV:325,serviceStandard:800,serviceUte:1200,tyreMinimum:450,tyrePerKm:.035,energyEV:.073,energyStandard:.20,energyHybrid:.165,energyUte:.32,roadside:0,fbtBaseRatio:.96,acqGSTValueCap:69883,evPriceCutoff:95000,ongoingGSTProxy:.10});
function estimateModel(p,kms,fuel){const c=BRIGHT_ESTIMATE_CONFIG,ev=fuel==='electric',ute=fuel==='ute',eligible=ev&&p<c.evPriceCutoff;return {rate:c.rate,defer:c.defer,insurance:Math.round(Math.max(c.insuranceMinimum,c.insuranceBase+p*c.insuranceRate)),rego:c.rego,service:ev?c.serviceEV:ute?c.serviceUte:c.serviceStandard,tyres:Math.round(Math.max(c.tyreMinimum,c.tyrePerKm*kms)),roadside:c.roadside,energy:Math.round(kms*(ev?c.energyEV:ute?c.energyUte:fuel==='hybrid'?c.energyHybrid:c.energyStandard)),fees:c.fees,acqGST:Math.min(p,c.acqGSTValueCap)/11,runningGST:0,leaseGST:'Yes',ecmGST:'Yes',taxMode:eligible?'Assumed eligible electric car – full exemption':'Standard car – ECM',base:p*c.fbtBaseRatio,resBase:p,lva:0,other:0,quotePayment:0,medicare:'2%'};}
// Reporting-only proxy inferred from signed quotes. Do not deduct these GST figures from net pay impact again.
function estimateBenefits(r,m,term){const ongoingGST=Math.max(0,r.pre)*BRIGHT_ESTIMATE_CONFIG.ongoingGSTProxy, acquisitionGST=m.acqGST/term;return {incomeTax:r.taxSaving,ongoingGST,acquisitionGST,total:r.taxSaving+ongoingGST+acquisitionGST};}

export { brightEstimate, estimateModel, estimateBenefits, BRIGHT_ESTIMATE_CONFIG };

// Both options end with the car paid out. A personal loan amortises to zero.
export function compareCosts(result, model, price, term, loanRate, upfrontFee, monthlyFee) {
    const months = term * 12;
    const running = result.runningGross - model.fees;
    const monthly = rental(price, 0, loanRate, months, 0);
    const loanAnnual = (monthly + monthlyFee) * 12 + running;
    const leaseTotal = result.net * term + result.resGross;
    const loanTotal = loanAnnual * term + upfrontFee;
    return { loanAnnual, running, monthly, leaseTotal, loanTotal, difference: loanTotal - leaseTotal };
}

export function weeklyEstimate(price, fuel, settings) {
    const model = estimateModel(price, Number(settings.kilometres), fuel);
    model.rate = Number(settings.leaseRate);
    const result = brightEstimate({price, salary: Number(settings.salary), term: Number(settings.term), pay:'Weekly', model});
    return result.valid && result.net >= 0 ? Math.round(result.net / 52 / 5) * 5 : null;
}
