function CoServices(){
const {NavHeader,Footer,Button,Badge,FeatureCard,QuoteBlock}=window.PrivatePracticeCollectiveDesignSystem_9dc6d2;
return <div>
<NavHeader brand="collective" links={['Home','About','Services','Free Workshop','Contact']} cta="Register free"/>
<section style={{padding:'72px 64px 48px',maxWidth:'880px',margin:'0 auto',textAlign:'center'}}>
<Badge>Services</Badge>
<h1 style={{fontFamily:'var(--font-display)',fontWeight:500,fontSize:'44px',lineHeight:1.15,color:'var(--deep-text)',margin:'24px 0 16px'}}>Systems behind a calmer practice.</h1>
<p style={{fontFamily:'var(--font-body)',fontSize:'17px',lineHeight:1.65,color:'var(--mauve)',margin:0}}>From a free weekly workshop to a fully run growth partnership — every rung feeds the same calm, organized front office.</p>
</section>
<section style={{padding:'24px 64px 80px',maxWidth:'1140px',margin:'0 auto',display:'grid',gridTemplateColumns:'1fr 1fr',gap:'22px'}}>
<FeatureCard kicker="Free" title="The Calm Front Office Workshop">A free, live 45-minute training for private-practice therapists — capture more of the right clients and automate your follow-up, without your practice feeling like a call center.</FeatureCard>
<FeatureCard accent kicker="Software" title="Private Practice CRM">Leads, scheduling, follow-up, and client communication in one place — software plus guided onboarding, powered by a reliable platform.</FeatureCard>
<FeatureCard kicker="Done for you" title="Meta Ads Setup">Done-for-you ad campaigns and a booking funnel that fills your calendar, feeding inquiries straight into your CRM — set up to stay within Meta's rules for mental-health advertisers.</FeatureCard>
<FeatureCard kicker="Done with you" title="Coaching & Growth Partner">High-touch, done-with-you practice growth and ongoing strategy for practices that want it run with them.</FeatureCard>
</section>
<section style={{padding:'0 64px 80px',maxWidth:'880px',margin:'0 auto'}}>
<QuoteBlock quote="Practice workflows, client follow-up, and CRM tools in one place."/>
</section>
<Footer brand="collective"/>
</div>;
}
(function reg(){if(window.PrivatePracticeCollectiveDesignSystem_9dc6d2)window.CoServices=CoServices;else setTimeout(reg,40);})();
