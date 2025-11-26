// Single seclection accordian component
// multiple selection accordian component

import { useState } from "react";
import { data } from "./data";
import "./style.css";



export default function Accordion() {

    const [selected, setSelected] = useState(null);

    function handleSingleSelection(getcurrentId) {
        console.log("current id is ", getcurrentId);
        setSelected(getcurrentId === selected ? null : getcurrentId);
    }   

    return <div className="wrapper">
        <div className="accordian">
            {
                data && data.length > 0 ? (data.map((dataItem) => (
                    <div className="item">
                        <div onClick = {()=>handleSingleSelection(dataItem.id)} className="title">
                            <h3>{dataItem.question}</h3>
                            <span> + </span>

                            <div>
                                {
                                    selected === dataItem.id ? (
                                        <div className="content">
                                            <p>{dataItem.answer}</p>        
                                        </div>
                                    ) : null
                                }
                            </div>
                        </div>
                    </div>
                ))
            ) : (
                <p>No data found</p>
            )
            }
        </div>
    </div>
}