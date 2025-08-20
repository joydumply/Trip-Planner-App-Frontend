import apiClient from './axios';

export interface Trip {
	id: number;
	leader_id: number;
	title: string;
	description: string;
}

export const getTrips = async (): Promise<Trip[]> => {
	try {
		const response = await apiClient.get<Trip[]>('/trips');
		return response.data;
	} catch (error) {
		console.error('Error fetching trips:', error);
		throw error;
	}
};

export const getTripById = async (id: number): Promise<Trip> => {
	try {
		const response = await apiClient.get<Trip>(`/trips/${id}`);
		return response.data;
	} catch (error) {
		console.error(`Error fetching trip with id ${id}:`, error);
		throw error;
	}
};

export const createTrip = async (trip: Omit<Trip, 'id'>): Promise<Trip> => {
	try {
		const response = await apiClient.post<Trip>('/trips', trip);
		return response.data;
	} catch (error) {
		console.error('Error creating trip:', error);
		throw error;
	}
};

export const updateTrip = async (id: number, trip: Partial<Trip>): Promise<Trip> => {
	try {
		const response = await apiClient.put<Trip>(`/trips/${id}`, trip);
		return response.data;
	} catch (error) {
		console.error(`Error updating trip with id ${id}:`, error);
		throw error;
	}
};

export const deleteTrip = async (id: number): Promise<void> => {
	try {
		await apiClient.delete(`/trips/${id}`);
	} catch (error) {
		console.error(`Error deleting trip with id ${id}:`, error);
		throw error;
	}
};