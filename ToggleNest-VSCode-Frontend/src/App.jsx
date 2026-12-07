import React, { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard, FolderKanban, CheckSquare, Columns3, CalendarDays, History,
  Users, ChartNoAxesColumn, Settings, Search, Bell, Plus, ChevronDown, Menu, X,
  Folder, CircleCheck, Clock3, Monitor, Smartphone, Megaphone, ShoppingCart,
  Calendar, Trash2, Pencil, MoreHorizontal, ArrowUpRight, ArrowDownRight
} from "lucide-react";

const starterProjects = [
  { id:"p1", name:"Website Redesign", description:"Refresh the company website experience.", progress:80, tasks:15, done:12, due:"2026-05-25", status:"On Track", color:"purple", icon:"monitor" },
  { id:"p2", name:"Mobile App Development", description:"Build the mobile application and API integrations.", progress:60, tasks:15, done:9, due:"2026-06-10", status:"At Risk", color:"blue", icon:"phone" },
  { id:"p3", name:"Marketing Campaign", description:"Plan and publish the next campaign.", progress:40, tasks:10, done:4, due:"2026-06-05", status:"Behind", color:"green", icon:"megaphone" },
  { id:"p4", name:"E-commerce Platform", description:"Create a simple online shopping platform.", progress:70, tasks:20, done:14, due:"2026-06-20", status:"On Track", color:"orange", icon:"cart" },
  { id:"p5", name:"College Management System", description:"Manage academic and administrative workflows.", progress:30, tasks:10, done:3, due:"2026-07-15", status:"Behind", color:"pink", icon:"folder" }
];
const starterTasks = [
  {id:"t1",title:"Setup project repository",project:"Website Redesign",status:"To-Do",priority:"High",due:"2026-05-22",assignee:"Aditya Patil"},
  {id:"t2",title:"Design login page",project:"Website Redesign",status:"To-Do",priority:"Medium",due:"2026-05-24",assignee:"Sneha Jadhav"},
  {id:"t3",title:"Create product listing page",project:"E-commerce Platform",status:"To-Do",priority:"Low",due:"2026-05-26",assignee:"Rohit Sharma"},
  {id:"t4",title:"Build API endpoints",project:"Mobile App Development",status:"In Progress",priority:"High",due:"2026-05-21",assignee:"Rohit Sharma"},
  {id:"t5",title:"Implement authentication",project:"Mobile App Development",status:"In Progress",priority:"High",due:"2026-05-23",assignee:"Aditya Patil"},
  {id:"t6",title:"Content for social media",project:"Marketing Campaign",status:"In Progress",priority:"Medium",due:"2026-05-27",assignee:"Sneha Jadhav"},
  {id:"t7",title:"UI/UX wireframes",project:"Website Redesign",status:"Done",priority:"Medium",due:"2026-05-18",assignee:"Aditya Patil"},
  {id:"t8",title:"Database schema design",project:"College Management System",status:"Done",priority:"High",due:"2026-05-16",assignee:"Rohit Sharma"},
  {id:"t9",title:"Payment gateway integration",project:"E-commerce Platform",status:"Done",priority:"High",due:"2026-05-20",assignee:"Sneha Jadhav"}
];
const team = [
  {name:"Aditya Patil",role:"Admin",initials:"AP",color:"purple",workload:80,count:"8 / 10"},
  {name:"Sneha Jadhav",role:"Team Member",initials:"SJ",color:"green",workload:60,count:"6 / 10"},
  {name:"Rohit Sharma",role:"Team Member",initials:"RS",color:"blue",workload:40,count:"4 / 10"},
  {name:"Rutuja Gawade",role:"Team Member",initials:"RG",color:"pink",workload:30,count:"3 / 10"}
];
const initialActivity = [
  {id:1,initials:"AP",name:"Aditya Patil",text:'moved task "Login Page UI" to In Progress in Website Redesign',time:"10 minutes ago",color:"purple"},
  {id:2,initials:"SJ",name:"Sneha Jadhav",text:'completed task "Database Schema Design" in College Management System',time:"1 hour ago",color:"green"},
  {id:3,initials:"RS",name:"Rohit Sharma",text:'created a new task "Payment Gateway Integration" in E-commerce Platform',time:"2 hours ago",color:"blue"}
];
const getSaved = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; } };
const fmtDate = d => d ? new Date(d+"T00:00:00").toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"}) : "Not set";
const initials = name => name.split(" ").map(x=>x[0]).slice(0,2).join("").toUpperCase();
const projectIcon = type => ({monitor:<Monitor/>,phone:<Smartphone/>,megaphone:<Megaphone/>,cart:<ShoppingCart/>}[type] || <Folder/>);

export default function App(){
  const [projects,setProjects] = useState(()=>getSaved("tn_projects",starterProjects));
  const [tasks,setTasks] = useState(()=>getSaved("tn_tasks",starterTasks));
  const [activities,setActivities] = useState(()=>getSaved("tn_activity",initialActivity));
  const [page,setPage] = useState("Dashboard");
  const [search,setSearch] = useState("");
  const [modal,setModal] = useState("");
  const [editing,setEditing] = useState(null);
  const [toast,setToast] = useState("");
  const [mobileOpen,setMobileOpen] = useState(false);
  const [projectFilter,setProjectFilter] = useState("All Projects");
  const [taskForm,setTaskForm] = useState({title:"",project:"",status:"To-Do",priority:"Medium",due:"",assignee:"Rutuja Gawade"});
  const [projectForm,setProjectForm] = useState({name:"",description:"",due:"",color:"purple",icon:"folder"});
  useEffect(()=>localStorage.setItem("tn_projects",JSON.stringify(projects)),[projects]);
  useEffect(()=>localStorage.setItem("tn_tasks",JSON.stringify(tasks)),[tasks]);
  useEffect(()=>localStorage.setItem("tn_activity",JSON.stringify(activities)),[activities]);
  useEffect(()=>{if(toast){const t=setTimeout(()=>setToast(""),2600);return()=>clearTimeout(t)}},[toast]);

  const totalTasks = tasks.length;
  const doneTasks = tasks.filter(t=>t.status==="Done").length;
  const pendingTasks = totalTasks-doneTasks;
  const inProgress = tasks.filter(t=>t.status==="In Progress").length;
  const filteredProjects = projects.filter(p=>p.name.toLowerCase().includes(search.toLowerCase()));
  const filteredTasks = tasks.filter(t=>(t.title+" "+t.project+" "+t.assignee).toLowerCase().includes(search.toLowerCase()));
  const log = (text) => setActivities(a=>[{id:Date.now(),initials:"RG",name:"Rutuja Gawade",text,time:"Just now",color:"pink"},...a].slice(0,8));
  const moveTask = (id,status) => {
    const task=tasks.find(t=>t.id===id); if(!task)return;
    setTasks(a=>a.map(t=>t.id===id?{...t,status}:t)); log(`moved task "${task.title}" to ${status}`);
    setToast("Task status updated");
  };
  const saveProject = e => {
    e.preventDefault();
    if(!projectForm.name.trim()){setToast("Enter a project name");return}
    if(editing){setProjects(a=>a.map(p=>p.id===editing.id?{...p,...projectForm}:p));setToast("Project updated");}
    else {setProjects(a=>[...a,{...projectForm,id:"p"+Date.now(),progress:0,tasks:0,done:0,status:"On Track"}]);setToast("Project created");}
    setModal("");setEditing(null);setProjectForm({name:"",description:"",due:"",color:"purple",icon:"folder"});
  };
  const saveTask = e => {
    e.preventDefault();
    if(!taskForm.title.trim()||!taskForm.project){setToast("Enter task title and select a project");return}
    if(editing){setTasks(a=>a.map(t=>t.id===editing.id?{...taskForm,id:editing.id}:t));setToast("Task updated");}
    else {setTasks(a=>[{...taskForm,id:"t"+Date.now()},...a]);log(`created task "${taskForm.title}" in ${taskForm.project}`);setToast("Task created");}
    setModal("");setEditing(null);setTaskForm({title:"",project:projects[0]?.name||"",status:"To-Do",priority:"Medium",due:"",assignee:"Rutuja Gawade"});
  };
  const deleteTask = id => {setTasks(a=>a.filter(t=>t.id!==id));setToast("Task deleted");};
  const deleteProject = id => {const p=projects.find(x=>x.id===id);setProjects(a=>a.filter(x=>x.id!==id));setTasks(a=>a.filter(t=>t.project!==p?.name));setToast("Project and its tasks deleted");};
  const openProject = p => {setEditing(p);setProjectForm({name:p.name,description:p.description||"",due:p.due||"",color:p.color||"purple",icon:p.icon||"folder"});setModal("project");};
  const openTask = t => {setEditing(t);setTaskForm({title:t.title,project:t.project,status:t.status,priority:t.priority,due:t.due,assignee:t.assignee});setModal("task");};
  const nav = [
    ["Dashboard",LayoutDashboard],["Projects",FolderKanban],["Tasks",CheckSquare],["Kanban Board",Columns3],
    ["Calendar",CalendarDays],["Activity Log",History],["Team Members",Users],["Reports",ChartNoAxesColumn],["Settings",Settings]
  ];
  const dueTasks = tasks.filter(t=>t.due).sort((a,b)=>a.due.localeCompare(b.due)).slice(0,4);
  const pageTitle = page==="Dashboard"?"Good Morning, Rutuja! 👋":page;
  const projectTaskCounts = name => tasks.filter(t=>t.project===name).length;

  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen?"open":""}`}>
      <div className="brand"><div className="brand-mark"><CheckSquare size={25}/></div><div><b>ToggleNest</b><small>Plan · Organise · Execute</small></div><button className="mobile-close" onClick={()=>setMobileOpen(false)}><X/></button></div>
      <nav>{nav.map(([label,Icon])=><button key={label} className={`nav-item ${page===label?"active":""}`} onClick={()=>{setPage(label);setMobileOpen(false)}}><Icon size={19}/><span>{label}</span></button>)}</nav>
      <div className="sidebar-user"><div className="avatar pink">RG</div><div><b>Rutuja Gawade</b><small>Team Member</small></div><ChevronDown size={16}/></div>
    </aside>
    {mobileOpen&&<div className="scrim" onClick={()=>setMobileOpen(false)}/>}
    <main className="main">
      <header className="topbar"><button className="mobile-menu" onClick={()=>setMobileOpen(true)}><Menu/></button><div className="welcome"><h1>{pageTitle}</h1><p>{page==="Dashboard"?"Here's what's happening with your projects today.":"Manage your workspace and keep your team moving."}</p></div>
        <div className="top-actions"><label className="search"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search projects, tasks, or team members..."/></label><button className="icon-button notification" title="Notifications" onClick={()=>setToast("You're all caught up!") }><Bell/><i>3</i></button><div className="top-profile"><div className="avatar purple">RG</div><b>Rutuja Gawade</b><ChevronDown size={15}/></div></div>
      </header>
      <div className="content">
        {page==="Dashboard"&&<Dashboard projects={projects} tasks={tasks} members={team} activities={activities} dueTasks={dueTasks} doneTasks={doneTasks} pendingTasks={pendingTasks} inProgress={inProgress} onPage={setPage} onMove={moveTask} onAddTask={()=>{setEditing(null);setTaskForm({title:"",project:projects[0]?.name||"",status:"To-Do",priority:"Medium",due:"",assignee:"Rutuja Gawade"});setModal("task")}} />}
        {page==="Projects"&&<section className="panel full-panel"><div className="section-head"><div><h2>All Projects</h2><p>Manage project details, deadlines and progress.</p></div><button className="primary" onClick={()=>{setEditing(null);setProjectForm({name:"",description:"",due:"",color:"purple",icon:"folder"});setModal("project")}}><Plus size={17}/> New Project</button></div><div className="project-grid">{filteredProjects.map(p=><article className="project-card" key={p.id}><div className={`project-symbol ${p.color}`}>{projectIcon(p.icon)}</div><div className="project-card-actions"><button onClick={()=>openProject(p)} title="Edit"><Pencil size={15}/></button><button onClick={()=>deleteProject(p.id)} title="Delete"><Trash2 size={15}/></button></div><h3>{p.name}</h3><p>{p.description}</p><div className="progress-line"><span style={{width:p.progress+"%"}} className={p.color}/></div><div className="meta-line"><span>{p.progress}% complete</span><span>{projectTaskCounts(p.name)} tasks</span></div><div className="meta-line"><span>Due {fmtDate(p.due)}</span><Status status={p.status}/></div></article>)}</div></section>}
        {page==="Tasks"&&<section className="panel full-panel"><div className="section-head"><div><h2>All Tasks</h2><p>Create, assign and track work across projects.</p></div><button className="primary" onClick={()=>{setEditing(null);setTaskForm({title:"",project:projects[0]?.name||"",status:"To-Do",priority:"Medium",due:"",assignee:"Rutuja Gawade"});setModal("task")}}><Plus size={17}/> New Task</button></div><TaskTable tasks={filteredTasks} onEdit={openTask} onDelete={deleteTask} onMove={moveTask}/></section>}
        {page==="Kanban Board"&&<Kanban tasks={filteredTasks} onMove={moveTask} onEdit={openTask}/>}
        {page==="Calendar"&&<section className="panel full-panel"><div className="section-head"><div><h2>Upcoming deadlines</h2><p>Tasks ordered by due date.</p></div></div><div className="deadline-list">{dueTasks.map(t=><div className="deadline-row" key={t.id}><div className="deadline-icon"><Calendar/></div><div className="grow"><b>{t.title}</b><small>{t.project} · {t.assignee}</small></div><div className="date-label">{fmtDate(t.due)}</div><Status status={t.status}/></div>)}</div></section>}
        {page==="Activity Log"&&<section className="panel full-panel"><div className="section-head"><div><h2>Recent Activity</h2><p>Updates and actions from your team.</p></div></div><ActivityFeed activities={activities}/></section>}
        {page==="Team Members"&&<section className="panel full-panel"><div className="section-head"><div><h2>Team Members</h2><p>Workload overview for your team.</p></div></div><div className="member-grid">{team.map(m=><article className="member-card" key={m.name}><div className={`avatar large ${m.color}`}>{m.initials}</div><h3>{m.name}</h3><p>{m.role}</p><div className="progress-line"><span style={{width:m.workload+"%"}} className={m.color}/></div><div className="meta-line"><span>{m.workload}% workload</span><span>{m.count} tasks</span></div></article>)}</div></section>}
        {page==="Reports"&&<div className="dashboard-grid"><section className="panel"><div className="section-head"><h2>Project Summary</h2></div><div className="report-stats"><div><b>{projects.length}</b><span>Total projects</span></div><div><b>{totalTasks}</b><span>Total tasks</span></div><div><b>{doneTasks}</b><span>Completed</span></div><div><b>{pendingTasks}</b><span>Pending</span></div></div><ProjectTable projects={projects} onEdit={openProject}/></section><section className="panel"><h2>Task Status</h2><Donut tasks={tasks}/></section></div>}
        {page==="Settings"&&<section className="panel full-panel"><h2>Settings</h2><p className="muted">Workspace preferences for ToggleNest.</p><div className="settings-row"><div><b>Workspace name</b><small>ToggleNest · Team Task and Workflow Management Platform</small></div><span className="pill">Active</span></div><div className="settings-row"><div><b>Signed in as</b><small>Rutuja Gawade · Team Member</small></div><span className="pill">Member</span></div><div className="settings-row"><div><b>Local demo data</b><small>Changes are saved in this browser using local storage.</small></div><button className="secondary" onClick={()=>{localStorage.clear();setProjects(starterProjects);setTasks(starterTasks);setActivities(initialActivity);setToast("Demo data reset")}}>Reset demo data</button></div></section>}
        <footer><b>ToggleNest</b><span>Team Task and Workflow Management Platform</span><em>Better Teams • Bigger Goals</em></footer>
      </div>
    </main>
    {modal&&<div className="modal-backdrop" onClick={()=>setModal("")}><div className="modal" onClick={e=>e.stopPropagation()}><div className="modal-head"><h2>{modal==="project"?(editing?"Edit Project":"Create New Project"):(editing?"Edit Task":"Create New Task")}</h2><button onClick={()=>setModal("")}><X/></button></div>
      {modal==="project"?<form onSubmit={saveProject} className="form"><label>Project name<input required value={projectForm.name} onChange={e=>setProjectForm({...projectForm,name:e.target.value})} placeholder="e.g. Website Redesign"/></label><label>Description<textarea value={projectForm.description} onChange={e=>setProjectForm({...projectForm,description:e.target.value})} placeholder="What is this project about?"/></label><label>Due date<input type="date" value={projectForm.due} onChange={e=>setProjectForm({...projectForm,due:e.target.value})}/></label><div className="form-actions"><button type="button" className="secondary" onClick={()=>setModal("")}>Cancel</button><button className="primary">{editing?"Save Changes":"Create Project"}</button></div></form>
      :<form onSubmit={saveTask} className="form"><label>Task title<input required value={taskForm.title} onChange={e=>setTaskForm({...taskForm,title:e.target.value})} placeholder="Enter task title"/></label><label>Project<select required value={taskForm.project} onChange={e=>setTaskForm({...taskForm,project:e.target.value})}>{projects.map(p=><option key={p.id}>{p.name}</option>)}</select></label><div className="form-two"><label>Status<select value={taskForm.status} onChange={e=>setTaskForm({...taskForm,status:e.target.value})}>{["To-Do","In Progress","Done"].map(s=><option>{s}</option>)}</select></label><label>Priority<select value={taskForm.priority} onChange={e=>setTaskForm({...taskForm,priority:e.target.value})}>{["Low","Medium","High"].map(s=><option>{s}</option>)}</select></label></div><div className="form-two"><label>Due date<input type="date" value={taskForm.due} onChange={e=>setTaskForm({...taskForm,due:e.target.value})}/></label><label>Assign to<select value={taskForm.assignee} onChange={e=>setTaskForm({...taskForm,assignee:e.target.value})}>{team.map(m=><option>{m.name}</option>)}</select></label></div><div className="form-actions"><button type="button" className="secondary" onClick={()=>setModal("")}>Cancel</button><button className="primary">{editing?"Save Changes":"Create Task"}</button></div></form>}
    </div></div>}
    {toast&&<div className="toast">{toast}</div>}
  </div>;
}

function Status({status}){const cls=status==="On Track"?"track":status==="At Risk"?"risk":status==="Done"?"done":status==="In Progress"?"progress":"behind";return <span className={`status ${cls}`}>{status}</span>}
function Progress({value,color}){return <div className="progress-line"><span className={color||"purple"} style={{width:value+"%"}}/></div>}
function ProjectTable({projects,onEdit}){return <div className="table-wrap"><table><thead><tr><th>Project</th><th>Progress</th><th>Tasks</th><th>Due Date</th><th>Status</th></tr></thead><tbody>{projects.map(p=><tr key={p.id}><td><span className={`table-icon ${p.color}`}>{projectIcon(p.icon)}</span>{p.name}</td><td><div className="progress-cell"><Progress value={p.progress} color={p.color}/><span>{p.progress}%</span></div></td><td>{p.done} / {p.tasks}</td><td>{fmtDate(p.due)}</td><td><Status status={p.status}/></td></tr>)}</tbody></table></div>}
function Donut({tasks}){const counts=["To-Do","In Progress","Done"].map(s=>tasks.filter(t=>t.status===s).length);const total=tasks.length||1;const p1=counts[0]/total*100,p2=counts[1]/total*100;return <div className="donut-wrap"><div className="donut" style={{background:`conic-gradient(#a66bf1 0 ${p1}%,#4389f5 ${p1}% ${p1+p2}%,#51c985 ${p1+p2}% 100%)`}}><div><b>{tasks.length}</b><span>Total Tasks</span></div></div><div className="legend">{["To-Do","In Progress","Done"].map((s,i)=><div><i className={`dot dot-${i}`}/><span>{s}</span><b>{counts[i]} ({Math.round(counts[i]/total*100)}%)</b></div>)}</div></div>}
function Dashboard({projects,tasks,members,activities,dueTasks,doneTasks,pendingTasks,inProgress,onPage,onMove,onAddTask}){
 const totals=[["Total Projects",projects.length,"1 this month","purple",Folder],["Completed Tasks",doneTasks,"25% this week","green",CircleCheck],["Pending Tasks",pendingTasks,"14% this week","orange",Clock3],["Team Members",members.length,"No change","blue",Users]];
 return <><div className="stats-grid">{totals.map(([label,num,change,color,Icon],i)=><div className="stat-card"><div className={`stat-icon ${color}`}><Icon size={27}/></div><div className="stat-info"><span>{label}</span><b>{num}</b><small className={i===2?"red":"positive"}>{i===3?"—":i===2?<ArrowUpRight size={14}/>:<ArrowUpRight size={14}/>} {change}</small></div></div>)}</div>
 <div className="dashboard-grid"><div className="left-column"><section className="panel"><div className="section-head"><h2>Project Overview</h2><button className="text-button" onClick={()=>onPage("Projects")}>View all <ArrowUpRight size={14}/></button></div><ProjectTable projects={projects.slice(0,5)}/></section>
 <section className="panel"><div className="section-head"><h2>Kanban Board</h2><button className="text-button" onClick={()=>onPage("Kanban Board")}>View All</button></div><Kanban tasks={tasks.slice(0,9)} onMove={onMove} compact/></section></div>
 <div className="right-column"><section className="panel"><div className="section-head"><h2>Project Progress</h2><span className="period">This Month <ChevronDown size={14}/></span></div><Donut tasks={tasks}/></section>
 <section className="panel"><div className="section-head"><h2>Upcoming Deadlines</h2><button className="text-button" onClick={()=>onPage("Calendar")}>View Calendar</button></div><div className="deadline-list">{dueTasks.slice(0,3).map((t,i)=><div className="deadline-row"><div className={`deadline-icon tone-${i}`}><Calendar/></div><div className="grow"><b>{t.title}</b><small>{t.project}</small></div><div className="date-label">{fmtDate(t.due)}</div></div>)}</div></section>
 <section className="panel"><div className="section-head"><h2>Team Activity</h2><button className="text-button" onClick={()=>onPage("Activity Log")}>View All</button></div><ActivityFeed activities={activities.slice(0,4)}/></section>
 <section className="panel"><div className="section-head"><h2>Team Workload</h2><button className="text-button" onClick={()=>onPage("Team Members")}>View all</button></div>{members.slice(0,3).map(m=><div className="workload-row"><div className={`avatar small ${m.color}`}>{m.initials}</div><b>{m.name}</b><Progress value={m.workload} color={m.color}/><span>{m.workload}%</span></div>)}</section></div></div></>;
}
function Kanban({tasks,onMove,onEdit,compact=false}){const columns=["To-Do","In Progress","Done"];return <div className={`kanban ${compact?"compact":""}`}>{columns.map((col,i)=><section className={`kanban-column col-${i}`} key={col}><div className="kanban-head"><b>{col}</b><span>{tasks.filter(t=>t.status===col).length}</span></div>{tasks.filter(t=>t.status===col).map(t=><article className="task-card" key={t.id}><div className="task-card-top"><b>{t.title}</b><button onClick={()=>onEdit?.(t)} title="Edit task"><MoreHorizontal size={16}/></button></div><span className="project-chip">{t.project}</span><div className="task-card-foot"><small><Calendar size={12}/>{fmtDate(t.due)}</small><select aria-label="Change task status" value={t.status} onChange={e=>onMove(t.id,e.target.value)}><option>To-Do</option><option>In Progress</option><option>Done</option></select></div></article>)}</section>)}</div>}
function TaskTable({tasks,onEdit,onDelete,onMove}){return <div className="table-wrap"><table><thead><tr><th>Task</th><th>Project</th><th>Assignee</th><th>Priority</th><th>Due Date</th><th>Status</th><th>Actions</th></tr></thead><tbody>{tasks.map(t=><tr key={t.id}><td><b>{t.title}</b></td><td>{t.project}</td><td>{t.assignee}</td><td><span className={`priority ${t.priority.toLowerCase()}`}>{t.priority}</span></td><td>{fmtDate(t.due)}</td><td><select className="status-select" value={t.status} onChange={e=>onMove(t.id,e.target.value)}><option>To-Do</option><option>In Progress</option><option>Done</option></select></td><td><button className="table-action" onClick={()=>onEdit(t)}><Pencil size={15}/></button><button className="table-action danger" onClick={()=>onDelete(t.id)}><Trash2 size={15}/></button></td></tr>)}</tbody></table>{!tasks.length&&<p className="empty">No tasks found.</p>}</div>}
function ActivityFeed({activities}){return <div className="activity-list">{activities.map(a=><div className="activity-row" key={a.id}><div className={`avatar small ${a.color}`}>{a.initials}</div><div className="grow"><b>{a.name}</b><p>{a.text}</p></div><small>{a.time}</small></div>)}</div>}
