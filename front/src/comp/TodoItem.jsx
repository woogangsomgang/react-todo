import React, { useState } from 'react'
import todoStore from '../Store/TodoStore'


function TodoItem({ item }) {
  const { save, get, del, completeTodo, update } = todoStore();
  let [editId, setEditId] = useState(null);
  let [editText, setEditText] = useState("");


  return (
    <li style={{ color: item.isdone && 'red' }}>
      {
        editId == item._id ?
          <form onSubmit={e => { e.preventDefault(); update(item._id, editText, setEditId); }} >
            < input autoFocus type="text" defaultValue={item.content} onChange={(e) => setEditText(e.target.value)} />
            <button>저장</button>
          </form>
          :
          item.content
      }

      <div>
        {/* 수정버튼 누르면 비활성화 */}
        {
          editId == item._id ?
            <button disabled >수정</button>
            :
            <button onClick={() => setEditId(item._id)}>수정버튼</button>
        }
        <button onClick={() => del(item._id)}>삭제</button>
        <button onClick={() => completeTodo(item._id)}>완료</button>
      </div>
    </li>

  )
}

export default TodoItem
