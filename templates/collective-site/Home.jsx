function CoHome(){
const {NavHeader,Footer,Button,Badge,FeatureCard,StatCard,QuoteBlock,Input,ConsentCheckbox,Logo}=window.PrivatePracticeCollectiveDesignSystem_9dc6d2;
return <div>
<NavHeader brand="collective" links={['Home','About','Services','Free Workshop','Contact']} cta="Register free"/>
<section style={{padding:'88px 64px 72px',maxWidth:'880px',margin:'0 auto',textAlign:'center'}}>
<Badge>Free live workshop — weekly</Badge>
<h1 style={{fontFamily:'var(--font-display)',fontWeight:500,fontSize:'56px',lineHeight:1.12,color:'var(--deep-text)',margin:'26px 0 20px'}}>A calmer way to run the front office of your practice.</h1>
<p style={{fontFamily:'var(--font-body)',fontSize:'19px',lineHeight:1.6,color:'var(--mauve)',maxWidth:'660px',margin:'0 auto 32px'}}>Private Practice Collective gives private-practice therapists the CRM, workflows, and follow-up to capture more clients and spend less time on admin — without your practice feeling corporate or clinical.</p>
<div style={{display:'flex',gap:'14px',justifyContent:'center'}}><Button size="lg">Start with Private Practice CRM</Button><Button variant="secondary" size="lg">Book a free call</Button></div>
</section>
<section style={{padding:'0 64px 72px',maxWidth:'1140px',margin:'0 auto'}}>
<div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'22px'}}>
<FeatureCard accent kicker="Capture" title="Capture every inquiry">New leads, consult requests, and intake land in one organized place instead of scattered across your inbox and voicemail.</FeatureCard>
<FeatureCard accent kicker="Follow up" title="Follow up automatically">Warm, on-brand texts and emails that answer questions and book the consult, so good-fit clients don't slip away.</FeatureCard>
<FeatureCard accent kicker="Run" title="Run it in one calm system">Scheduling, client communication, and your pipeline together — built to feel human, not like generic software.</FeatureCard>
</div>
</section>
<section style={{background:'var(--soft-blush)',padding:'64px'}}>
<div style={{maxWidth:'880px',margin:'0 auto',textAlign:'center'}}>
<h2 style={{fontFamily:'var(--font-display)',fontWeight:500,fontSize:'34px',color:'var(--deep-text)',margin:'0 0 14px'}}>Built for private-practice therapists</h2>
<p style={{fontFamily:'var(--font-body)',fontSize:'17px',lineHeight:1.65,color:'var(--deep-text)',margin:0}}>You didn't open a practice to chase leads and wrangle software. Private Practice CRM is the front-office layer behind a more organized practice — set up for how therapists actually work, with PracticeOS handling the workflows and automations behind the scenes.</p>
</div>
</section>
<section style={{padding:'72px 64px',maxWidth:'1140px',margin:'0 auto'}}>
<h2 style={{fontFamily:'var(--font-display)',fontWeight:500,fontSize:'34px',color:'var(--deep-text)',textAlign:'center',margin:'0 0 40px'}}>How it works</h2>
<div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'22px'}}>
{[['1','Start the CRM','Get Private Practice CRM and your guided onboarding.'],['2','We build your lead engine','Your booking funnel, calendar, and follow-up automations.'],['3','Run a calmer practice','Spend your energy on clients, not admin.']].map(([n,t,b])=><div key={n} style={{textAlign:'center',padding:'0 12px'}}>
<div style={{fontFamily:'var(--font-display)',fontSize:'40px',fontWeight:500,color:'var(--plum)'}}>{n}</div>
<div style={{fontFamily:'var(--font-body)',fontWeight:700,fontSize:'18px',color:'var(--deep-text)',margin:'10px 0 8px'}}>{t}</div>
<div style={{fontFamily:'var(--font-body)',fontSize:'15px',lineHeight:1.6,color:'var(--mauve)'}}>{b}</div>
</div>)}
</div>
</section>
<section style={{padding:'0 64px 80px',maxWidth:'880px',margin:'0 auto'}}>
<QuoteBlock tone="dark" quote="Now onboarding our founding cohort of private-practice therapists." name="Generic social-proof placeholder" role="replace with approved proof when available"/>
</section>
<Footer brand="collective"/>
</div>;
}
(function reg(){if(window.PrivatePracticeCollectiveDesignSystem_9dc6d2)window.CoHome=CoHome;else setTimeout(reg,40);})();
