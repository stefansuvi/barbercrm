import React from 'react'
import { features } from '../constants'
import styles, { layout } from '../style'
import Button from './Button'
import {apple, google} from '../assets'

const FeatureCard = ({ icon, title, content, index }) => (
  <div className={`flex flex-row p-6 rounded-[20px] ${index !== features.length - 1 ? 'mb-6' : 'mb-0'} feature-card`}>
    <div className={`w-[64px] h-[64px] rounded-full ${styles.flexCenter} bg-dimBlue`}>
      <img
        src={icon}
        alt='icon'
        className='w-[50%] h-[50%] object-contain'
      />
    </div>
    <div className='flex-1 flex flex-col ml-3'>
      <h4 className='font-poppins font-semibold text-white text-[18px] leading-[23px] mb-1'>
        {title}
      </h4>
      <p className='font-poppins font-normal text-dimWhite text-[16px] leading-[24px]'>
        {content}
      </p>
    </div>
  </div>
)

const Business = () => {
  return (
    <section id='users' className={layout.section}>
      <div className={layout.sectionInfo}>
        <h2 className={styles.heading2}>
          You choose the time, <br className='sm:block hidden'/>we make booking easy.
        </h2>
        <p className={`${styles.paragraph} max-w-[470px] mt-5`}>
          Our app lets you book a haircut, hairstyle, manicure, massage, 
          or any other beauty treatment in just a few clicks.
          No waiting on the phone, no hassle – book online 
          and get started.
        </p>
        <div className='flex flex-row flex-wrap sm:mt-10 mt-6'>
                  <img
                    src={apple}
                    alt='app-store'
                    className='w-[128px] h-[42px] object-contain mr-5 ml-10 cursor-pointer'
                  />
                  <img
                    src={google}
                    alt='google-play'
                    className='w-[128px] h-[42px] object-contain cursor-pointer'
                  />
                </div>
      </div>

      <div className={`${layout.sectionImg} flex-col`}>
        {features.map((feature, index) => (
          <FeatureCard key={feature.id} {...feature} index={index}/>
        ))}
      </div>
    </section>
  )
}

export default Business
