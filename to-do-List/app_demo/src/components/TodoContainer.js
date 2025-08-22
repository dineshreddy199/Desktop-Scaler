import React from 'react'
import '../components/TodoList.css'
import Todo from './Todo'

const TodoContainer = ({todos , delTodo}) => {
  return (
    // <div className='container'>
    //     <div className='container'>
    //         <div className='todo'>
    //             <p>Go to the GYM</p>
    //             <div className='actions'>
    //                 <input type='checkbox'/>
    //                 <button className='delete'></button>
    //             </div>
    //         </div>
    //     </div>

    <div className='container'>
        {todos.map((todo, index) => (
            <Todo key={index} todo={todo} index={index} delTodo={delTodo} />
        ))}
    </div>
  );
};

export default TodoContainer