import { ArrowDownRight, ArrowUpRight, Battery, Calendar, Car, Gauge } from "lucide-react";

const StatsGrid = ({data}) => {

  if(!data || data.length===0) return null;

  // --Dynamic values --

  const totalEVs = data.length;

  const uniqueMakes = [...new Set(data.map(d=>d.Make))].length;

  const avgRange = (
    data.reduce((sum,d)=> sum+(d["Electric Range"] || 0),0)/ totalEVs
  ).toFixed(1);

  const commonYear = Object.entries(
    data.reduce((acc,d)=>{
      acc[d["Model Year"]] = (acc[d["Model Year"]] || 0)+1;
      return acc;
    },{})
  ).sort((a,b)=> b[1]-a[1])[0][0];



  const getYearlyGrowth = (data) => {
  const yearCounts = data.reduce((acc, d) => {
    acc[d["Model Year"]] = (acc[d["Model Year"]] || 0) + 1;
    return acc;
  }, {});

  const years = Object.keys(yearCounts).map(Number).sort((a, b) => a - b);
  if (years.length < 2) return null;

  const lastYear = years[years.length - 1];
  const prevYear = years[years.length - 2];

  const lastYearCount = yearCounts[lastYear];
  const prevYearCount = yearCounts[prevYear];

  const change = ((lastYearCount - prevYearCount) / prevYearCount) * 100;

  return {
    change: `${change.toFixed(1)}%`,
    trend: change >= 0 ? "up" : "down",
  };
};

const yearlyGrowth = getYearlyGrowth(data);

  const stats = [
  {
    title: "Total EVs",
    value: totalEVs.toLocaleString(),
    change: yearlyGrowth?.change || "N/A",
    trend: yearlyGrowth?.trend || "up",
    icon: Car,
    color: "from-emerald-500 to-teal-600",
    bgColor: "bg-emerald-50 dark:bg-emerald-900/20",
    textColor: "text-emerald-600 dark:text-emerald-400",
  },
  {
    title: "Unique Makes",
    value: uniqueMakes,
    change: "+8.2%",
    trend: "up",
    icon: Battery,
    color: "from-blue-500 to-indigo-600",
    bgColor: "bg-blue-50 dark:bg-blue-900/20",
    textColor: "text-blue-600 dark:text-blue-400",
  }, // ✅ missing comma added here
  {
    title: "Avg. Range",
    value: `${avgRange} mi`,
    change: "+15.3%",
    trend: "up",
    icon: Gauge,
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-50 dark:bg-purple-900/20",
    textColor: "text-purple-600 dark:text-purple-400",
  },
  {
    title: "Most Common Year",
    value: commonYear,
    change: "-2.12%",
    trend: "down",
    icon: Calendar,
    color: "from-orange-500 to-rose-500",
    bgColor: "bg-orange-50 dark:bg-orange-900/20",
    textColor: "text-orange-600 dark:text-orange-400",
  }
];
  
  // ---Stats config ---


    return(
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4"> 
            {stats.map((stats,index)=>{
             return(  <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border     rk:hover:shadow-slate-900/20 transition-all duration-300 group" key={index}>
                <div className="flex items-start justify-between">
                    <div className="flex-1">
                        <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
                           {stats.title}
                        </p>
                        <p className="text-3xl font-bold text-slate-800 dark:text-white mb-4">
                            {stats.value}
                        </p>
                        <div className="flex items-center space-x-2">
                            {stats.trend === "up" ? <ArrowUpRight className="h-4 w-4 text-emerald-500"/> : <ArrowDownRight className="w-4 h-4 text-red-500" />}
                            <span className={` text-sm font-semibold ${stats.trend ==="up" ? "text-emerald-500":"text-red-500" }`}>{stats.change}</span>
                            <span className="text-sm text-slate-500 dark:text-slate-400">
                                vs Last Year
                            </span>
                        </div>
                    </div>
                    <div className={`p-3 rounded-xl ${stats.bgColor} group-hover:scale-110 transition-all duration-200 `}>
                     <stats.icon className={`w-6 h-6 ${stats.textColor}`}/>
                    </div>
                </div>
                {/* Progressbar  */}
                 <div className="mt-4 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className={`h-full bg-gradient-to-r ${stats.color} rounded-full transition-all duration-100`}  
                   style={{ width : stats.trend ==="up" ? "75%":"45%"}}
                  >
                  
                  </div>  
                </div>

             </div>)
            })} 
        </div>

       
    )
}

export default StatsGrid;