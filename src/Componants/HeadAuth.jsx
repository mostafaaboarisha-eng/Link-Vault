import React from 'react'


export default function HeadAuth({badgetitle , badgeLogo , headtitle ,p1}) {
  return (
    <>
    <div className="mb-6 flex flex-col gap-2 items-center">
        <div className="badge badge-soft bg-dark-badge border border-badge-border rounded-2xl flex justify-center items-center gap-0.5 w-36 h-6 ">
            <img src={badgeLogo} className='size-3.5' />
            <span className='text-xs text-text-badge'>{badgetitle}</span>
        </div>
        <h1 className='text-3xl font-bold text-surface-secondary'>{headtitle}</h1>
        <p className='text-text-placeholder text-xs text-center' >{p1}</p>
    </div>
    </>
  )
}
