function CrmFunnel(){
const {NavHeader,Footer,Button,Badge,Input,ConsentCheckbox,FoundingRibbon,QuoteBlock}=window.PrivatePracticeCollectiveDesignSystem_9dc6d2;
return <div>
<NavHeader brand="crm" links={['Product','Pricing']} cta="Login"/>
<section style={{padding:'72px 64px 80px',maxWidth:'1100px',margin:'0 auto',display:'grid',gridTemplateColumns:'1.1fr 1fr',gap:'56px',alignItems:'start'}}>
<div>
<FoundingRibbon/>
<h1 style={{fontFamily:'var(--font-display)',fontWeight:500,fontSize:'44px',lineHeight:1.15,color:'var(--deep-text)',margin:'22px 0 18px'}}>Become a founding member of Private Practice CRM.</h1>
<p style={{fontFamily:'var(--font-body)',fontSize:'17px',lineHeight:1.65,color:'var(--mauve)',marginBottom:'26px'}}>A small founding cohort of private-practice therapists gets guided onboarding, direct input on the roadmap, and founding pricing — locked in.</p>
<ul style={{margin:0,padding:0,listStyle:'none',fontFamily:'var(--font-body)',fontSize:'15px',lineHeight:2,color:'var(--deep-text)'}}>
<li><span style={{color:'var(--peach)',marginRight:'8px'}}>—</span>Leads, scheduling, follow-up, and client comms in one place</li>
<li><span style={{color:'var(--peach)',marginRight:'8px'}}>—</span>Guided onboarding, set up for how therapists actually work</li>
<li><span style={{color:'var(--peach)',marginRight:'8px'}}>—</span>Founding pricing: <strong>$XX/mo</strong> <em style={{color:'var(--mauve)'}}>(placeholder — final pricing not set)</em></li>
</ul>
<div style={{marginTop:'28px'}}><QuoteBlock quote="Built for private-practice therapists who need systems that feel human."/></div>
</div>
<div style={{background:'#fff',border:'1px solid var(--border-hairline)',borderTop:'3px solid var(--peach)',borderRadius:'var(--radius-lg)',boxShadow:'var(--shadow-md)',padding:'32px'}}>
<div style={{fontFamily:'var(--font-display)',fontWeight:500,fontSize:'24px',color:'var(--deep-text)',marginBottom:'20px'}}>Apply for founding access</div>
<div style={{display:'flex',flexDirection:'column',gap:'16px'}}>
<Input label="First name" placeholder="Your name"/>
<Input label="Email" type="email" placeholder="you@practice.com"/>
<Input label="Phone" optional placeholder="(555) 000-0000"/>
<Input label="Your practice / role" as="select" options={['Solo private practice','Group practice','Other']}/>
<ConsentCheckbox>I consent to receive non-marketing text messages from Private Practice Collective LLC about my application and service inquiries. Message frequency may vary, message &amp; data rates may apply. I am 18 or older. Text HELP for assistance, reply STOP to opt out.</ConsentCheckbox>
<ConsentCheckbox>I consent to receive marketing text messages, about offers and updates, from Private Practice Collective LLC at the number provided. Message frequency may vary, message &amp; data rates may apply. I am 18 or older. Text HELP for assistance, reply STOP to opt out.</ConsentCheckbox>
<Button size="lg" style={{justifyContent:'center'}}>Submit application</Button>
</div>
</div>
</section>
<Footer brand="crm"/>
</div>;
}
(function reg(){if(window.PrivatePracticeCollectiveDesignSystem_9dc6d2)window.CrmFunnel=CrmFunnel;else setTimeout(reg,40);})();
