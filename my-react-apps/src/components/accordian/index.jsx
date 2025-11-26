// Single seclection accordian component
// multiple selection accordian component

import { useState } from "react";
import { data } from "./data";

export default function Accordion() {

    const [slected, setSelected] = useState(null);

    return <div className="wrapper">
        <div className="accordian">
            {
                data && data.length > 0 ? (data.map((dataItem) => (
                    <div className="title">
                        <h3>{dataItem.question}</h3>
                        <span> + </span>
                    </div>

                ))
            ) : (
                <p>No data found</p>
            )
            }
        </div>
    </div>
}