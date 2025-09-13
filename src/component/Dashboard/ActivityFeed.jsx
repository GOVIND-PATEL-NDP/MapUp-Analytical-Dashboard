import { Bell, Car, Clock, CreditCard, Settings, ShoppingCart, User } from 'lucide-react'
import React from 'react'




const ActivityFeed = ({data}) => {
  if(!data || data.length ===0 ){
    return (
      <div className='p-6 text-center text-slate-500 dark:text-slate-400'>
        No EV activities available
      </div>
    )
  }

  // Transform your dataset into feed items

  const evActivities = data.slice(0,8).map((d,index)=>({
    id : index+1,
    icon : Car,
    title : `New ${d.Make} ${d.Model} registered`,
    description : `${d.ModelYear} ${d.City},${d.State}`,
    time : `EV Range : ${d["Electric Range"] || "N/A"} mi`,
    color : "text-blue-500",
    bgColor : "bg-blue-100 dark:bg-blue-900/30",
  }));

  return (
    <div className='bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50'>
       <div className='p-6 border-b border-slate-200/50 dark:border-slate-700/50'>
          <div>
            <h3 className='text-lg font-bold text-slate-800 dark:text-white'>
            EV Activity Feed
            </h3>
            <p className='text-sm text-slate-500 dark:text-slate-400'>
            Latest EV Registrations & updates
            </p>

          </div>
       
          <button className='text-blue hover:text-blue-700 text-sm font-medium'>
            View All 
          </button>
       </div>
       <div className='p-6'>
        <div className='space-x-4'>
            {evActivities.map((activity)=>{
                return (
                    <div key={activity.id} className='flex items-start gap-x-4 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors'>
             <div className={`p-2 rounded-lg ${activity.bgColor}`}>
                <activity.icon className={`w-4 h-4 ${activity.color}`}/>
             </div>
             <div className='flex-1 min-w-0'>
                <h4 className='text-sm font-semibold text-slate-800 dark:text-white'>
                    {activity.title}
                </h4>
                <p className='text-sm text-slate-600 dark:text-slate-400'>
                   {activity.description}
                </p>
                <div className='flex items-center-safe space-x-1 mt-1'>
                    <Clock className='w-3 h-3 text-slate-400'/>
                    <span className='text-xs text-slate-500 dark:text-slate-400'>
                        {activity.time}
                    </span>
                </div>
             </div>
            </div>
                )
            })}
        </div>
       </div>

    </div>
  )
}

export default ActivityFeed