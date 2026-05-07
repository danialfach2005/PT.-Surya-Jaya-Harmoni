import { api } from '@/core/api/axios'

export interface LeadData {
  name: string
  email: string
  phone: string
  company: string
  service: string
  message: string
}

export const sendLead = async (data: LeadData) => {
  return api.post('/lead', data)
}
