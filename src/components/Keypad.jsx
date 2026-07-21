import Button from "./Button";
export default function Keypad({onBtnClick}){

    const BUTTONS = ["C" ,"DEL","%", "/", "7","8", "9", "*",  "4", "5", "6","-", "1", "2", "3", "+", "0", ".", "=",];
    return (
        <>
        <div className="keypad">
            {
                BUTTONS.map(b=>{
                    let btnClass = "btn operator";
                    
                    if(!isNaN(b)){
                        btnClass = "btn number"
                    }else if(b === "="){
                        btnClass = "btn equal"
                    }

                    return <Button key={b} className={btnClass} onClick={onBtnClick} value={b==="*" ?"×": b}/>
                })
            }
        </div>
        
        </>
    )
}