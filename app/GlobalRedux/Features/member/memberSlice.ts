import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import members from '@utils/data/members.json'

interface Member {
  id: string;
  name: string;
  role: string;
}

interface MembersState {
  selectedMembers: Member[];
}

const initialState: MembersState = {
  selectedMembers: [],
};

const membersSlice = createSlice({
  name: "members",
  initialState,
  reducers: {
    toggleMember: (state, action: PayloadAction<string>) => {
      const index = state.selectedMembers.findIndex(
        (member) => member.id === action.payload
      );

      if (index === -1) {
        // Member not found, add to selectedMembers
        const memberToAdd = members.find((member) => member.id === action.payload);
        if (memberToAdd) {
          state.selectedMembers.push(memberToAdd);
        }
      } else {
        // Member found, remove from selectedMembers
        state.selectedMembers.splice(index, 1);
      }
    },
    resetSelectedMembers: (state) => {
      state.selectedMembers = initialState.selectedMembers;
    }
  },
});

export const { toggleMember, resetSelectedMembers } = membersSlice.actions;

export default membersSlice.reducer;
