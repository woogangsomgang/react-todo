//Store > todoStore.js
import { create } from 'zustand'
import axios from 'axios'


const todoStore = create((set) => ({
    data: [],
    save: async function (value) {
        try {
            let res = await axios.post(`${process.env.REACT_APP_APIURL}`, value)
            set(function (item) {
                return { data: [...item.data, res.data.data] }
            });

            if (!res.data.success) {
                throw new Error(res.data.msg);
            }
        }
        catch (err) {
            console.log(`에러발생 : ${err}`)
        }
    },
    
    get: async function (url) {
        const res = await axios.get(`${process.env.REACT_APP_APIURL}?sort=${url}`);
        set({ data: res.data });
    },


    update: async (id, editText, setEditId) => {
        try {
            const res = await axios.put(`${process.env.REACT_APP_APIURL}/state?id=${id}`, { content: editText });
            if (!res.data.success) throw new Error(res.data.msg);
            set(item => {
                let updateData = item.data.map(obj => {
                    if (obj._id == id) {
                        obj.content = editText;
                    }
                    return obj;
                });

                setEditId(null);

                return { data: updateData };
            });
        }
        catch (err) {
            console.error(err);
        }
    },

    del: async function (id) {
        try {
            const res = await axios.delete(`${process.env.REACT_APP_APIURL}?id=${id}`);

            if (!res.data.success) {
                throw new Error(res.data.msg);
            }

            set(function (item) {
                return {
                    data: item.data.filter(function (obj) {
                        return obj._id !== id;
                    })
                };
            });
        }
        catch (err) {
            console.log(`삭제 에러 : ${err}`);
        }
    },

    completeTodo: async function (id) {
        const res = await axios.put(
            `${process.env.REACT_APP_APIURL}/state?id=${id}`,
            { isdone: true }
        );
        set(function (item) {
            let updateData = item.data.map(function (obj) {
                if (obj._id == id) {
                    obj.isdone = true;
                }
                return obj;
            });

            return { data: updateData }
        });
    },

    get: async (value) => {
        const res = await axios.get(`${process.env.REACT_APP_APIURL}?sort=${value}`);
        set({ data: res.data });
    },


}))

export default todoStore;