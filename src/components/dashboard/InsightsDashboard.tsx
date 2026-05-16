import { useStore, Note } from "@/store/useStore";
import { useMemo } from "react";
import { motion } from "framer-motion";
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, 
  LineChart, Line, Area, AreaChart 
} from "recharts";
import { 
  Activity, Sparkles, Tags, FileText, TrendingUp, Calendar, Clock, ChevronRight, Archive 
} from "lucide-react";
import { format, subDays, isSameDay, startOfDay } from "date-fns";

export default function InsightsDashboard() {
  const { notes, setActiveNote } = useStore();

  // Derived Statistics
  const stats = useMemo(() => {
    const totalNotes = notes.length;
    const aiEnhanced = notes.filter(n => n.aiSummary || n.aiActionItems).length;
    const archived = notes.filter(n => n.archived).length;
    
    // Tag distribution
    const tagCounts: Record<string, number> = {};
    notes.forEach(n => {
      n.tags.forEach(t => {
        tagCounts[t] = (tagCounts[t] || 0) + 1;
      });
    });
    
    const topTags = Object.entries(tagCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({ name, count }));

    // Weekly Activity
    const today = startOfDay(new Date());
    const last7Days = Array.from({ length: 7 }).map((_, i) => subDays(today, 6 - i));
    
    const weeklyData = last7Days.map(date => {
      const edits = notes.filter(n => isSameDay(new Date(n.updatedAt), date)).length;
      return {
        date: format(date, "EEE"),
        fullDate: format(date, "MMM d"),
        edits
      };
    });

    const recentActivity = [...notes]
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      .slice(0, 8);

    return { totalNotes, aiEnhanced, archived, topTags, weeklyData, recentActivity };
  }, [notes]);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background border border-foreground/10 shadow-xl rounded-2xl p-4">
          <p className="text-sm font-semibold mb-1">{payload[0].payload.fullDate || label}</p>
          <p className="text-foreground/70 text-sm">
            <span className="font-medium text-foreground">{payload[0].value}</span> notes edited
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar p-8 md:p-12 lg:p-16 h-full bg-[hsl(40_15%_95%)]">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="max-w-6xl mx-auto space-y-12"
      >
        <header className="mb-8">
          <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl font-light tracking-tight mb-4">
            Productivity <span className="font-medium text-foreground/40 italic">Insights</span>
          </motion.h1>
          <motion.p variants={itemVariants} className="text-foreground/50 text-xl font-light">
            Understand your writing habits and workspace activity.
          </motion.p>
        </header>

        {/* Top Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: "Total Notes", value: stats.totalNotes, icon: FileText, trend: "+12% this week" },
            { label: "AI Enhanced", value: stats.aiEnhanced, icon: Sparkles, trend: `${Math.round((stats.aiEnhanced / (stats.totalNotes || 1)) * 100)}% of library` },
            { label: "Tags Created", value: Object.keys(stats.topTags).length, icon: Tags, trend: "Highly organized" },
            { label: "Archived", value: stats.archived, icon: Archive, trend: "Clean workspace" },
          ].map((stat, i) => (
            <motion.div key={i} variants={itemVariants} className="bg-background rounded-[32px] p-8 border border-foreground/5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500">
              <div className="flex items-center justify-between mb-8">
                <div className="w-12 h-12 rounded-full bg-foreground/5 flex items-center justify-center">
                  <stat.icon className="w-5 h-5 text-foreground/60" />
                </div>
                <TrendingUp className="w-4 h-4 text-green-600/60" />
              </div>
              <h3 className="text-5xl font-light tracking-tight mb-2">{stat.value}</h3>
              <p className="text-sm font-semibold tracking-widest uppercase text-foreground/40 mb-2">{stat.label}</p>
              <p className="text-xs text-foreground/30 font-medium">{stat.trend}</p>
            </motion.div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Weekly Activity Area Chart */}
          <motion.div variants={itemVariants} className="lg:col-span-2 bg-background rounded-[40px] p-8 md:p-10 border border-foreground/5 shadow-sm">
            <div className="flex items-center gap-3 mb-10">
              <Activity className="w-5 h-5 text-foreground/40" />
              <h2 className="text-xl font-medium tracking-tight">Weekly Activity</h2>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={stats.weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorEdits" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(240, 10%, 12%)" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="hsl(240, 10%, 12%)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis 
                    dataKey="date" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: 'hsl(var(--foreground), 0.4)', fontSize: 12, fontWeight: 500 }}
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: 'hsl(var(--foreground), 0.4)', fontSize: 12 }}
                  />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: 'transparent' }} />
                  <Area 
                    type="monotone" 
                    dataKey="edits" 
                    stroke="hsl(240, 10%, 12%)" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorEdits)" 
                    activeDot={{ r: 6, fill: "hsl(240, 10%, 12%)", stroke: "#fff", strokeWidth: 3 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Top Tags Bar Chart */}
          <motion.div variants={itemVariants} className="bg-background rounded-[40px] p-8 md:p-10 border border-foreground/5 shadow-sm">
            <div className="flex items-center gap-3 mb-10">
              <Tags className="w-5 h-5 text-foreground/40" />
              <h2 className="text-xl font-medium tracking-tight">Top Tags</h2>
            </div>
            {stats.topTags.length > 0 ? (
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats.topTags} layout="vertical" margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                    <XAxis type="number" hide />
                    <YAxis 
                      dataKey="name" 
                      type="category" 
                      axisLine={false} 
                      tickLine={false} 
                      width={80}
                      tick={{ fill: 'hsl(var(--foreground), 0.7)', fontSize: 13, fontWeight: 500 }}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(var(--foreground), 0.02)' }} />
                    <Bar dataKey="count" radius={[0, 8, 8, 0]} barSize={24}>
                      {stats.topTags.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill="hsl(240, 10%, 12%)" fillOpacity={0.8 - (index * 0.1)} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-foreground/40 text-sm">
                No tags created yet
              </div>
            )}
          </motion.div>
        </div>

        {/* Activity Timeline */}
        <motion.div variants={itemVariants} className="bg-background rounded-[40px] p-8 md:p-12 border border-foreground/5 shadow-sm">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-foreground/40" />
              <h2 className="text-xl font-medium tracking-tight">Recent Activity</h2>
            </div>
          </div>
          
          <div className="space-y-6 relative before:absolute before:inset-y-0 before:left-[19px] before:w-px before:bg-foreground/10">
            {stats.recentActivity.map((note) => (
              <div key={note.id} className="relative flex gap-6 group cursor-pointer" onClick={() => setActiveNote(note.id)}>
                <div className="w-10 h-10 rounded-full bg-background border-2 border-foreground/10 flex items-center justify-center shrink-0 group-hover:border-foreground/30 transition-colors z-10">
                  <div className="w-2 h-2 rounded-full bg-foreground/20 group-hover:bg-foreground/50 transition-colors" />
                </div>
                <div className="flex-1 bg-foreground/[0.02] hover:bg-foreground/[0.04] transition-colors rounded-3xl p-6 border border-foreground/5">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
                    <h4 className="text-lg font-medium">{note.title || "Untitled"}</h4>
                    <span className="text-xs font-medium uppercase tracking-widest text-foreground/40">
                      {format(new Date(note.updatedAt), "MMM d, h:mm a")}
                    </span>
                  </div>
                  {note.aiSummary ? (
                    <div className="flex items-start gap-2 mt-4 text-sm text-foreground/60 leading-relaxed bg-foreground/5 p-4 rounded-2xl">
                      <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-foreground/40" />
                      <p className="font-medium line-clamp-2">{note.aiSummary}</p>
                    </div>
                  ) : (
                    <p className="text-sm text-foreground/50 line-clamp-2 leading-relaxed">
                      {(note.content || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim() || "No content"}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </motion.div>
    </div>
  );
}
