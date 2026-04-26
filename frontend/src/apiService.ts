import axios from 'axios';

const API_BASE_URL = 'https://localhost:7149/api';

export interface StateData {
  id: number;
  name: string;
}

export interface CityData {
  id: number;
  name: string;
  stateId: number;
}

export interface StudentCreate {
  name: string;
  email: string;
  phone: string;
  address: string;
  stateId: number;
  cityId: number;
}

export interface StudentResponse {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  stateId: number;
  stateName: string;
  cityId: number;
  cityName: string;
}

export const apiService = {
  getStates: async () => {
    const res = await axios.get<StateData[]>(`${API_BASE_URL}/ReferenceData/states`);
    return res.data;
  },
  getCitiesByState: async (stateId: number) => {
    const res = await axios.get<CityData[]>(`${API_BASE_URL}/ReferenceData/states/${stateId}/cities`);
    return res.data;
  },
  getStudents: async () => {
    const res = await axios.get<StudentResponse[]>(`${API_BASE_URL}/Students`);
    return res.data;
  },
  getStudent: async (id: number) => {
    const res = await axios.get<StudentResponse>(`${API_BASE_URL}/Students/${id}`);
    return res.data;
  },
  createStudent: async (data: StudentCreate) => {
    const res = await axios.post<StudentResponse>(`${API_BASE_URL}/Students`, data);
    return res.data;
  },
  deleteStudent: async (id: number) => {
    await axios.delete(`${API_BASE_URL}/Students/${id}`);
  }
};
