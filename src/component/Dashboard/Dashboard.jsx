import React, { useEffect, useState } from 'react'
import StatsGrid from './StatsGrid'
import ChartSection from './ChartSection'
import TableSection from './TableSection'
import ActivityFeed from './ActivityFeed'
import Papa from "papaparse";

const Dashboard = () => {
  const [data,setData] = useState([]);

  useEffect(()=>{
    fetch("/EV_Data.csv")
     .then((res)=>res.text())
     .then((text)=>{
      Papa.parse(text,{
        header : true,
        skipEmptyLines : true,
        dynamicTyping : true,
        complete : (result) => setData(result.data),
      });
     })
  },[]);

  if(data.length === 0){
    return <p className='text-center mt-10'>Loading data...</p>;
  }
  return (
    <div className='space-y-6'>
       {/* States Grid  */}
        <StatsGrid data={data}/> 
        {/* Charts Sections  */}
        <ChartSection data={data}/>
        <div className='grid grid-cols-1 xl:grid-cols-3 gap-6'>
          <div className='xl:col-span-2'>
            <TableSection data={data}/>
          </div>
          <div>
            <ActivityFeed data={data}/> 
          </div>
        </div>
    </div>
  )
}

export default Dashboard