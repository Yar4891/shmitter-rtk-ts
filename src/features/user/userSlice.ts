import {createSlice, type PayloadAction} from "@reduxjs/toolkit";

const userSlice = createSlice({
    name: 'user',
    initialState: {
        avatar: 'https://gravatar.com/avatar/000?d=monsterid',
        name: 'Monster'
    },
    reducers: {
        changeAvatar: (state, action: PayloadAction<string|null>) => {
            state.avatar = action.payload || state.avatar;
        },
        changeName: (state, action) => {
            state.name = action.payload || state.name;
        }
    }
})

export const {changeAvatar, changeName} = userSlice.actions;
export default userSlice.reducer;