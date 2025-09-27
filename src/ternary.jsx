export default function ternaryFunction ({task, isDone, time = 0}){
    return isDone ? <p>Complete: {task} time: {time}</p> : <p>Incomplete: {task} time: {time}</p>
}