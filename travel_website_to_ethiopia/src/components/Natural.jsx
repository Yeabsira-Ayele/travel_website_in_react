import React from "react";

function Natural(){
    return(

    <div id="natural" className="culture-or-natural-main-container">
        <div className="culture-or-natural-main-container-explain">
                <h5>Natural Sites</h5>
                <p>Ethiopia is home to 9 UNESCO World Heritage sites,</p>
                 <p>more than any other Afican nation.</p> 
        </div>
       <div id="natural" className="culture-or-natural-main-container-img">
            
           
             <div className="culture-or-natural-main-container-img-each">
                <img src="/natural/Gelada.jpg"  alt="Lalibela rock-hewn church of st Georgry" />
                <div className="culture-or-natural-main-container-img-each-explain">
                    <h4>Gelada Baboons</h4>
                    <p>Meet the world's only grass-eating primate, found exclusively in the Ethiopian Highlands. These unique "bleeding heart" monkeys live in troops of up to 800 individuals.
                     </p>
                </div>
        </div>
        <div className="culture-or-natural-main-container-img-each">
                <img src="/natural/simien-mountains.jpg"  alt="Lalibela rock-hewn church of st Georgry" />
                <div className="culture-or-natural-main-container-img-each-explain">
                    <h4>Simien Mountains National Park</h4>
                    <p>Trek through dramatic landscapes where jagged mountain peaks reach over 4,500 meters. The "Roof of Africa" offers some of the most spectacular scenery on the continent.
                     </p>
                </div>
        </div>
            <div className="culture-or-natural-main-container-img-each">
                <img src="/natural/rivers.jpg"  alt="Lalibela rock-hewn church of st Georgry" />
                <div className="culture-or-natural-main-container-img-each-explain">
                    <h4>Ethiopian Rivers, Lakes, and Water Wonders</h4>
                    <p>Explore Ethiopia’s beautiful rivers and lakes, from the source of the Blue Nile at Lake Tana to the peaceful waters of the Rift Valley. These natural wonders shape the land, support rich wildlife, and reflect the beauty and life of Ethiopia.</p>
                </div>
            </div>
        </div> 
    </div>
    );
}

export default Natural