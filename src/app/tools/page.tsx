import Link from 'next/link';
const tools=[
["??","Code Playground","Write and execute code","/playground"],
["???","Learning Roadmap","Explore programming paths","/roadmap"],
["??","Coding Quizzes","Test your programming knowledge","/quiz"],
["??","Flashcards","Revise important concepts","/flashcards"],
["??","Developer Notes","Save ideas and notes","/notes"],
["??","Code Snippets","Store reusable code","/snippets"],
["??","Focus Timer","Stay productive while learning","/focus"],
["??","Study Planner","Organize learning goals","/planner"],
["??","Certificates","Generate achievement certificates","/certificates"],
["??","Challenges","Practice coding challenges","/challenges"],
["??","DSA Practice","Improve problem-solving skills","/dsa"],
["??","Courses","Continue structured learning","/learn"],
["??","AI Tutor","Get programming guidance","/tutor"],
["??","Projects","Build practical projects","/projects"],
["??","Career Preparation","Prepare for your career","/career"],
["??","Interview Practice","Prepare for interviews","/interview"],
["??","Achievements","View your achievements","/achievements"]
];
export default function ToolsPage(){
return <main className="min-h-screen bg-[#0b1410] px-4 py-10 text-white sm:px-8"><div className="mx-auto max-w-6xl">
<Link href="/" className="text-emerald-400">? Home</Link>
<header className="mt-8"><p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">Your developer workspace</p><h1 className="mt-3 text-4xl font-bold">Everything in one place.</h1><p className="mt-3 text-slate-400">Learn, practise, build and prepare for your future.</p></header>
<div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{tools.map(([icon,name,description,href])=><Link key={href} href={href} className="group rounded-2xl border border-white/10 bg-[#14221a] p-5 transition hover:-translate-y-1 hover:border-emerald-500"><span className="text-3xl">{icon}</span><h2 className="mt-4 text-lg font-bold group-hover:text-emerald-300">{name}</h2><p className="mt-2 text-sm text-slate-400">{description}</p><p className="mt-5 text-sm font-semibold text-emerald-400">Open tool ?</p></Link>)}</div>
</div></main>
}
