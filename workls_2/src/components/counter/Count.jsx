import "./style.css"
import Message from '../message/Message'
import {useState} from "react";


const Count = () => {
        const age = 16;
        const [count, setCount] = useState(0);

        const increment_fn = () => {
            setCount(count => {
            if (count +1 > 16) {
                return count
            }
            return count + 1
            })
        }

        const decrement_fn = () => {
            setCount(count => {
            if (count - 1 < 0) {
                alert("Меньше 0 уменьшать нельзя!")
                return count 
            }
            return count - 1
            })
        }



        return (
            <div>
                <div className="parent_action">
                    <button className="decrement" onClick={decrement_fn}>Минус</button>
                    <h1 className="numberZero">{count}</h1>
                    <button className="increment" onClick={increment_fn}>Плюс</button>
                </div>
                <Message
                    show={count >= age}
                    text="Больше вашего возраста увеличивать нельзя!"
                />
            </div>
    )
}

export default Count