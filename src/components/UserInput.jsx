import React, { useState } from 'react'

function UserInput({onChange,userData}) {
 
 
  return (
    
    <section id='user-input'>
        <div className="input-group">
          <p>
            <label >Initial Investment</label>
            <input type="number"  required value={userData.initialInvestment} onChange={(event)=>onChange('initialInvestment',event.target.value)}/>
          </p>
           <p>
            <label >Annual Investment</label>
            <input type="number" required  value={userData.annualInvestment}   onChange={(event)=>onChange('annualInvestment',event.target.value)}/>
          </p>
        </div>
         <div className="input-group">
          <p>
            <label >Expected Return</label>
            <input type="number" required value={userData.expectedReturn}  onChange={(event)=>onChange('expectedReturn',event.target.value)} />
          </p>
           <p>
            <label >Duration</label>
            <input type="number" required value={userData.duration}   onChange={(event)=>onChange('duration',event.target.value)} />
          </p>
        </div>
    </section>
  )
}

export default UserInput