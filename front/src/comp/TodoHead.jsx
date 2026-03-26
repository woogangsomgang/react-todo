import React from 'react'
import todoStore from '../Store/TodoStore'


function TodoHead() {
  const { get } = todoStore();
  return (
    <div>
      <h2>TodoList</h2>
      <div>
        <div className="count">할일(6) / 완료(2)</div>
        <div className="btns">
          <button onclick={e => get('all')}>전체</button>
          <button onClick={e => get(false)}>진행중</button>
          <button onClick={e => get(true)}>완료</button>
        </div>
      </div>
    </div>
  )
}

export default TodoHead