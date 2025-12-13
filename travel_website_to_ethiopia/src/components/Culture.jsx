import React from "react";

function Culture(){
    return(
    <div id="culture" className="culture-or-natural-main-container">
        <div className="culture-or-natural-main-container-explain">
                <h5>Cultural Heritage Sites</h5>
                <p>Ethiopia is home to 9 UNESCO World Heritage sites,</p>
                 <p>more than any other Afican nation.</p> 
        </div>
       <div className="culture-or-natural-main-container-img">
            
           
             <div className="culture-or-natural-main-container-img-each">
                <img src="/culture/beteG.jpg"  alt="Lalibela rock-hewn church of st Georgry" />
                <div className="culture-or-natural-main-container-img-each-explain">
                    <h4>Lalibela rock-hewn church of st Georgry</h4>
                    <p>The Church of St. George (Bete Giyorgis) in Lalibela is one of Ethiopia’s most famous rock-hewn churches. It was carved out of a single piece of volcanic rock
                     </p>
                </div>
            </div>
            <div className="culture-or-natural-main-container-img-each">
                <img src="/culture/gondarPalace.jpg"  alt="Lalibela rock-hewn church of st Georgry" />
                <div className="culture-or-natural-main-container-img-each-explain">
                    <h4>Royal Palaces of Gondar</h4>
                    <p>Explore the magnificent castles and palaces of the "Camelot of Africa." The Royal Enclosure features six different castles built by various Ethiopian emperors during the 16th and 17th centuries, showcasing unique architectural fusion.
                     </p>
                </div>
            </div>
             <div className="culture-or-natural-main-container-img-each">
                <img src="/culture/aksumOblisk.jpg"  alt="Lalibela rock-hewn church of st Georgry" />

                <div className="culture-or-natural-main-container-img-each-explain">
                    <h4>Obelisks of Aksum</h4>
                    <p>Stand before the tallest ancient obelisk ever erected - the Great Stele of Aksum. This ancient kingdom was once the heart of a powerful trading empire, and its towering granite monuments tell the story of Ethiopian civilization.
                     </p>
                </div>
            </div>
        </div> 
        <hr className="section-divider" />

    </div>
   
)
}

export default Culture