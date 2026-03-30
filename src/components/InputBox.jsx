import React, {useId} from 'react'

function InputBox({
    label,
    amount,
    onAmountChange,
    onCurrencyChange,
    currencyOptions=[],
    selectCurrency='usd',
    amountDisable=false,
    currencyDisable=false,
    className = "",
}) {
   
    const amountInputId = useId(); //unique id mil jaegi then hm usko bind karenge.

    return (
        <div className={`bg-white p-3 rounded-lg text-sm flex 
        ${className}`}>
            <div className="w-1/2">
                <label htmlFor={amountInputId} className="text-black/40 mb-2 inline-block">
                    {label}
                </label>
                <input
                    id={amountInputId}
                    className="outline-none w-full bg-transparent py-1.5"
                    type="number"
                    placeholder="Amount"
                    disabled={amountDisable}
                    value={amount}
                    onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value)) }
                />
            </div>
            <div className="w-1/2 flex flex-wrap justify-end text-right">
                <p className="text-black/40 mb-2 w-full">Currency Type</p>
                <select
                    className="rounded-lg px-1 py-1 bg-gray-100 cursor-pointer outline-none"
                    value={selectCurrency}
                    onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
                    disabled={currencyDisable}
                >
                    
                        {currencyOptions.map((currency) => (
                            <option key={currency} value={currency}>
                            {currency}
                        </option>))}
                
                </select>
            </div>
        </div>
    );
}

export default InputBox;

//line 11 ... agar user koi css pass kare to wo le r h that's why css ki syntax js ki trh likhi hui h.
//line 30...checker that if onamtchange is available then usko lo.
//remeber the key in loops in react for performance.
//do not call useid to generate keys in a list.