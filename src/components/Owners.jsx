import React from 'react'
import {crm } from '../assets'
import styles, { layout } from '../style'

const Owners = () => {
  return (
    <section id='owners' className={layout.sectionReverse}>
      <div className={layout.sectionImgReverse}>
        <img
          src={crm}
          alt='crm-photo'
          className='w-[100%] h-[100%] relative z-[5]'
        />
        <div className='absolute z-[3] -left-1/2 top-0 w-[50%] h-[50%] rounded-full white__gradient'/>
        <div className='absolute z-[0] -left-1/2 bottom-0 w-[50%] h-[50%] rounded-full pink__gradient'/>
      </div>

      <div className={layout.sectionInfo}>
        <h2 className={styles.heading2}>
          Manage your salon <br className='sm:block hidden'/> like never before.
        </h2>
        <p className={`${styles.paragraph} max-w-[470px] mt-5`}>
          Our platform gives business owners a powerful CRM to track every appointment, 
          manage client details, and monitor team schedules in real time.  
          No more messy notebooks or missed calls — everything is in one organized dashboard.  
          Send automated reminders, track performance, and grow your client base effortlessly.
        </p>

        <div className='sm:mt-10 mt-6'>
          <button
            className='px-6 py-4 bg-blue-gradient rounded-[10px] text-primary font-medium text-[18px] outline-none'
          >
            Contact Us
          </button>
        </div>
      </div>  
    </section>
  )
}

export default Owners

