function CrmLogin(){
const {Logo,Button,Input}=window.PrivatePracticeCollectiveDesignSystem_9dc6d2;
return <div style={{minHeight:'100vh',background:'#fff',display:'flex',alignItems:'center',justifyContent:'center',padding:'40px'}}>
<div style={{width:'400px'}}>
<div style={{display:'flex',justifyContent:'center',marginBottom:'36px'}}><Logo brand="crm" height={52}/></div>
<div style={{background:'#fff',border:'1px solid var(--border-hairline)',borderRadius:'var(--radius-lg)',boxShadow:'var(--shadow-md)',padding:'36px'}}>
<div style={{fontFamily:'var(--font-display)',fontWeight:500,fontSize:'24px',color:'var(--deep-text)',textAlign:'center',marginBottom:'8px'}}>Welcome back</div>
<div style={{fontFamily:'var(--font-body)',fontSize:'14px',color:'var(--mauve)',textAlign:'center',marginBottom:'26px'}}>Sign in to your practice workspace.</div>
<div style={{display:'flex',flexDirection:'column',gap:'16px'}}>
<Input label="Email" type="email" placeholder="you@practice.com"/>
<Input label="Password" type="password" placeholder="••••••••"/>
<Button size="lg" style={{justifyContent:'center'}}>Sign in</Button>
<a href="#" onClick={e=>e.preventDefault()} style={{fontFamily:'var(--font-body)',fontSize:'13px',color:'var(--plum)',textAlign:'center'}}>Forgot your password?</a>
</div>
</div>
<div style={{fontFamily:'var(--font-body)',fontSize:'11px',color:'var(--mauve)',textAlign:'center',marginTop:'22px'}}>my.privatepracticecrm.app · Private Practice Collective LLC</div>
</div>
</div>;
}
(function reg(){if(window.PrivatePracticeCollectiveDesignSystem_9dc6d2)window.CrmLogin=CrmLogin;else setTimeout(reg,40);})();
