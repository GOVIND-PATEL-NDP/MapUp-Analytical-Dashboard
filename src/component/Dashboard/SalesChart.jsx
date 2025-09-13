import React from 'react'
import { PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
    Legend,
 } from 'recharts';

const COLORS = ["#3b82f6", "#8b5cf6", "#16b981", "#f59e0b", "#ef4444", "#10b981"];
const SalesChart = ({data}) => {
    if(!data || data.length===0 ) return null;

    // count EVs by Make

    const makeCounts = data.reduce((acc,d) =>{
        const make = d["Make"];
        if(make){
            acc[make] = (acc[make] || 0  )+1;
        }
        return acc;
    },{});
    // Convert to  array for recharts
    const chartData = Object.entries(makeCounts).map(([make,count]) =>({
        name : make,
        value : count
    }));
    chartData.sort((a,b) => b.value - a.value);
    const topData = chartData.slice(0,5);
    if(chartData.length > 5){
        const othersCount = chartData.slice(5).reduce((sum,d)=> sum+d.value,0);
        topData.push({name : "Others",value : othersCount});
    }
  return (
    <div className='bg-white dark:bg-slate-900 backdrop-blur-xl rounded-b-2xl p-6 border border-slate-200/50 dark:border-slate-700/50'>
        <div className='mb-6'>
            <h3 className='text-lg font-bold text-slate-800 dark:text-white'>
                EV Market Share by Make
            </h3>
            <p className='text-sm text-slate-500 dark:text-slate-400'>
                Distribution of registered EVs by brand 
            </p>
        </div>
        <div className='h-48'>
            <ResponsiveContainer>
                <PieChart>
                    <Pie
                    data={topData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    paddingAngle={3}>
                {topData.map((entry,index)=>(
                    <Cell key={`cell-${index}`} fill={COLORS[index%COLORS.length    ]}/> 
                ))}
                    </Pie>
                <Tooltip formatter={(value) =>`${value} EVs`}/>
                {/* <Legend verticalAlign='bottom' height={30} /> */}
                </PieChart>
            </ResponsiveContainer>
        </div>
        <div className='space-y-3'>
            {topData.map((item,index)=>{
                return(
                    <div key={index} className='flex items-center justify-between'>
                        <div className='flex items-center space-x-3'>
                             <div className="w-3 h-3 rounded-full"
                            style={{backgroundColor:item.color}}
                            />
                            <span className='text-sm text-slate-600 dark:text-slate-400'>
                                {item.name}
                            </span>
                        </div>
                     
                      <div className='text-sm font-semibold text-slate-800 dark:text-white'>
                            {item.value} EVs
                      </div>
                    </div>
                )
            })}    
        </div>
    </div>
  )
}

export default SalesChart