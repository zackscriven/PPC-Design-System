function CrmPricing(){
const {NavHeader,Footer,PricingCard,Badge}=window.PrivatePracticeCollectiveDesignSystem_9dc6d2;
return <div>
<NavHeader brand="crm" links={['Product','How it works','Pricing','Login']} cta="Apply for founding access"/>
<section style={{padding:'72px 64px 40px',maxWidth:'760px',margin:'0 auto',textAlign:'center'}}>
<Badge>Pricing</Badge>
<h1 style={{fontFamily:'var(--font-display)',fontWeight:500,fontSize:'44px',lineHeight:1.15,color:'var(--deep-text)',margin:'24px 0 14px'}}>Simple, calm pricing.</h1>
<p style={{fontFamily:'var(--font-body)',fontSize:'16px',lineHeight:1.6,color:'var(--mauve)',margin:0}}>All figures below are placeholders — final pricing is being confirmed with the founding cohort.</p>
</section>
<section style={{padding:'24px 64px 88px',maxWidth:'1100px',margin:'0 auto',display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'22px',alignItems:'stretch'}}>
<PricingCard name="Workshop" price="$0" period="" blurb="The Calm Front Office Workshop — free, live, weekly." features={['45-minute live training','Q&A with the team','No software required']} cta="Register free"/>
<PricingCard founding featured name="Private Practice CRM" price="$XX" blurb="Software + guided onboarding." features={['Lead + consult capture','Online scheduling & reminders','Two-way text + email inbox','Simple pipeline','Branded site + booking funnel']} cta="Apply for founding access"/>
<PricingCard name="Growth Partner" price="$X,XXX" blurb="High-touch, done-with-you practice growth." features={['Everything in the CRM','Ads + funnel built for you','Ongoing strategy']} cta="Book a call"/>
</section>
<Footer brand="crm"/>
</div>;
}
(function reg(){if(window.PrivatePracticeCollectiveDesignSystem_9dc6d2)window.CrmPricing=CrmPricing;else setTimeout(reg,40);})();
