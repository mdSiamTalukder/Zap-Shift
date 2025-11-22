import React from 'react';
import { IoIosArrowUp } from "react-icons/io";


const AskedSection = () => {
    return (
        <div className='my-16'>
            <div className=''>

                <h2
                    className='text-4xl	font-extrabold text-center'>Frequently Asked Question (FAQ)
                </h2>
                <p className='text-[#606060] mt-5 text-center'>
                    Enhance posture, mobility, and well-being effortlessly with Posture Pro. Achieve proper alignment, reduce <br /> pain, and strengthen your body with ease!
                </p>
            </div>
            <div className='mt-[40px]  space-y-5'>
{/* no:1 */}
                <details className=" bg-[#E6F2F3]   collapse  border border-base-300" name="my-accordion-det-1" open>                  
                        <summary className=" flex justify-between collapse-title font-semibold">How does this posture corrector work? 
                             {/* <IoIosArrowUp /> */}
                        <IoIosArrowUp />
                        </summary>
                    <div className="collapse-content text-sm">A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine, encouraging you to maintain proper posture throughout the day. Here’s how it typically functions: A posture corrector works by providing support and gentle alignment to your shoulders.</div>
                </details>
     {/* no:2 */}
                <details className="collapse bg-base-100 border border-base-300" name="my-accordion-det-1" open> 

                     <summary className=" flex justify-between collapse-title font-semibold">Is it suitable for all ages and body types? 
                             {/* <IoIosArrowUp /> */}
                        <IoIosArrowUp />
                        </summary>

                    <div className="collapse-content text-sm">Click the "Sign Up" button in the top right corner and follow the registration process.</div>
                </details>
     {/* no:3 */}
                <details className="collapse bg-base-100 border border-base-300" name="my-accordion-det-1" open>

                    <summary className=" flex justify-between collapse-title font-semibold">Does it really help with back pain and posture improvement? 
                             {/* <IoIosArrowUp /> */}
                        <IoIosArrowUp />
                        </summary>

                    <div className="collapse-content text-sm">Click the "Sign Up" button in the top right corner and follow the registration process.</div>
                </details>
       {/* no:4 */}
                <details className="collapse bg-base-100 border border-base-300" name="my-accordion-det-1">

                     <summary className=" flex justify-between collapse-title font-semibold">Does it have smart features like vibration alerts? 
                             {/* <IoIosArrowUp /> */}
                        <IoIosArrowUp />
                        </summary>

                    <div className="collapse-content text-sm">Click on "Forgot Password" on the login page and follow the instructions sent to your email.</div>
                </details>
        {/* no:5 */}
                <details className="collapse bg-base-100 border border-base-300" name="my-accordion-det-1">

                     <summary className=" flex justify-between collapse-title font-semibold">How will I be notified when the product is back in stock? 
                             {/* <IoIosArrowUp /> */}
                        <IoIosArrowUp />
                        </summary>

                    <div className="collapse-content text-sm">Go to "My Account" settings and select "Edit Profile" to make changes.</div>
                </details>

            </div>
        </div>
    );
};

export default AskedSection;