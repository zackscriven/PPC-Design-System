function CoProposal(){
const {Logo,Badge,StatCard,Button}=window.PrivatePracticeCollectiveDesignSystem_9dc6d2;
const h2={fontFamily:'var(--font-body)',fontWeight:700,fontSize:'12px',letterSpacing:'.12em',textTransform:'uppercase',color:'var(--mauve)',margin:'0 0 10px'};
return <div style={{maxWidth:'820px',margin:'40px auto',background:'#fff',border:'1px solid var(--border-hairline)',boxShadow:'var(--shadow-md)',borderRadius:'var(--radius-lg)',padding:'56px 64px',fontFamily:'var(--font-body)'}}>
<div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'40px'}}><Logo brand="collective" height={40}/><Badge>Proposal</Badge></div>
<h1 style={{fontFamily:'var(--font-display)',fontWeight:500,fontSize:'34px',lineHeight:1.2,color:'var(--deep-text)',margin:'0 0 8px'}}>A calmer front office for [Practice Name]</h1>
<div style={{fontSize:'14px',color:'var(--mauve)',marginBottom:'36px'}}>Prepared for [Client] · [Date] · Private Practice Collective</div>
<div style={{marginBottom:'30px'}}><h2 style={h2}>Where you are</h2><p style={{fontSize:'15px',lineHeight:1.65,color:'var(--deep-text)',margin:0}}>[Two or three sentences on the practice's current front-office friction — scattered inquiries, manual follow-up, admin time. Keep it factual and kind; no fear language.]</p></div>
<div style={{marginBottom:'30px'}}><h2 style={h2}>What we'd put in place</h2>
<ul style={{margin:0,padding:0,listStyle:'none',fontSize:'15px',lineHeight:1.9,color:'var(--deep-text)'}}>
<li><span style={{color:'var(--peach)',marginRight:'8px'}}>—</span>Private Practice CRM: leads, scheduling, follow-up, and client communication in one place</li>
<li><span style={{color:'var(--peach)',marginRight:'8px'}}>—</span>Booking funnel and calendar wired to your consult flow</li>
<li><span style={{color:'var(--peach)',marginRight:'8px'}}>—</span>Warm, on-brand follow-up automations (PracticeOS workflows)</li>
<li><span style={{color:'var(--peach)',marginRight:'8px'}}>—</span>Guided onboarding and ongoing support</li>
</ul></div>
<div style={{marginBottom:'34px'}}><h2 style={h2}>What that could look like</h2>
<div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'14px'}}>
<StatCard value="XX%" label="Fewer missed inquiries" placeholder/>
<StatCard value="XX hrs" label="Admin time back per week" placeholder/>
<StatCard value="XX" label="Consults booked monthly" placeholder/>
</div></div>
<div style={{marginBottom:'40px'}}><h2 style={h2}>Investment</h2><p style={{fontSize:'15px',lineHeight:1.65,color:'var(--deep-text)',margin:0}}>Setup: <strong>$X,XXX</strong> one-time · Software &amp; support: <strong>$XX/mo</strong> <em style={{color:'var(--mauve)'}}>(placeholder figures — final pricing to be confirmed)</em></p></div>
<div style={{display:'flex',gap:'12px',marginBottom:'44px'}}><Button>Accept proposal</Button><Button variant="secondary">Book a call to discuss</Button></div>
<div style={{borderTop:'1px solid var(--border-hairline)',paddingTop:'14px',fontSize:'11px',color:'var(--mauve)'}}>Private Practice Collective LLC · 250 East 200 South, Suite 1521, Salt Lake City, UT 84111 · contact@privatepracticecollective.co</div>
</div>;
}
(function reg(){if(window.PrivatePracticeCollectiveDesignSystem_9dc6d2)window.CoProposal=CoProposal;else setTimeout(reg,40);})();
