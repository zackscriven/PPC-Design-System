function CrmHome(){
const {NavHeader,Footer,Button,Badge,FeatureCard,QuoteBlock,FoundingRibbon}=window.PrivatePracticeCollectiveDesignSystem_9dc6d2;
return <div>
<NavHeader brand="crm" links={['Product','How it works','Pricing','Login']} cta="Apply for founding access"/>
<section style={{padding:'88px 64px 72px',maxWidth:'880px',margin:'0 auto',textAlign:'center'}}>
<FoundingRibbon>Founding cohort now enrolling</FoundingRibbon>
<h1 style={{fontFamily:'var(--font-display)',fontWeight:500,fontSize:'54px',lineHeight:1.12,color:'var(--deep-text)',margin:'26px 0 20px'}}>The front office of your practice, in one calm place.</h1>
<p style={{fontFamily:'var(--font-body)',fontSize:'19px',lineHeight:1.6,color:'var(--mauve)',maxWidth:'680px',margin:'0 auto 32px'}}>Private Practice CRM is a warm, therapist-aware CRM and workflow system for running the front office of a private practice — leads, consultations, scheduling, follow-up, and client communication together.</p>
<div style={{display:'flex',gap:'14px',justifyContent:'center'}}><Button size="lg">Apply for founding access</Button><Button variant="ghost" size="lg">See how it works</Button></div>
</section>
<section style={{padding:'0 64px 80px',maxWidth:'1140px',margin:'0 auto'}}>
<div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'22px'}}>
<FeatureCard kicker="Leads" title="Lead & consult capture">Every inquiry lands in one organized pipeline, from first contact to booked client.</FeatureCard>
<FeatureCard kicker="Scheduling" title="Online scheduling & reminders">Consults book themselves onto your calendar, with reminders that reduce no-shows.</FeatureCard>
<FeatureCard kicker="Inbox" title="Two-way text & email">One inbox for warm, on-brand follow-up — while you're in session.</FeatureCard>
<FeatureCard kicker="Pipeline" title="A simple pipeline">Inquiry → consult → client, visible at a glance. No spreadsheet wrangling.</FeatureCard>
<FeatureCard kicker="Site" title="Branded site & booking funnel">Your practice site and booking flow, wired straight into the CRM.</FeatureCard>
<FeatureCard kicker="PracticeOS" title="Workflows behind the scenes">PracticeOS — the method layer of workflows, automations, and templates — keeps it all running quietly.</FeatureCard>
</div>
</section>
<section style={{background:'var(--deep-plum)',padding:'72px 64px'}}>
<div style={{maxWidth:'820px',margin:'0 auto',textAlign:'center'}}>
<div style={{fontFamily:'var(--font-display)',fontStyle:'italic',fontWeight:500,fontSize:'30px',lineHeight:1.35,color:'#fff'}}>&ldquo;Less scattered admin. More consistent client care.&rdquo;</div>
<div style={{marginTop:'28px'}}><Button size="lg" style={{background:'var(--peach)',borderColor:'var(--peach)',color:'var(--deep-plum)'}}>Apply for founding access</Button></div>
</div>
</section>
<Footer brand="crm"/>
</div>;
}
(function reg(){if(window.PrivatePracticeCollectiveDesignSystem_9dc6d2)window.CrmHome=CrmHome;else setTimeout(reg,40);})();
