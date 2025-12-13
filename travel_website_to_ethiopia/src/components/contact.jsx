import React from "react";

function Contact({ closeContact }) {
  return (
    <div className="contact-overlay" onClick={closeContact}>
      <div
        className="contact-main-container"
        onClick={(e) => e.stopPropagation()}
      >
        

        <div className="contact-header-container">
        <button className="close-contact" onClick={closeContact}>Close</button>
          <h4>Plan Your Journey</h4>
          <p>Tell us about your dream Ethiopian adventure</p>
        </div>
            <div className="contact-form-container-at">
                   
            <form className="contact-form-container">
                    <div className="pair-f">

                     
                        <div className=" contact-form-container-each" >
                            <lable > Full Name: </lable><br></br>
                              <input type="text"   placeholder="Jone Doe"/>
                        </div>

                        <div className=" contact-form-container-each" >
                           <lable > Email Address:   </lable> <br></br>
                            <input type="text"   placeholder="john@example.com"/>
                        </div>

                    </div>
                    <div>

                   <div className="pair-f"> 
                        <div className=" contact-form-container-each" >
                            <lable > Phone Number: </lable><br></br>
                              <input type="text"   placeholder="+1 (555) 000-0000"/>
                        </div>

                        <div className=" contact-form-container-each" >
                           <lable > Preferred Travel Dates:  </lable> <br></br>
                            <input type="text"   placeholder="e.g., March 2025"/>
                        </div>
                    </div>
                    </div>
                </form>


                <form className="contact-form-container-checkbox">
                    <p>  What interests you? (Select all that apply)</p>
                    <div className="pair">
                       <div className="pair-each">
                        <input  type="checkbox"/>
                       <lable>Cultural Heritage Sites</lable>
                      </div>
                      <div  className="pair-each" > 
                       <input  type="checkbox"/>
                        <lable>Natural Wonders & Wildlife</lable>
                        </div>
                    </div>

                     <div className="pair">
                         <div  className="pair-each" > 
                        <input  type="checkbox"/>
                       <lable>Trekking & Adventure</lable>
                    </div>
                      <div  className="pair-each" > 
                       <input  type="checkbox"/>
                        <lable>Photography Tours</lable>
                      </div> 
                    </div>
                    <div className="pair">
                         <div  className="pair-each" >
                        <input  type="checkbox"/>

                       <lable>Religious Sites</lable>
                     </div>
                         <div  className="pair-each" >
                      
                       <input  type="checkbox"/>
                        <lable>Custom Itinerary</lable>
                       </div>
                    </div>
                </form>
                
                <form className="contact-form-container-textarea">
                    <label>Additional Information</label><br></br>
                    <textarea  placeholder="Tell us about your travel preferences, group size, budget range, or any special requirments..." rows={5} cols={50}></textarea>
                </form>
                <div className="contact-btn">
                    <button className="btn1">Send Inquiry</button>
                    <button className="btn2">Cancel</button>
                </div>

               
              </div>
    </div>
        </div>
    
  );
}

export default Contact;
