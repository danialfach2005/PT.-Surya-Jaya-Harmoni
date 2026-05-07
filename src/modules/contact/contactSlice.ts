import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface ContactForm {
  name: string
  email: string
  phone: string
  company: string
  message: string
  product: string
}

interface ContactState {
  form: ContactForm
  submitting: boolean
  submitted: boolean
  error: string | null
}

const initialState: ContactState = {
  form: {
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    product: '',
  },
  submitting: false,
  submitted: false,
  error: null,
}

const contactSlice = createSlice({
  name: 'contact',
  initialState,
  reducers: {
    updateField: (state, action: PayloadAction<{ field: keyof ContactForm; value: string }>) => {
      state.form[action.payload.field] = action.payload.value
    },
    setSubmitting: (state, action: PayloadAction<boolean>) => {
      state.submitting = action.payload
    },
    setSubmitted: (state, action: PayloadAction<boolean>) => {
      state.submitted = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
    },
    resetForm: (state) => {
      state.form = initialState.form
      state.submitted = false
      state.error = null
    },
  },
})

export const { updateField, setSubmitting, setSubmitted, setError, resetForm } =
  contactSlice.actions
export default contactSlice.reducer
