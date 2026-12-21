import {brightEstimate, estimateModel, estimateBenefits, BRIGHT_ESTIMATE_CONFIG, compareCosts} from './estimate.mjs';

const settings = {
  salary:'100000', term:'5', kilometres:'15000', leaseRate:'8', loanRate:'8', loanFee:'0', monthlyFee:'0',
  ...JSON.parse(window.frameElement?.dataset.comparison || '{}')
};
const comparisonInputs = ['leaseRate','loanRate','loanFee','monthlyFee'];
const quick=document.getElementById('quick'), $=id=>document.getElementById(id), defaultGroups=[['Budget','$15k–$45k',30000],['Mid-range','$45k–$75k',60000],['Premium','$75k–$95k',85000],['Luxury','$95k+',110000]];let currentGroup=1,leadData=null;
const dollars=n=>Number(n).toLocaleString('en-AU',{style:'currency',currency:'AUD',maximumFractionDigits:0});
const cards = JSON.parse(window.frameElement?.dataset.budgets || '[]');
const groups = defaultGroups.map((fallback, i) => {
  const card = cards[i];
  return card ? [card.title, card.range, Number(card.price)] : fallback;
});
function tabs() {
  $('quickTabs').replaceChildren(...groups.map(([name, range], i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-pressed', String(i === currentGroup));
    button.textContent = name;
    const label = document.createElement('span');
    label.textContent = range;
    button.append(label);
    button.addEventListener('click', () => setGroup(i));
    return button;
  }));
}
function setGroup(i){currentGroup=i;$('qp').value=groups[i][2];tabs();updateQuick();}
function openBudget(i,kind='standard'){leadData=null;$('estimatePanel').hidden=false;quick.setAttribute('aria-labelledby','quickTitle');$('leadPanel').classList.remove('direct');$('leadPanel').hidden=true;$('leadForm').hidden=false;$('leadSuccess').hidden=true;$('leadForm').reset();$('leadError').textContent='';$('qs').value=settings.salary;$('qy').value=params.has('model') ? 'Weekly' : 'Fortnightly';$('qf').value=kind;$('qt').value=settings.term;$('qk').value=settings.kilometres;$('options').open=false;setGroup(i);quick.scrollTop=0;}
function renderComparison(r, model, price, term, period, valid) {
  const usable = valid && comparisonInputs.every(id => $(id).validity.valid);
  $('compareError').hidden = usable;
  $('comparisonResults').hidden = !usable;
  if (!usable) return;
  const c = compareCosts(r, model, price, term, +$('loanRate').value, +$('loanFee').value, +$('monthlyFee').value);
  $('comparisonCaption').textContent = term + '-year comparison including running costs';
  const rows = [
    ['Take-home cost / ' + period, r.net / r.cycles, c.loanAnnual / r.cycles],
    ['Running costs / year (included)', c.running, c.running],
    ['Admin or loan fees / year (included)', model.fees, +$('monthlyFee').value * 12],
    ['Income tax & Medicare reduction / year (included)', r.taxSaving, 0],
    ['Upfront fee', 0, +$('loanFee').value],
    ['Final residual', r.resGross, 0],
    ['Total to keep the car', c.leaseTotal, c.loanTotal],
  ];
  $('comparisonRows').replaceChildren(...rows.map(([label, lease, loan]) => {
    const row = document.createElement('tr');
    const heading = document.createElement('th');
    heading.scope = 'row';
    heading.textContent = label;
    row.append(heading);
    for (const amount of [lease, loan]) row.insertCell().textContent = dollars(amount);
    return row;
  }));
  const cheaper = c.difference > 0 ? $('leaseLabel').textContent : $('loanLabel').textContent;
  $('comparisonGap').textContent = Math.abs(c.difference) < 0.5 ? 'Estimated costs are equal.' :
    cheaper + ' costs about ' + dollars(Math.abs(c.difference)) + ' less over the full term in this example.';
}

function updateQuick(){const p=+$('qp').value,salary=+$('qs').value,term=+$('qt').value,kms=+$('qk').value,pay=$('qy').value,fuel=$('qf').value,ev=fuel==='electric',eligible=ev&&p<BRIGHT_ESTIMATE_CONFIG.evPriceCutoff;const period={Weekly:'week',Fortnightly:'fortnight',Monthly:'month'}[pay];const warning=$('quickWarn');warning.hidden=true;warning.textContent='';$('quickSavingRow').hidden=false;leadData=null;
const g = p === groups[currentGroup][2] ? currentGroup : p<45000?0:p<75000?1:p<95000?2:3;if(p>=15000&&p<=250000&&g!==currentGroup){currentGroup=g;tabs();}
const m=estimateModel(p,kms,fuel);
m.rate = $('leaseRate').validity.valid ? +$('leaseRate').value : Number(settings.leaseRate);
const j={price:p,salary,term,pay,model:m};const r=brightEstimate(j),benefits=estimateBenefits(r,m,term);const ok=p>=15000&&p<=250000&&salary>=30000&&salary<=1000000&&r.valid&&r.net>=0;
renderComparison(r, m, p, term, period, ok);
const msg=[];if(eligible)msg.push('EV exemption assumed for this estimate only; subject to eligibility confirmation.');if(ev&&!eligible)msg.push('Full EV exemption not assumed at $95,000 or above. Ask us to check your eligibility.');if(p>69883)msg.push('Higher-value vehicle: additional luxury vehicle adjustments may apply and are not included.');if(ok&&r.afterTaxable<45000)msg.push('Medicare is approximate at lower incomes.');if(!ok)msg.push('Please enter a car price of $15,000–$250,000 and salary of $30,000–$1,000,000. Some scenarios require a tailored quote.');if(msg.length){warning.textContent=msg.join(' ');warning.hidden=false;}
$('quickCost').innerHTML=ok?`${dollars(Math.round(r.net/r.cycles/5)*5)} <small>/ ${period}</small>`:'<small>Personalised estimate needed</small>';$('quickSaving').textContent=ok?dollars(Math.round(benefits.total/100)*100):'—';$('quickSavingRow').hidden=!ok;$('gstNote').hidden=!ok;$('quickUnder').textContent=ok?(eligible?'Includes finance, estimated running costs and assumed EV tax benefits.':'Includes finance, estimated running costs and tax benefits.'):'We can help you confirm the costs with a consultant.';$('quickAssumptions').textContent=`Illustrative ${term}-year term, ${kms.toLocaleString('en-AU')} km/year, ${m.rate}% annual finance rate, ${m.defer} deferred months. ${ok?'Sample annual running costs & fees '+dollars(r.runningGross)+'; estimated end-of-lease residual '+dollars(r.resGross)+' (separate from periodic cost). ':''}Estimates rounded to the nearest $5 per pay cycle; combined benefits rounded to $100. ${ok?'Annual estimated income tax and Medicare saving: '+dollars(benefits.incomeTax)+'; ongoing GST proxy: '+dollars(benefits.ongoingGST)+'; acquisition GST apportioned annually: '+dollars(benefits.acquisitionGST)+'. ':''}Combined benefits are a provisional reporting estimate: 10% of GST-exclusive pre-tax deductions plus estimated acquisition GST spread across the lease term. Not all expenses attract GST; actual credits and any overlap must be verified. These reporting amounts are not deducted again from the net cost. Running cost GST credits are conservatively excluded from the net-cost model. Price and salary are examples until you change them. ${ev?'Electric cars below $95,000 are modelled as FBT-exempt for this estimate only; eligibility must be verified. The 2026–27 fuel-efficient LCT threshold is $91,661 on the relevant LCT value, which may differ from drive-away price. Other eligibility conditions and changes to FBT rules may apply. ':''}`;leadData={price:p,salary,term,kms,pay,fuel,assumedEVExemption:eligible,estimate:ok?Math.round(r.net/r.cycles/5)*5:null,estimatedAnnualBenefits:ok?Math.round(benefits.total/100)*100:null,estimateVersion:"V16"};}
function showLead(){$('leadPanel').hidden=false;$('leadPanel').scrollIntoView({behavior:'smooth',block:'nearest'});$('ln').focus({preventScroll:true});}
for(const id of ['qp','qs','qf','qy','qt','qk',...comparisonInputs])$(id).addEventListener('input',updateQuick);
// Reuses the public form access key already configured on the existing Bright Leasing contact page.
const BRIGHT_FORM_KEY = "bbb2d5f5-41cd-4761-b498-17dccd6985ac";
let sendingLead=false;

$('leadForm').addEventListener('submit',async e=>{
 e.preventDefault();if(sendingLead)return;
 const name=$('ln').value.trim(),mobile=$('lm').value.trim(),email=$('le').value.trim();
 const err=$('leadError'),button=$('leadSubmit');err.textContent='';
 if(!name){err.textContent='Please enter your name.';return;}
 if(!mobile){err.textContent='Please enter your mobile number.';return;}
 if(!email){err.textContent='Please enter your email address.';return;}
 if(mobile&&mobile.replace(/\D/g,'').length<8){err.textContent='Please check your mobile number.';return;}
 if(!$('leadForm').reportValidity())return;
 if($('leadBotcheck').checked){err.textContent='Unable to send this enquiry. Please call ' + phone + '.';return;}


 const conversionId=globalThis.crypto?.randomUUID?.()||String(Date.now())+'-'+Math.random().toString(36).slice(2);
 const payload={access_key:BRIGHT_FORM_KEY,from_name:'Bright Leasing Website',subject:'New Bright Quote request',name,phone:mobile,lead_type:'quote',source:'Bright Leasing website',submission_id:conversionId,botcheck:false};
 if(email)payload.email=email;
 if (leadData && params.has('model')) payload.selected_model = params.get('model').slice(0,100);
 if (leadData && comparisonInputs.every(id => $(id).validity.valid)) {
   payload.lease_rate = +$('leaseRate').value;
   if ($('compare').open) Object.assign(payload, {loan_rate:+$('loanRate').value, loan_upfront_fee:+$('loanFee').value, loan_monthly_fee:+$('monthlyFee').value});
 }
 if (enquiry) {
   payload.interest = enquiry.title;
   payload.lead_type = enquiry.type;
   payload.subject = 'Bright Leasing: ' + enquiry.title;
 }
 const company=$('lc').value.trim();if(company)payload.company=company.slice(0,200);
 if(leadData){Object.assign(payload,{vehicle_price:leadData.price,annual_salary:leadData.salary,lease_years:leadData.term,annual_kilometres:leadData.kms,pay_frequency:leadData.pay,vehicle_type:leadData.fuel,assumed_ev_exemption:leadData.assumedEVExemption,website_net_cost_per_pay:leadData.estimate??'Personalised estimate required',website_annual_estimated_tax_and_gst:leadData.estimatedAnnualBenefits??'Not available',calculator_version:leadData.estimateVersion});}

 const campaign=new URLSearchParams(location.search);for(const key of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term']){const value=campaign.get(key);if(value)payload[key]=value.slice(0,200);}
 sendingLead=true;button.disabled=true;const label=button.textContent;button.textContent='Sending…';
 const closeBtn=quick.querySelector('.close');if(closeBtn)closeBtn.disabled=true;
 try{
  const response=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload)});
  const result=await response.json();if(!response.ok||result.success!==true)throw new Error('Form service did not confirm success');
  document.getElementById('leadForm').hidden=true;
  const success=document.getElementById('leadSuccess');
  success.hidden=false;
  success.focus();
  window.parent.dataLayer?.push({event:'bright_lead_success',lead_type:payload.lead_type,conversion_id:conversionId});
 }catch(_){err.textContent='We couldn’t confirm your enquiry was received. Please try again or call ' + phone + '.';}
 finally{sendingLead=false;button.disabled=false;button.textContent=label;if(closeBtn)closeBtn.disabled=false;}
});

const popup = window.frameElement?.closest('dialog');
function closeQuote() {
  if (!sendingLead) popup?.close();
}
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    event.preventDefault();
    closeQuote();
  }
});
if (popup) {
  popup.addEventListener('cancel', event => {
    if (sendingLead) event.preventDefault();
  });
  new ResizeObserver(() => {
    window.frameElement.style.height = quick.offsetHeight + 'px';
  }).observe(quick);
}
const params = new URLSearchParams(location.search);
const copy = settings.popup || {};
const phone = settings.phone || '1300 988 938';
for (const id of ['quickTitle', 'showLead', 'leadTitle', 'leadIntro', 'leadSubmit']) {
  if (copy[id]) $(id).textContent = copy[id];
}
if (copy.success) $('leadSuccess').querySelector('strong').textContent = copy.success;
const support = $('leadSuccess').querySelector('a');
support.textContent = phone;
support.href = 'tel:' + phone.replace(/[^+0-9]/g, '');
$('closeQuote').addEventListener('click', closeQuote);
$('showLead').addEventListener('click', showLead);
for (const id of comparisonInputs) $(id).value = settings[id];
for (const id of ['loanLabel', 'leaseLabel']) if (settings[id]) $(id).textContent = settings[id];
$('compareHeading').textContent = settings.heading || 'Compare with a car loan';
$('comparisonNote').textContent = settings.note || 'Illustrative comparison only. Check actual quotes.';
$('defaultsText').textContent = 'Example inputs: ' + dollars(+settings.salary) + ' salary, ' + settings.term + ' year(s), ' + Number(settings.kilometres).toLocaleString('en-AU') + ' km/year. Change these to suit you.';
const enquiry = new Map([
  ['current', {title:'Leasing your current car', type:'enquiry', intro:'Talk to a consultant about including your current vehicle in a novated lease.'}],
  ['advice', {title:'Talk to Bright', type:'enquiry', intro:'Leave your details and a consultant will help you compare your options.'}],
  ['employer', {title:'Partner with Bright', type:'employer', intro:'Tell us how to reach you to discuss novated leasing for your team.'}]
]).get(params.get('interest'));
if (enquiry) {
  $('estimatePanel').hidden = true;
  $('leadPanel').hidden = false;
  $('leadPanel').classList.add('direct');
  $('leadTitle').textContent = copy[params.get('interest') + 'Title'] || enquiry.title;
  $('leadIntro').textContent = copy[params.get('interest') + 'Intro'] || enquiry.intro;
  $('leadSubmit').textContent = copy.callButton || 'Request a call →';
  quick.setAttribute('aria-labelledby', 'leadTitle');
} else {
  const budget = params.get('budget');
  const fuel = params.get('fuel');
  openBudget(/^[0-3]$/.test(budget) ? Number(budget) : 1,
    ['hybrid', 'electric', 'ute'].includes(fuel) ? fuel : 'standard');
  if (params.has('model')) $('quickTitle').textContent = params.get('model').slice(0,100) + ' estimate';
  const price = Number(params.get('price'));
  if (price >= 15000 && price <= 250000) {
    $('qp').value = price;
    updateQuick();
  }
  $('compare').open = params.get('compare') === 'true';
}
quick.querySelector('.close').focus();
if (!enquiry && $('compare').open) requestAnimationFrame(() => $('compare').scrollIntoView({block:'start'}));
