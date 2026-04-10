import React, { useEffect, useRef, useState } from 'react'
import Canvas from './Canvas'
import data from "./data"
import LocomotiveScroll from 'locomotive-scroll';
import "./index.css"
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';


const App = () => {
  const [showCanvas, setShowCanvas] = useState(false);
  const growingRef = useRef(null)

  useEffect(()=>{
    const locomotiveScroll = new LocomotiveScroll();
  })

  const show = function(e){
      if (!showCanvas) {
        setShowCanvas(true);

        gsap.to(growingRef.current, {
          left: e.clientX,
          top: e.clientY
        })
        gsap.to(growingRef.current, {
          duration: 1.5,
          scale: 10000,
          ease: 'Power4.easeInOut',
          onComplete: ()=>{
            gsap.set(growingRef.current, {
              clearProps: 'all'
            })
          }
        })

        gsap.to('body', {
          backgroundColor: '#fd2c2a',
          ease: 'linear'
        })
      }else{
        setShowCanvas(false);
        gsap.to('body', {
          backgroundColor: '#fffafa',
          ease: 'linear',

        })
      }

  }

  return (
    <div className="">
      <div
        ref={growingRef}
        className="growing fixed top-[-20px] left-[-20px] w-5 h-5 bg-[#fd2c2a] rounded-full"
      ></div>

      <nav className="fixed top-0 left-0 bg-transparent backdrop-blur-xl px-3 border-[#bababa81] border-b w-full flex justify-between h-12 items-center z-50">
        <h5 className="font-[font-pp] font-normal leading-none">
          Thirtysixstudio
        </h5>
        <div className="menu flex gap-6 font-[font-pp] leading-none">
          {["What we do", "Who we are", "How we give back", "Talk to us"].map(
            (links, index) => (
              <a href="#" id={index}>
                {links}
              </a>
            ),
          )}
        </div>
      </nav>

      <div className="banner w-full relative">
        {showCanvas &&
          data[0].map((canvasdets, index) => (
            <Canvas details={canvasdets}></Canvas>
          ))}

        <div className="top py-25 w-full flex justify-center gap-15">
          <div className="left w-[26%] flex flex-col gap-5">
            <h2 className="font-[font-pp] text-4xl">
              At Thirtysixstudio, we build digital assets and immersive
              experiences for purposeful brands.
            </h2>
            <p className="font-[font-pp] leading-5">
              We're a boutique production studio focused on design, animation,
              and technology, constantly rethinking what digital craft can do
              for present-day ads and campaigns.
            </p>
            <span className="font-[font-pp] w-fit">Scroll</span>
          </div>
          <div className="right w-fit h-200px rounded">
            <p>helloTHIRTYSIXSTUDIO — FOR ALL THINGS DIGITAL PRODUCTION </p>
          </div>
        </div>
        <div className="bottom justify-center pt-12 flex">
          <span className="text-2xl font-[font-pp]">click ↘️</span>
          <h1 onClick={show} className="text-[18.5rem] font-[font-pp]">
            Thirtysixstudio
          </h1>
        </div>
      </div>
      <div className="1">
        <div className="about flex gap-[20%] border-t border-b border-[#bababa81] pt-20 pb-50 relative z-1">
          {showCanvas &&
            data[1].map((canvasdets, index) => (
              <Canvas details={canvasdets}></Canvas>
            ))}
          <div className="left pl-[27%]">
            <div className=" flex items-center font-[font-pp] font-medium">
              <span className=" text-[20px]">01 </span>
              <span class="h-[2px] w-[2.4rem] block mx-[1rem] bg-black"></span>
              <span className=" text-[20px]">WHAT WE DO</span>
            </div>
          </div>
          <div className="right w-[30%] flex gap-50 flex-col">
            <h3 className="text-4xl leading-10 tracking-tight w-[80%]">
              We aim to elevate digital production in the advertising space,
              bringing your ideas to life.
            </h3>
            <div className="flex flex-col gap-2 w-[85%]">
              <p className="font-[font-pp] leading-5">
                As a contemporary studio, we use cutting-edge design practices
                and the latest technologies to deliver current digital work.
              </p>
              <p className="font-[font-pp] leading-5">
                Our commitment to innovation and simplicity, paired with our
                agile approach, ensures your journey with us is smooth and
                enjoyable from start to finish.
              </p>
            </div>
          </div>
        </div>
        <div className="services relative z-1">
          {showCanvas &&
            data[2].map((canvasdets, index) => (
              <Canvas details={canvasdets}></Canvas>
            ))}
          <div className="top w-full flex items-center flex-col gap-15 font-[font-pp] pt-25 pb-10 border-b border-[#bababa81]">
            <h4 className=" w-[62%]">OUR SERVICES</h4>
            <h2 className="text-4xl w-[62%] leading-9">
              We provide you with captivating design, interactive animations,
              reliable code, and immaculate project coordination. Whether you
              need a campaign built from scratch or assistance at a specific
              phase, we've got you covered.
            </h2>
          </div>
          {/* <div className="bottom font-[font-pp]">
          <div className="creative">
            <button className='cursor-pointer outline-0 border-0 flex justify-between'>
              <p className='heading font-medium'>CREATIVE</p>
              <div className="icon">
                <span className='w-[2px] h-[2px] bg-black '></span>
              </div>
            </button>
            {['Art direction', 'Creative directio'].map((item, index)=>(
              <div key={index} className="items">
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div> */}
        </div>
      </div>
      <div className="2">
        <div className="about flex gap-[20%] border-t border-b border-[#bababa81] pt-20 pb-50 relative">
          {showCanvas &&
            data[3].map((canvasdets, index) => (
              <Canvas details={canvasdets}></Canvas>
            ))}
          <div className="left pl-[27%]">
            <div className=" flex items-center font-[font-pp] font-medium">
              <span className=" text-[20px]">02 </span>
              <span class="h-[2px] w-[2.4rem] block mx-[1rem] bg-black"></span>
              <span className=" text-[20px]">WHAT WE DO</span>
            </div>
          </div>
          <div className="right w-[30%] ">
            <h3 className="text-4xl leading-10 tracking-tight w-[80%]">
              Our vision is to refine digital production while creating social
              impact and opportunity.
            </h3>
          </div>
        </div>
      </div>
      <div className="3 w-full h-screen bg-[#fd2c2a] relative">
        {showCanvas &&
          data[4].map((canvasdets, index) => (
            <Canvas details={canvasdets}></Canvas>
          ))}
      </div>
    </div>
  );
}

export default App