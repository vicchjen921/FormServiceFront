import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Submission } from './types'

type State = {
  items: Submission[]
  query: string
}

const initialState: State = {
  items: [],
  query: ''
}

const submissionSlice = createSlice({
  name: 'submission',
  initialState,
  reducers: {
    addSubmission(state, action: PayloadAction<Submission>) {
      state.items.unshift(action.payload)
    },
    setQuery(state, action: PayloadAction<string>) {
      state.query = action.payload
    },
    setAll(state, action: PayloadAction<Submission[]>) {
      state.items = action.payload
    }
  }
})

export const { addSubmission, setQuery, setAll } = submissionSlice.actions
export default submissionSlice.reducer