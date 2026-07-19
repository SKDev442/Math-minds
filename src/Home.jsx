import { Link } from "react-router-dom"

import { useContext } from "react";
import { context } from "./context";
import Navbar from './navbar'

export default function Home(){
  
  let obj= useContext(context);

  

  function decideTest(val){
         
   obj.setCurrentTest(val);

  }

    return(
        <>
        
         <div
  className="relative flex size-full min-h-screen flex-col bg-white group/design-root overflow-x-hidden"
  style={{ fontFamily: 'Lexend, "Noto Sans", sans-serif' }}
>
  <div className="Homebody layout-container flex h-full grow flex-col">

   
    <div className="px-10 flex flex-1 justify-center py-5">
      <div className="layout-content-container flex flex-col max-w-[1100px] flex-1">
        <div className="@container">
          <div className="@[480px]:p-4">
            <div
              className="flex min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 rounded-3xl items-center justify-center p-4"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0.4) 100%), url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCPJgdoT-rTgWKzBsRRwlcb1j_30wbSmHAvQ&s")' ,border: '1px solid white'
              }}
            >
              <div className="flex flex-col gap-2 text-center ">
                 <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em]">
                 Sharpen Your Mental Math Skills
                </h1>
                <h2 className="text-white text-sm font-normal leading-normal @[480px]:text-base @[480px]:font-normal @[480px]:leading-normal pt-2">
                  Improve your speed and accuracy with our mental math tests.
                  Choose from addition, subtraction, and multiplication
                  challenges.
                  <br/>
                  Mental Math makes learning numbers exciting. Practice addition, subtraction, and multiplication in a playful way. Stay motivated with progress tracking and challenge yourself every day.
                </h2>
              </div>
              <Link to='/testShow'>
              <button className="flex stBt min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-4 @[480px]:h-12 @[480px]:px-5 bg-[#1978e5] text-white text-sm font-bold leading-normal tracking-[0.015em] @[480px]:text-base @[480px]:font-bold @[480px]:leading-normal @[480px]:tracking-[0.015em]">
                <span className="truncate text-2xl">Start Tests</span>
              </button>

              </Link>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-10 px-4 py-10 @container">
          <div className="flex flex-col gap-4 ">
            <h1 className="text-[#ffff] tracking-light text-[32px] font-bold leading-tight @[480px]:text-4xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em] max-w-[720px]">
              Choose Your Challenge
            </h1>
            <p className="text-[#ffff] text-base font-normal leading-normal max-w-[720px]">
              Select the type of mental math test you want to take. Each test is
              designed to challenge your skills and help you improve.
            </p>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3 p-0">

            <Link to="/test">
            <div onClick={ ()=>{decideTest('+')} } className="flex sbox flex-1 gap-3 rounded-lg border border-[#dce0e5] bg-white p-4 flex-col">
              <div
                className="text-[#111418]"
                data-icon="Plus"
                data-size="24px"
                data-weight="regular"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24px"
                  height="24px"
                  fill="currentColor"
                  viewBox="0 0 256 256"
                >
                  <path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z" />
                </svg>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="text-[#111418] text-base font-bold leading-tight">
                  Addition
                </h2>
                <p className="text-[#637488] text-sm font-normal leading-normal">
                  Test your ability to quickly add numbers.Best of luck.
                </p>
              </div>
            </div>

            </Link>

            <Link to="/test">
            <div onClick={ ()=>{decideTest('-')} } className="flex sbox flex-1 gap-3 rounded-lg border border-[#dce0e5] bg-white p-4 flex-col">
              <div
                className="text-[#111418]"
                data-icon="Minus"
                data-size="24px"
                data-weight="regular"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24px"
                  height="24px"
                  fill="currentColor"
                  viewBox="0 0 256 256"
                >
                  <path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" />
                </svg>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="text-[#111418] text-base font-bold leading-tight">
                  Subtraction
                </h2>
                <p className="text-[#637488] text-sm font-normal leading-normal">
                  Challenge yourself with subtraction problems.
                </p>
              </div>
            </div>

            </Link>



            <Link to="/test">
            <div onClick={ ()=>{decideTest('X')} } className="flex flex-1 gap-3 rounded-lg border border-[#dce0e5] bg-white p-4 flex-col hover:bg-blue-700">
              <div
                className="text-[#111418]"
                data-icon="X"
                data-size="24px"
                data-weight="regular"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24px"
                  height="24px"
                  fill="currentColor"
                  viewBox="0 0 256 256"
                >
                  <path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" />
                </svg>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="text-[#111418] text-base font-bold leading-tight">
                  Multiplication
                </h2>
                <p className="text-[#637488] text-sm font-normal leading-normal">
                  Improve your multiplication speed and accuracy.
                </p>
              </div>
            </div>

            </Link>
          </div>
        </div>
      </div>
    </div>
    <footer className="flex justify-center">
      <div className="flex max-w-[960px] flex-1 flex-col">
        <footer className="flex flex-col gap-6 px-5 py-10 text-center @container">
          <div className="flex flex-wrap items-center justify-center gap-6 @[480px]:flex-row @[480px]:justify-around">
            <a
              className="text-light text-l font-normal leading-normal min-w-40"
              href="#"
            >
              Privacy Policy
            </a>
            <a
              className="text-light text-base font-normal leading-normal min-w-40"
              href="#"
            >
              Terms of Service
            </a>
            <a
              className="text-light text-base font-normal leading-normal min-w-40"
              href="#"
            >
              Contact Us
            </a>
          </div>
          <p className="text-light text-base font-normal leading-normal"> 
            @2023 SK Productions. All rights reserved.
          </p>
        </footer>
      </div>
    </footer>
  </div>
</div>

  
        </>
    )
}