//our own custom hook
//custom hooks can use built in hooks as well.
import { useEffect, useState } from "react";

function useCurrencyInfo(currency){
    const [data, setData] = useState({})
    useEffect(()=>{
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
        .then((res) => res.json()) //response jo api call se aaya it is converted to json
        .then((res) => setData(res[currency]))
        console.log(data)
    } ,[currency]) //currency is dependency coz har new curr api call hogi
    console.log(data);
    return data;
}

export default useCurrencyInfo;
/*Simple flow (real understanding)

Component ne hook call kiya

Hook ne API call kari

Data aaya → state me store hua

Component re-render hua

Updated data mil gaya*/