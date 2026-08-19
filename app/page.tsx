"use client";

import { useState } from "react";
import {
  Activity, ArrowRight, BarChart3, Bell, Brain, BriefcaseBusiness, Check,
  ChevronDown, ChevronRight, CircleHelp, Clock3, Compass, FileText, Gauge,
  Globe2, HeartHandshake, Inbox, LayoutDashboard, Megaphone, MessageCircle,
  PanelLeftClose, PanelLeftOpen, Search, Send, Settings, Sparkles, Target,
  TrendingUp, Users, WandSparkles, X, Zap, ShieldCheck, Bot, Workflow,
  DollarSign, RefreshCw
} from "lucide-react";

const departments = [
  ["AI CEO", "Business Brain", Bot],
  ["AI CMO", "Get customers", Sparkles],
  ["AI CRO", "Turn leads into revenue", TrendingUp],
  ["AI COO", "Run operations", Workflow],
  ["AI CFO", "Protect cash & margin", DollarSign],
  ["Customer Success", "Keep customers", HeartHandshake],
] as const;

const nav = [
  ["Command Center", LayoutDashboard], ["Executive Briefing", FileText], ["Action Center", Check],
  ["Business Brain", Brain], ["AI Leadership", Bot], ["Growth Strategy", Compass],
  ["Campaigns", Megaphone], ["Content Studio", WandSparkles], ["CRM & Leads", Users],
  ["Conversations", Inbox], ["Analytics", BarChart3], ["Revenue Attribution", TrendingUp],
  ["Integrations", Zap], ["Settings", Settings]
] as const;

const actions = [
  {level:"HIGH", area:"AI CMO", title:"Launch a 21-day repeat-customer campaign", why:"12 high-value customers have not purchased in 60+ days.", impact:"₹1.2L potential revenue", action:"Build campaign"},
  {level:"HIGH", area:"AI CRO", title:"Follow up with 27 high-intent leads", why:"These leads have opened or replied but have no next sales activity.", impact:"₹4.2L pipeline", action:"Prepare follow-ups"},
  {level:"MEDIUM", area:"AI CMO", title:"Move ₹5,000 from Google Ads to Meta", why:"Meta CPA is 27% below target while Google is 18% above target.", impact:"+9–14% projected leads", action:"Review allocation"},
  {level:"MEDIUM", area:"AI COO", title:"Review the campaign approval bottleneck", why:"4 assets are waiting for approval and could miss today's publishing window.", impact:"Protect publishing cadence", action:"Open queue"},
];

const metrics = [["Revenue", "₹6.64L", "+18.4%"], ["Attributed Revenue", "₹4.82L", "+23.1%"], ["Qualified Leads", "127", "+16.8%"], ["Customers", "118", "+12.4%"], ["CAC", "₹860", "-8.2%"], ["ROAS", "4.77×", "+0.62×"]];

export default function Home() {
  const [active, setActive] = useState("Command Center");
  const [collapsed, setCollapsed] = useState(false);
  const [chat, setChat] = useState(false);
  const [command, setCommand] = useState(false);
  const [toast, setToast] = useState("");
  const notify = (s:string) => { setToast(s); setTimeout(() => setToast(""), 2200); };

  return <div className="app">
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="brandRow"><div className="logo">AI</div>{!collapsed && <div className="brandText"><b>Casa Verde</b><span>AI Business OS</span></div>}<button className="iconBtn" onClick={()=>setCollapsed(!collapsed)}>{collapsed?<PanelLeftOpen size={17}/>:<PanelLeftClose size={17}/>}</button></div>
      {!collapsed && <div className="workspace">Premium Food / Hyderabad <ChevronDown size={14}/></div>}
      <div className="nav">{nav.map(([label,Icon]) => <button key={label} title={collapsed?label:""} className={`navItem ${active===label?"active":""}`} onClick={()=>setActive(label)}><Icon size={17} strokeWidth={1.8}/>{!collapsed&&<span>{label}</span>}</button>)}</div>
      {!collapsed && <div className="health"><div><span className="dot"/> AI system healthy</div><small>6 agents active · synced 4 min ago</small></div>}
    </aside>

    <main className="main">
      <header className="topbar"><div className="crumb"><span>Casa Verde</span><ChevronRight size={14}/><b>{active}</b></div><button className="command" onClick={()=>setCommand(true)}><Search size={16}/><span>Ask your business anything...</span><kbd>⌘ K</kbd></button><div className="topActions"><button className="iconBtn" onClick={()=>notify("No critical alerts") }><Bell size={18}/></button><button className="iconBtn"><CircleHelp size={18}/></button><div className="credits"><Zap size={14}/> 8,420</div><div className="avatar">AL</div></div></header>

      {active === "Command Center" ? <Dashboard onChat={()=>setChat(true)} notify={notify}/> : <Workspace active={active} onChat={()=>setChat(true)} notify={notify}/>} 
    </main>

    {command && <div className="overlay" onClick={()=>setCommand(false)}><div className="commandModal" onClick={e=>e.stopPropagation()}><div className="modalSearch"><Search/><input autoFocus placeholder="Ask your business anything..."/><kbd>ESC</kbd></div><div className="examples"><small>TRY ASKING YOUR AI LEADERSHIP TEAM</small>{["What should we do today?","Why is revenue below target?","Find my biggest growth opportunity","Create next month's marketing plan","Which customers are likely to churn?","How can we improve profit margin?"] .map(x=><button key={x} onClick={()=>{setCommand(false);setChat(true)}}><Sparkles size={15}/>{x}<ChevronRight size={15}/></button>)}</div></div></div>}
    {chat && <AIPanel close={()=>setChat(false)} notify={notify}/>} 
    {toast && <div className="toast"><Check size={16}/>{toast}</div>}
  </div>
}

function Dashboard({onChat,notify}:{onChat:()=>void,notify:(s:string)=>void}) {
 return <section className="content">
   <div className="pageHead"><div><div className="eyebrow">WEDNESDAY · AUG 19, 2026</div><h1>Your AI leadership team is ready.</h1><p>One operating layer for strategy, growth, customers, operations and finance.</p></div><button className="primary" onClick={onChat}><Sparkles size={16}/> Ask AI CEO</button></div>

   <div className="ceoHero card"><div><span className="eyebrow">AI CEO · DAILY EXECUTIVE BRIEF</span><h2>Focus on retention, not reach.</h2><p>Revenue is healthy, but the fastest near-term opportunity is converting existing demand into repeat purchases. Your AI team has prepared four actions and estimated their business impact.</p><div className="heroActions"><button className="primary" onClick={onChat}>Review today's decisions <ArrowRight size={15}/></button><button className="secondary" onClick={()=>notify("Business plan opened")}>Open business plan</button></div></div><div className="ceoScore"><ShieldCheck size={21}/><b>84</b><span>BUSINESS HEALTH</span><small>↑ 6 points this month</small></div></div>

   <div className="sectionHead"><div><h2>Your AI leadership team</h2><p>Each agent owns a business outcome. All agents share the same business memory.</p></div></div>
   <div className="agentGrid">{departments.map(([name,desc,Icon])=><button className={`agent card ${name==="AI CEO"?"featured":""}`} key={name} onClick={onChat}><div className="agentIcon"><Icon size={18}/></div><div><b>{name}</b><span>{desc}</span></div><ChevronRight size={16}/></button>)}</div>

   <div className="sectionHead"><div><h2>Action Center</h2><p>AI recommendations become real work here. Nothing executes without your rules or approval.</p></div><button className="textBtn" onClick={()=>notify("Showing all pending actions")}>View all <ArrowRight size={15}/></button></div>
   <div className="actionGrid">{actions.map(a=><div className="card action" key={a.title}><div className="actionTop"><span className={`priority ${a.level.toLowerCase()}`}>{a.level}</span><span className="area">{a.area}</span></div><h3>{a.title}</h3><p>{a.why}</p><div className="impactRow"><span>Expected impact</span><b>{a.impact}</b></div><div className="recFoot"><button className="secondary" onClick={()=>notify(`${a.action} opened`)}>{a.action}</button><button className="iconBtn" onClick={()=>notify("Action added to approval queue")}><Clock3 size={16}/></button></div></div>)}</div>

   <div className="sectionHead"><div><h2>Business health</h2><p>Not just marketing metrics — the numbers that move the company.</p></div></div>
   <div className="metricGrid">{metrics.map(x=><div className="card metric" key={x[0]}><span>{x[0]}</span><b>{x[1]}</b><small className={x[2].startsWith("-")?"positive":"positive"}>{x[2]}</small></div>)}</div>

   <div className="sectionHead"><div><h2>Business Graph</h2><p>Your AI connects signals across customers, campaigns, sales, revenue and operations.</p></div><button className="textBtn" onClick={()=>notify("Business graph opened")}>Explore graph <ArrowRight size={15}/></button></div>
   <div className="card graph"><div className="graphNode mainNode"><Brain size={18}/><b>Business Brain</b><span>1 source of truth</span></div><div className="graphLine l1"/><div className="graphLine l2"/><div className="graphLine l3"/><div className="graphLine l4"/>{[["Customers",Users,"12,482"],["Marketing",Megaphone,"38 campaigns"],["Sales",TrendingUp,"₹4.2L pipeline"],["Operations",Workflow,"27 workflows"]].map(([n,I,v],i)=><div className={`graphNode child c${i+1}`} key={n as string}><I size={16}/><b>{n as string}</b><span>{v as string}</span></div>)}</div>

   <div className="sectionHead"><div><h2>Autopilot</h2><p>Move from recommendations to controlled execution.</p></div></div>
   <div className="autopilot card"><div><div className="eyebrow">AUTONOMY LEVEL</div><h3>Assisted mode</h3><p>AI prepares decisions and execution. You approve before money is spent, customers are contacted, or content is published.</p></div><div className="modeRow"><button className="mode">Copilot</button><button className="mode selected">Assisted</button><button className="mode">Autopilot</button></div><div className="guardrails"><span><Check size={13}/> Spend limit ₹10,000/week</span><span><Check size={13}/> Customer messages require approval</span><span><Check size={13}/> Content can auto-publish after approval</span></div></div>
 </section>
}

function Workspace({active,onChat,notify}:{active:string,onChat:()=>void,notify:(s:string)=>void}) {
 const titles:Record<string,[string,string,string[]]>={
  "Executive Briefing":["Executive Briefing","Your AI CEO's explanation of what changed, why it matters and what to do next.",["Revenue is up 18.4%","Repeat purchases are the biggest growth opportunity","Meta is outperforming Google on acquisition cost"]],
  "Action Center":["Action Center","Every recommendation, approval and autonomous action in one place.",["Needs approval","Scheduled","Completed","Rejected"]],
  "Business Brain":["Business Brain","The shared memory and context layer behind every AI executive.",["Brand & positioning","Customers & relationships","Products & pricing","Goals & KPIs","Financial context","SOPs & knowledge"]],
  "AI Leadership":["AI Leadership Team","Configure responsibilities, permissions, goals and autonomy for each AI executive.",["AI CEO","AI CMO","AI CRO","AI COO","AI CFO","Customer Success"]],
  "Growth Strategy":["Growth Strategy","A living growth plan that connects business goals to experiments and execution.",["Objectives","Growth levers","Experiments","Competitor intelligence","Quarterly plan","Market opportunities"]],
  "Campaigns":["Campaign Command Center","One campaign can orchestrate content, ads, email, WhatsApp and landing pages.",["Campaigns","Creative","Budget","Audience","Execution","Results"]],
  "Content Studio":["Content Studio","Create once, adapt everywhere, learn from every result.",["Ideas","AI Copy","Creative briefs","Repurpose","Approvals","Publishing"]],
  "CRM & Leads":["CRM & Leads","Customer data becomes context for the AI sales and marketing team.",["New leads","Qualified","Pipeline","Customers","Repeat customers","At-risk"]],
  "Conversations":["Conversations","WhatsApp, email and support signals become one customer memory.",["Inbox","WhatsApp","Email","Support","Sentiment","Follow-ups"]],
  "Analytics":["Executive Analytics","Ask questions in plain English and get decisions instead of dashboard hunting.",["Revenue","CAC","Conversion","Retention","Marketing","Sales"]],
  "Revenue Attribution":["Revenue Attribution","Trace revenue back through campaigns, channels, customers and actions.",["Customer journey","Campaign influence","Channel ROI","Cohorts","CAC","LTV"]],
  "Integrations":["Connected Business","Bring your existing stack into the Business Brain instead of replacing everything.",["Instagram & Meta","Google","WhatsApp","Email","Payments","Accounting"]],
  "Settings":["AI Governance","Control data, permissions, budgets, autonomy and approval policies.",["Business profile","Team","Permissions","AI preferences","Guardrails","Billing"]]
 };
 const [title,sub,items]=titles[active]||[active,"Your AI workspace.",["Overview","Actions","Insights"]];
 return <section className="content"><div className="pageHead"><div><div className="eyebrow">AI BUSINESS OS</div><h1>{title}</h1><p>{sub}</p></div><button className="primary" onClick={onChat}><Sparkles size={16}/> Ask AI</button></div><div className="genericHero card"><div><span className="eyebrow">INTELLIGENCE LAYER</span><h2>Understand → Decide → Execute → Learn.</h2><p>Every workspace is connected to the same Business Brain so actions are based on context, not isolated data.</p></div><div className="heroBadge"><b><RefreshCw size={14}/> Continuous learning</b><span>Last business sync 4 min ago</span></div></div><div className="sectionHead"><div><h2>Workspace modules</h2><p>Designed around outcomes, not software features.</p></div></div><div className="genericGrid">{items.map((x,i)=><button className="card genericCard" key={x} onClick={()=>notify(`${x} opened`)}><div className="genericIcon"><Sparkles size={16}/></div><div><h3>{x}</h3><p>{i%2===0?"AI-ready context and actions":"Insights, workflows and decisions"}</p></div><ChevronRight size={15}/></button>)}</div></section>
}

function AIPanel({close,notify}:{close:()=>void,notify:(s:string)=>void}){return <div className="aiPanel"><div className="aiHead"><div><Sparkles size={17}/><b>AI CEO · Business Brain</b></div><button className="iconBtn" onClick={close}><X/></button></div><div className="chatBody"><div className="aiBubble">I have analyzed your business context, recent performance and pending actions. What decision should we work on?</div><div className="userBubble">What should I do next?</div><div className="aiBubble"><b>My top 3 recommendations:</b><ol><li>Reactivate the 12 highest-value dormant customers.</li><li>Have Sales follow up with 27 high-intent leads today.</li><li>Move ₹5,000 from Google to Meta and monitor CAC for 72 hours.</li></ol><p className="aiExplain">I prioritized these because they combine high expected impact with low execution risk.</p><button className="primary" onClick={()=>notify("Decision package added to Action Center")}>Review & approve <ArrowRight size={15}/></button></div></div><div className="chatInput"><input placeholder="Ask your AI leadership team..."/><button className="primary"><Send size={16}/></button></div></div>}
