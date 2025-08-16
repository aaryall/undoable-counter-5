import React, {useState} from 'react'
const App = () => {
  const [result, setResult] = useState(0);
  const [redolist, setRedolist] = useState([]);
  const [history , setHistory] = useState([]);

  const maintainHistory = (action, curr, next) => {
    //console.log(action,curr,next);
    const obj = {
      action,curr,next
    }
    const copied = [...history];
    
    copied.unshift(obj)

    setHistory(copied);
    
  }
  const handleUndo = ()=>{
    if(history.length > 0){
       let copied = [...history];
    const firstItem= copied.shift();
    setHistory(copied);
    setResult(firstItem.curr);
    setRedolist((prev)=>([...prev,firstItem]))
    }
  }
  const handleRedo = ()=>{
    if(redolist.length > 0){
      const copyredolist = [...redolist];
      const poppedValue = copyredolist.pop();
      setRedolist(copyredolist);
      const {action,curr,next} = poppedValue;
      console.log(poppedValue);
      
      setResult(next);
      maintainHistory(action,curr,next);
    }

    // setHistory(copied);
  }
  const handleIncrdec = (value) =>{
    
    maintainHistory(value,result, result+value);
    setResult(prev=>(prev+value));
  }
  return (
    <div className='container'>
      <h1>Undoable Counter</h1>
      
      <div className='actions'>
        <button onClick={()=>handleUndo()} className='btn undo'>Undo</button>
        <button onClick={()=>handleRedo()} className='btn redo'>Redo</button>
      </div>
      <div className='incr-decr'>
        <button onClick={()=>handleIncrdec(-100)}  className='value btn'>-100</button>
        <button onClick={()=>handleIncrdec(-10)} className='value btn'>-10</button>
        <button onClick={()=>handleIncrdec(-1)} className='value btn'>-1</button>
       <span className='result'> {result}</span>
        <button onClick={()=>handleIncrdec(1)}  className='value btn'>+1</button>
        <button onClick={()=>handleIncrdec(10)} className='value btn'>+10</button>
        <button onClick={()=>handleIncrdec(100)} className='value btn'> +100</button>
      </div>

      <div className='history'>
        <h3>History</h3>
        {
          history.map((obj)=>(
            <div>{obj.action}  &nbsp;&nbsp;&nbsp;&nbsp;   {obj.curr}&nbsp;&nbsp; to&nbsp;&nbsp; {obj.next}</div>
          ))
        }
      </div>
    </div>
  )
}

export default App
