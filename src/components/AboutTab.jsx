import React from 'react'


export default function AboutTab({active}){
if(active === 'about'){
return (
<div className="text-sm text-gray-200 leading-5">
<p className="mb-2">Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now.</p>
<p className="text-xs opacity-80">I was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years... (short dummy content to match figma)</p>
</div>
)
}
if(active === 'exp'){
return (
<div className="text-sm text-gray-200 leading-5">Experiences content — you can replace with timeline or bullets. This tab is clickable.</div>
)
}
return (
<div className="text-sm text-gray-200 leading-5">Recommended content — links or cards.</div>
)
}